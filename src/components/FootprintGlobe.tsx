"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ArrowUpRight, Minus, Plus, RotateCcw } from "lucide-react";
import { mineSites, type MineSite as Site } from "@/data/mineSites";
import { plantViewId, registerGlobeCells, type GlobeCell as Cell } from "@/data/pipViews";
import MineSite from "./MineSite";

const initialView = { longitude: -62, latitude: 18, zoom: 1 };
type View = typeof initialView;
type Position = { x: number; y: number };
type Point = { x: number; y: number; z: number; cell?: Cell };
type Layer = "density" | "fuel" | "capacity";
const rad = Math.PI / 180;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const fuelColours: Record<string, string> = {
  Hydro: "#66bbcb",
  Solar: "#edc561",
  Wind: "#8bc3ab",
  Gas: "#edac88",
  Coal: "#c692ac",
  Nuclear: "#adace9",
};
const scale = ["#5294a0", "#66b3ba", "#88ccbc", "#bbdeaa", "#f3df85"];

function coordinates(lon: number, lat: number): Point {
  return {
    x: Math.cos(lat * rad) * Math.cos(lon * rad),
    y: Math.cos(lat * rad) * Math.sin(lon * rad),
    z: Math.sin(lat * rad),
  };
}
function project(view: View) {
  const lon = view.longitude * rad,
    lat = view.latitude * rad;
  const cl = Math.cos(lon),
    sl = Math.sin(lon),
    ca = Math.cos(lat),
    sa = Math.sin(lat);
  return (p: Point) => {
    const front = p.x * cl + p.y * sl;
    return {
      x: (p.y * cl - p.x * sl) * 0.455 * view.zoom + 0.5,
      y: 0.5 - (p.z * ca - front * sa) * 0.455 * view.zoom,
      depth: front * ca + p.z * sa,
    };
  };
}
const markers = mineSites.map((site) => ({ site, point: coordinates(site.longitude, site.latitude) }));

function paint(canvas: HTMLCanvasElement, points: Point[], view: View, layer: Layer) {
  const ctx = canvas.getContext("2d");
  const width = canvas.clientWidth;
  if (!ctx || !width) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const pixels = Math.round(width * ratio);
  if (canvas.width !== pixels || canvas.height !== pixels) canvas.width = canvas.height = pixels;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, width);
  ctx.save();
  const dark = document.documentElement.classList.contains("dark");
  const mid = width / 2,
    radius = width * 0.455 * view.zoom;
  const water = ctx.createRadialGradient(mid - radius * 0.36, mid - radius * 0.43, 0, mid, mid, radius);
  water.addColorStop(0, dark ? "#254858" : "#e5e3ce");
  water.addColorStop(1, dark ? "#102b32" : "#bfc5b1");
  ctx.beginPath();
  ctx.arc(mid, mid, radius, 0, Math.PI * 2);
  ctx.fillStyle = water;
  ctx.fill();
  ctx.strokeStyle = dark ? "#43616a" : "#8f9786";
  ctx.stroke();
  ctx.clip();
  const position = project(view);
  for (const point of points) {
    const { x, y, depth } = position(point);
    if (depth <= 0 || x < -0.05 || y < -0.05 || x > 1.05 || y > 1.05) continue;
    const c = point.cell;
    const level = c ? Math.min(4, Math.floor(Math.log2(1 + c[2]) / 1.8)) : 0;
    const size = (c ? 0.011 + 0.0037 * level : 0.008) * radius;
    ctx.globalAlpha = 0.28 + depth * 0.72;
    ctx.fillStyle = !c
      ? dark
        ? "#80999c"
        : "#626f63"
      : layer === "fuel"
        ? (fuelColours[c[4]] ?? "#b8aba1")
        : scale[layer === "capacity" ? Math.min(4, Math.floor(Math.log10(1 + c[5]))) : level];
    ctx.beginPath();
    ctx.ellipse(x * width, y * width, Math.max(0.35, size * (0.4 + 0.6 * depth)), size, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export default function FootprintGlobe() {
  const surface = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0),
    travelling = useRef(false),
    beforeFlight = useRef(initialView);
  const current = useRef(initialView);
  const pointers = useRef(new Map<number, Position>());
  const press = useRef<Position | undefined>(undefined);
  const focusReturn = useRef<HTMLElement | null>(null);
  const [view, setView] = useState(initialView);
  const [points, setPoints] = useState<Point[]>([]);
  const [layer, setLayer] = useState<Layer>("density");
  const [cell, setCell] = useState<Cell>();
  const [site, setSite] = useState<Site>();
  const [destination, setDestination] = useState("");
  const hint = useId();

  const update = useCallback((v: View) => {
    current.current = v;
    setView(v);
  }, []);
  useEffect(() => {
    const node = surface.current;
    if (!node) return;
    const abort = new AbortController();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        fetch("/portfolio-globe.json", { signal: abort.signal })
          .then((r) => {
            if (!r.ok) throw Error();
            return r.json();
          })
          .then((d: { land: [number, number][]; coverage: Cell[] }) => {
            if (abort.signal.aborted) return;
            registerGlobeCells(d.coverage);
            setPoints([
                ...d.land.map(([lon, lat]) => coordinates(lon, lat)),
                ...d.coverage.map((c) => ({ ...coordinates(c[0], c[1]), cell: c })),
            ]);
          })
          .catch(() => {});
      },
      { rootMargin: "400px" },
    );
    observer.observe(node);
    return () => {
      abort.abort();
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const draw = () => paint(el, points, current.current, layer);
    draw();
    const resize = new ResizeObserver(draw),
      theme = new MutationObserver(draw);
    resize.observe(el);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      resize.disconnect();
      theme.disconnect();
    };
  }, [points, layer]);
  useEffect(() => {
    if (canvas.current) paint(canvas.current, points, view, layer);
  }, [view, points, layer]);

  const flyTo = useCallback(
    (mine: Site, origin?: HTMLElement | null) => {
      if (travelling.current) return;
      travelling.current = true;
      focusReturn.current = origin ?? surface.current;
      beforeFlight.current = current.current;
      setDestination(mine.name);
      setCell(undefined);
      const from = current.current;
      const delta = ((mine.longitude - from.longitude + 540) % 360) - 180;
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 720;
      const start = performance.now();
      const animate = (now: number) => {
        const t = duration ? Math.min(1, (now - start) / duration) : 1;
        const ease = t * t * (3 - 2 * t);
        update({
          longitude: from.longitude + delta * ease,
          latitude: from.latitude + (mine.latitude - from.latitude) * ease,
          zoom: from.zoom + (3.5 - from.zoom) * ease * ease,
        });
        if (t < 1) frame.current = requestAnimationFrame(animate);
        else setSite(mine);
      };
      frame.current = requestAnimationFrame(animate);
    },
    [update],
  );

  const zoom = useCallback(
    (factor: number, focus?: Position) => {
      if (travelling.current) return;
      const from = current.current,
        next = clamp(from.zoom * factor, 0.76, 2.8);
      const where = project(from),
        target = focus ?? { x: 0.5, y: 0.5 };
      const nearby = markers
        .map((m) => ({ ...m, pos: where(m.point) }))
        .filter((m) => m.pos.depth > 0)
        .sort(
          (a, b) =>
            Math.hypot(a.pos.x - target.x, a.pos.y - target.y) -
            Math.hypot(b.pos.x - target.x, b.pos.y - target.y),
        )[0];
      if (
        factor > 1 &&
        next >= 1.9 &&
        nearby &&
        Math.hypot(nearby.pos.x - target.x, nearby.pos.y - target.y) < 0.18
      ) {
        flyTo(nearby.site);
        return;
      }
      update({ ...from, zoom: next });
    },
    [update, flyTo],
  );

  useEffect(() => {
    const el = surface.current;
    if (!el) return;
    const wheel = (event: WheelEvent) => {
      const onMarker = event.target instanceof Element && !!event.target.closest(".globe-pin");
      if (!(el.matches(":focus-within") || event.ctrlKey || onMarker)) return;
      event.preventDefault();
      const r = el.getBoundingClientRect(),
        target = { x: (event.clientX - r.left) / r.width, y: (event.clientY - r.top) / r.height };
      if (onMarker && event.deltaY < 0) {
        const index =
          event.target instanceof Element
            ? event.target.closest<HTMLElement>(".globe-pin")?.dataset.mine
            : "";
        const mine = mineSites.find((m) => m.id === index);
        if (mine) {
          flyTo(mine, el);
          return;
        }
      }
      zoom(Math.exp(-clamp(event.deltaY, -110, 110) * 0.004), target);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [zoom, flyTo]);

  function rotate(dx: number, dy: number) {
    if (travelling.current) return;
    const v = current.current;
    update({ ...v, longitude: (v.longitude + dx) % 360, latitude: clamp(v.latitude + dy, -85, 85) });
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const held = pointers.current,
      before = held.get(event.pointerId);
    if (!before || travelling.current) return;
    const after = { x: event.clientX, y: event.clientY };
    held.set(event.pointerId, after);
    const other = Array.from(held).find(([id]) => id !== event.pointerId)?.[1];
    if (other) {
      const old = Math.hypot(before.x - other.x, before.y - other.y);
      const bounds = event.currentTarget.getBoundingClientRect();
      if (old > 1)
        zoom(Math.hypot(after.x - other.x, after.y - other.y) / old, {
          x: ((after.x + other.x) / 2 - bounds.left) / bounds.width,
          y: ((after.y + other.y) / 2 - bounds.top) / bounds.height,
        });
      return;
    }
    const speed = 200 / (event.currentTarget.clientWidth * current.current.zoom);
    rotate((before.x - after.x) * speed, (after.y - before.y) * speed * 0.72);
  }
  function finish(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
    const start = press.current;
    press.current = undefined;
    if (!start || travelling.current || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6)
      return;
    const r = event.currentTarget.getBoundingClientRect();
    selectPlant(event.clientX - r.left, event.clientY - r.top, r.width, r.height, 13);
  }
  function selectPlant(x: number, y: number, width: number, height: number, range: number) {
    const where = project(current.current);
    let nearest = range,
      selected: Cell | undefined;
    for (const p of points) {
      if (!p.cell) continue;
      const pos = where(p),
        distance = Math.hypot(pos.x * width - x, pos.y * height - y);
      if (pos.depth > 0 && distance < nearest) {
        nearest = distance;
        selected = p.cell;
      }
    }
    setCell(selected);
  }
  function reset() {
    if (!travelling.current) {
      update(initialView);
      setCell(undefined);
    }
  }
  function key(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const delta: Record<string, [number, number]> = {
      ArrowLeft: [-15, 0],
      ArrowRight: [15, 0],
      ArrowUp: [0, 12],
      ArrowDown: [0, -12],
    };
    if (delta[event.key]) rotate(...delta[event.key]);
    else if (event.key === "Enter") {
      const r = event.currentTarget.getBoundingClientRect();
      selectPlant(r.width / 2, r.height / 2, r.width, r.height, r.width / 2);
    } else if (event.key === "+" || event.key === "=") zoom(1.25);
    else if (event.key === "-") zoom(0.8);
    else if (event.key === "Home") reset();
    else return;
    event.preventDefault();
  }
  function back() {
    setSite(undefined);
    setDestination("");
    travelling.current = false;
    update(beforeFlight.current);
    requestAnimationFrame(() => {
      (focusReturn.current?.isConnected ? focusReturn.current : surface.current)?.focus({
        preventScroll: true,
      });
    });
  }

  return (
    <figure data-pip-view={cell ? plantViewId(cell) : "globe-" + layer} id="asset-globe" className="footprint-globe scroll-mt-28" data-no-swipe>
      <div className="globe-stage">
        <div
          className="globe-surface"
          ref={surface}
          tabIndex={0}
          role="group"
          aria-label="Interactive asset globe"
          aria-describedby={hint}
          onKeyDown={key}
          onPointerDown={(e) => {
            if (
              e.button !== 0 ||
              travelling.current ||
              (e.target instanceof Element && e.target.closest("button"))
            )
              return;
            pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
            press.current = pointers.current.size === 1 ? { x: e.clientX, y: e.clientY } : undefined;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.focus({ preventScroll: true });
          }}
          onPointerMove={move}
          onPointerUp={finish}
          onLostPointerCapture={(e) => pointers.current.delete(e.pointerId)}
          onPointerCancel={(e) => {
            pointers.current.delete(e.pointerId);
            press.current = undefined;
          }}
        >
          <canvas ref={canvas} aria-hidden="true" />
          {markers.map(({ site: mine, point }) => {
            const pos = project(view)(point);
            return (
              pos.depth > 0.025 &&
              pos.x > 0.045 &&
              pos.y > 0.045 &&
              pos.x < 0.955 &&
              pos.y < 0.955 && (
                <button
                  key={mine.id}
                  className="globe-pin"
                  data-mine={mine.id}
                  aria-label={"Zoom into " + mine.name + " in 3D"}
                  title={mine.name}
                  style={{ left: pos.x * 100 + "%", top: pos.y * 100 + "%" }}
                  onClick={(e) => flyTo(mine, e.currentTarget)}
                >
                  3D
                </button>
              )
            );
          })}
        </div>
      </div>
      <div className="globe-controls">
        <select
          aria-label="Globe data layer"
          value={layer}
          onChange={(e) => {
            setLayer(e.target.value as Layer);
            setCell(undefined);
          }}
        >
          <option value="density">Plant density</option>
          <option value="fuel">Primary fuel</option>
          <option value="capacity">Plant capacity</option>
        </select>
        <button aria-label="Zoom globe out" disabled={view.zoom <= 0.76} onClick={() => zoom(0.8)}>
          <Minus size={15} />
        </button>
        <button aria-label="Zoom globe in" disabled={view.zoom >= 2.8} onClick={() => zoom(1.25)}>
          <Plus size={15} />
        </button>
        <button aria-label="Reset globe view" onClick={reset}>
          <RotateCcw size={14} />
        </button>
      </div>
      <div className="globe-legend" aria-live="polite">
        {destination
          ? "Approaching " + destination
          : cell
            ? cell[3] + " · " + cell[6] + " · " + cell[4] + " · " + cell[5].toLocaleString("en-GB") + " MW"
            : layer === "density"
              ? "Larger dots mark regions with more power plants."
              : layer === "fuel"
                ? "Tap a dot to see the largest local plant and its fuel."
                : "Brighter dots mark plants with more installed capacity."}
      </div>
      <details className="mine-jumps">
        <summary>Explore three mines in 3D</summary>
        <div>
          {mineSites.map((mine) => (
            <button key={mine.id} onClick={(e) => flyTo(mine, e.currentTarget)}>
              {mine.name} <ArrowUpRight size={13} aria-hidden="true" />
            </button>
          ))}
        </div>
      </details>
      <figcaption id={hint}>
        <span>Drag to rotate. Select a 3D pin or zoom over it.</span>
        <span className="sr-only">
          Use arrow keys to turn the globe, Enter to inspect the plant nearest the centre, and Home to
          reset.
        </span>
        <a href="https://datasets.wri.org/datasets/global-power-plant-database">
          Power plants · WRI v1.3.0
        </a>{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </figcaption>
      {site && <MineSite site={site} onClose={back} />}
    </figure>
  );
}
