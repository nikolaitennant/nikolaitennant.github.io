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
import { ArrowUpRight, Minus, Pause, Play, Plus, RotateCcw } from "lucide-react";
import { mineSites, type MineSite as Site } from "@/data/mineSites";
import { plantViewId, registerGlobeCells, type GlobeCell as Cell } from "@/data/pipViews";
import { blockShows, makeTour } from "@/lib/globeTour";
import type { MineBlocks } from "@/lib/mineBlocks";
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
// Satellite views of the land around each mine, widest first, and how many kilometres across each is. On the way
// in to a mine they lie under the dots, each coming in as the view gets close enough for it.
const views = [
  ["country", 2400],
  ["region", 340],
  ["local", 48],
  ["site", 14],
] as const;
type Ground = { at: Point; layers: { image: HTMLImageElement; km: number }[] };
const earth = 6371; // km
// A block lying flat spans this share of the stage (its camera has a 24° lens and sits 5.1 block widths away).
const flat = 0.468;
// The zoom at which a mine's ground is drawn as large as its block, where the block takes over from the globe.
const deepest = mineSites.map((site) => (flat * earth) / (0.455 * parseFloat(site.width)));
const tour = makeTour(mineSites, deepest);
const arrival = 6; // how far the view closes in on a mine when there are no satellite views or block to show
const smooth = (x: number) => ((x = clamp(x, 0, 1)), x * x * (3 - 2 * x));
const smoother = (x: number) => ((x = clamp(x, 0, 1)), x * x * x * (x * (x * 6 - 15) + 10));
const pinsShow = (zoom: number) => 1 - smooth((zoom - 3) / 5); // the 3D pins give way as the view closes in
// Where the tour is: heading for a mine, showing it, or (neither) pulling away from the one it last showed.
type Stop = { site: Site; arrived: boolean; approaching: boolean };

// Zooming in magnifies the globe inside its circle, like a lens, rather than growing the circle past the edges of
// its square. Zooming out below 1 shrinks the circle with the globe.
const lens = (zoom: number) => 0.455 * Math.min(1, zoom);
function paint(canvas: HTMLCanvasElement, points: Point[], view: View, layer: Layer, ground?: Ground) {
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
    radius = width * lens(view.zoom),
    dot = radius * Math.pow(clamp(view.zoom, 1, 8), 0.45); // dots grow more slowly than the globe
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
  let dots = 1;
  if (ground) {
    // Each view is drawn at its true size on the globe, so it grows out of the mine as the view closes in. It
    // fades in once it is large enough to read, and only once the globe has turned to face the mine.
    const at = position(ground.at),
      facing = smooth((at.depth - 0.965) / 0.03);
    dots = 1 - smooth((view.zoom - 8) / 24); // the dots thin out as the land itself comes into view
    ctx.imageSmoothingQuality = "high";
    ground.layers.forEach(({ image, km }, i) => {
      const side = (km / earth) * radius * view.zoom,
        cover = side / (2 * radius);
      // a view far larger than the circle is hidden by the next one in
      if (!facing || cover < 0.3 || (cover > 12 && i < ground.layers.length - 1)) return;
      ctx.globalAlpha = facing * smooth((cover - 0.3) / 0.5);
      ctx.drawImage(image, at.x * width - side / 2, at.y * width - side / 2, side, side);
    });
  }
  for (const point of dots ? points : []) {
    const { x, y, depth } = position(point);
    if (depth <= 0 || x < -0.05 || y < -0.05 || x > 1.05 || y > 1.05) continue;
    const c = point.cell;
    const level = c ? Math.min(4, Math.floor(Math.log2(1 + c[2]) / 1.8)) : 0;
    const size = (c ? 0.011 + 0.0037 * level : 0.008) * dot;
    if (Math.hypot(x * width - mid, y * width - mid) > radius + size) continue;
    ctx.globalAlpha = (0.28 + depth * 0.72) * dots;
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
    canvas = useRef<HTMLCanvasElement>(null),
    mineCanvas = useRef<HTMLCanvasElement>(null);
  const blocks = useRef<MineBlocks | undefined>(undefined);
  const grounds = useRef<Ground[]>([]),
    ground = useRef<Ground | undefined>(undefined),
    hurry = useRef(false);
  const clock = useRef({ on: false, elapsed: 0, last: 0, frame: 0 });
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
  const [canTour, setCanTour] = useState(false);
  const [touring, setTouring] = useState(false);
  const [stop, setStop] = useState<Stop>();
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
    const draw = () => paint(el, points, current.current, layer, ground.current);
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
    if (canvas.current) paint(canvas.current, points, view, layer, ground.current);
  }, [view, points, layer]);

  // The tour needs the three mines as 3D blocks and the satellite views around them. They load once the globe has
  // its data, and not at all for a visitor who asked for less motion or less data.
  const loaded = points.length > 0;
  useEffect(() => {
    const el = mineCanvas.current;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!loaded || !el || saving || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    const pictures = Promise.all(
      mineSites.map(async (mine) => ({
        at: coordinates(mine.longitude, mine.latitude),
        layers: await Promise.all(
          views.map(async ([name, km]) => {
            const image = new Image();
            image.src = "/models/" + mine.id + "-" + name + ".webp";
            await image.decode();
            return { image, km };
          }),
        ),
      })),
    );
    Promise.all([pictures, import("@/lib/mineBlocks")])
      .then(async ([seen, m]) => {
        const made = await m.createMineBlocks(el, mineSites.map((mine) => "/models/" + mine.id + ".glb"));
        if (!active) return made.dispose();
        grounds.current = seen;
        blocks.current = made;
        setCanTour(true);
        setTouring(true);
      })
      .catch(() => {});
    return () => {
      active = false;
      blocks.current?.dispose();
      blocks.current = undefined;
    };
  }, [loaded]);

  // While the tour plays, each frame is a function of how long it has played: the globe's view, how visible the
  // globe is, and the mine block over it. It waits while the globe is off screen or the tab is hidden.
  useEffect(() => {
    const node = surface.current,
      globe = canvas.current,
      block = mineCanvas.current,
      made = blocks.current,
      time = clock.current;
    if (!touring || !node || !globe || !block || !made) return;
    time.on = true;
    time.last = 0;
    let visible = true,
      side = 0,
      label = "";
    const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.2 });
    watch.observe(node);
    const tick = (now: number) => {
      if (!time.on) return;
      time.frame = requestAnimationFrame(tick);
      if (!visible || document.hidden) {
        time.last = 0;
        return;
      }
      if (time.last) time.elapsed += Math.min(0.1, (now - time.last) / 1000);
      time.last = now;
      const s = tour(time.elapsed);
      ground.current = grounds.current[s.ground];
      update(s.view);
      globe.style.opacity = String(s.globe);
      // the pins give way as the land comes into view
      node.style.setProperty("--tour-globe", String(s.globe * pinsShow(s.view.zoom)));
      block.style.opacity = String(s.mine.alpha);
      if (s.mine.alpha > 0) {
        if (side !== node.clientWidth) made.resize((side = node.clientWidth), Math.min(window.devicePixelRatio || 1, 2));
        made.render(s.mine);
      }
      const approaching = !s.arrived && s.ground === s.target;
      const next = s.ground + (s.arrived ? "!" : approaching ? ">" : "<");
      if (next !== label) {
        label = next;
        if (s.arrived) void import("@google/model-viewer").catch(() => {}); // a press on the mine opens its full view
        setStop({ site: mineSites[s.ground], arrived: s.arrived, approaching });
      }
    };
    time.frame = requestAnimationFrame(tick);
    return () => {
      time.on = false;
      cancelAnimationFrame(time.frame);
      watch.disconnect();
      globe.style.opacity = "";
      block.style.opacity = "";
      node.style.removeProperty("--tour-globe");
    };
  }, [touring, update]);

  // Hands the globe back to the visitor from wherever the tour has reached. With `settle`, a zoomed-in view eases
  // back out; otherwise it is whole at once. Returns the mine on screen, if the tour was showing one.
  const stopTour = useCallback(
    (settle = false) => {
      const time = clock.current;
      if (!time.on) return undefined;
      const s = tour(time.elapsed);
      time.on = false;
      cancelAnimationFrame(time.frame);
      setTouring(false);
      setStop(undefined);
      const at = { longitude: ((s.view.longitude + 540) % 360) - 180, latitude: clamp(s.view.latitude, -85, 85) };
      const from = s.view.zoom;
      if (!settle || s.arrived || from < 1.02) {
        ground.current = undefined;
        update({ ...at, zoom: 1 });
        return s.arrived ? mineSites[s.target] : undefined;
      }
      // Pull back out to the whole globe, through the satellite views if the tour was among them.
      update({ ...at, zoom: from });
      const start = performance.now(),
        length = 320 + 110 * Math.log(from);
      const ease = (now: number) => {
        const t = Math.min(1, (now - start) / length);
        if (travelling.current || clock.current.on) return;
        if (t === 1) ground.current = undefined;
        update({ ...current.current, zoom: Math.exp(Math.log(from) * (1 - t * t * (3 - 2 * t))) });
        if (t < 1) frame.current = requestAnimationFrame(ease);
      };
      frame.current = requestAnimationFrame(ease);
      return undefined;
    },
    [update],
  );

  const flyTo = useCallback(
    (mine: Site, origin?: HTMLElement | null) => {
      stopTour();
      if (travelling.current) return;
      travelling.current = true;
      focusReturn.current = origin ?? surface.current;
      beforeFlight.current = current.current;
      setDestination(mine.name);
      setCell(undefined);
      // The flight is one move. The globe turns to the mine while the view starts to close in; the satellite views
      // of the land around the mine come in under the dots, each wider one giving way to the next, until the
      // mine's own ground is as large as its block. The block fades in over that ground and tips up into 3D, and
      // only then does the full view open over it. A press on the way skips to the end.
      const from = current.current;
      const delta = ((mine.longitude - from.longitude + 540) % 360) - 180;
      const climb = mine.latitude - from.latitude;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const node = surface.current,
        globe = canvas.current,
        block = mineCanvas.current,
        index = mineSites.indexOf(mine),
        seen = grounds.current[index],
        made = node && globe && block && seen && !reduced ? blocks.current : undefined;
      const deep = made ? deepest[index] : arrival;
      const fly = reduced ? 0 : (made ? 2500 : 1150) + Math.min(750, Math.hypot(delta, climb) * 7); // a longer trip takes longer
      const tip = made ? 900 : 0;
      if (made && node) made.resize(node.clientWidth, Math.min(window.devicePixelRatio || 1, 2));
      ground.current = made ? seen : undefined;
      hurry.current = false;
      void import("@google/model-viewer").catch(() => {}); // so the full view's own 3D is ready when the flight ends
      const start = performance.now();
      const animate = (now: number) => {
        const ms = hurry.current ? fly + tip : now - start;
        const t = fly ? Math.min(1, ms / fly) : 1;
        const turn = made ? smoother(t / 0.45) : smoother(t / 0.8),
          close = made ? smooth((t - 0.12) / 0.88) : smooth((t - 0.1) / 0.9);
        const zoom = Math.exp(Math.log(from.zoom) + (Math.log(deep) - Math.log(from.zoom)) * close);
        update({ longitude: from.longitude + delta * turn, latitude: from.latitude + climb * turn, zoom });
        if (made && node && globe && block) {
          const depth = zoom / deep,
            tipped = smoother((ms - fly) / tip);
          globe.style.opacity = String(1 - smooth((ms - fly) / (tip * 0.8)));
          node.style.setProperty("--tour-globe", String(pinsShow(zoom)));
          block.style.opacity = String(blockShows(depth));
          if (depth > 0.3)
            made.render({ index, scale: depth, phi: 2 + 37 * tipped, theta: 26 * tipped, distance: 5.1 - 0.85 * tipped });
        }
        if (ms < fly + tip) frame.current = requestAnimationFrame(animate);
        else setSite(mine);
      };
      frame.current = requestAnimationFrame(animate);
    },
    [update, stopTour],
  );

  const zoom = useCallback(
    (factor: number, focus?: Position) => {
      stopTour();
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
    [update, flyTo, stopTour],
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
      if (pos.depth > 0 && distance < nearest && Math.hypot(pos.x - 0.5, pos.y - 0.5) < lens(current.current.zoom)) {
        nearest = distance;
        selected = p.cell;
      }
    }
    setCell(selected);
  }
  function reset() {
    stopTour();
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
    if (delta[event.key] || ["Enter", "+", "=", "-", "Home"].includes(event.key)) {
      // Enter on a mine the tour is showing opens it, as a click does.
      const shown = stopTour();
      if (shown && event.key === "Enter") {
        openMine(shown);
        event.preventDefault();
        return;
      }
    }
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
  // Opens a mine the tour is showing, without the flight: the tour has already arrived.
  function openMine(mine: Site) {
    focusReturn.current = surface.current;
    beforeFlight.current = current.current;
    travelling.current = true;
    setCell(undefined);
    setDestination(mine.name);
    setSite(mine);
  }
  function play() {
    if (touring) return void stopTour(true);
    if (travelling.current || !blocks.current) return;
    clock.current.elapsed = 0;
    setCell(undefined);
    setTouring(true);
  }
  // Back from a mine's full view. After a flight the globe is still down at the mine, so it pulls back out through
  // the satellite views and turns to where it was.
  function back() {
    setSite(undefined);
    setDestination("");
    if (canvas.current) canvas.current.style.opacity = "";
    if (mineCanvas.current) mineCanvas.current.style.opacity = "";
    requestAnimationFrame(() => {
      (focusReturn.current?.isConnected ? focusReturn.current : surface.current)?.focus({
        preventScroll: true,
      });
    });
    const node = surface.current,
      from = current.current,
      to = beforeFlight.current;
    const settle = () => {
      ground.current = undefined;
      travelling.current = false;
      node?.style.removeProperty("--tour-globe");
      update(to);
    };
    if (!ground.current || from.zoom < to.zoom * 1.05 || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return settle();
    const delta = ((to.longitude - from.longitude + 540) % 360) - 180,
      climb = to.latitude - from.latitude,
      length = 620 + 90 * Math.log(from.zoom / to.zoom),
      start = performance.now();
    const pull = (now: number) => {
      const t = Math.min(1, (now - start) / length);
      if (t === 1) return settle();
      // away from the mine quickly, then gently out to the whole globe as it turns back
      const turn = smoother((t - 0.2) / 0.8),
        zoom = Math.exp(Math.log(from.zoom) + (Math.log(to.zoom) - Math.log(from.zoom)) * (1 - Math.pow(1 - t, 3)));
      node?.style.setProperty("--tour-globe", String(pinsShow(zoom)));
      update({ longitude: from.longitude + delta * turn, latitude: from.latitude + climb * turn, zoom });
      frame.current = requestAnimationFrame(pull);
    };
    frame.current = requestAnimationFrame(pull);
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
          data-touring={touring || undefined}
          onKeyDown={key}
          onPointerDown={(e) => {
            if (e.button === 0 && travelling.current) hurry.current = true; // skip the rest of a flight
            if (
              e.button !== 0 ||
              travelling.current ||
              (e.target instanceof Element && e.target.closest("button"))
            )
              return;
            // A press during the tour takes the globe over; on a mine the tour is showing, it opens that mine.
            const shown = stopTour(true);
            if (shown) return openMine(shown);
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
          <canvas ref={mineCanvas} className="globe-mine" aria-hidden="true" />
          {/* What the mine is, set around its block while the tour shows it. The full view has the rest. */}
          {stop && (
            <div className="globe-facts" data-on={stop.arrived || undefined} aria-hidden="true">
              <p>
                <strong>{stop.site.name}</strong>
                <span>
                  {stop.site.commodity} · {stop.site.region}
                </span>
              </p>
              <p>
                <strong>
                  {stop.site.capacity} {stop.site.unit}
                </strong>
                <span>
                  {stop.site.measure} · {stop.site.reporting}
                </span>
              </p>
            </div>
          )}
          {markers.map(({ site: mine, point }) => {
            const pos = project(view)(point);
            return (
              !stop?.arrived &&
              pos.depth > 0.025 &&
              Math.hypot(pos.x - 0.5, pos.y - 0.5) < lens(view.zoom) * 0.97 && (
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
            stopTour();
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
        {canTour && (
          <button aria-label={touring ? "Pause the tour" : "Play the tour of three mines"} onClick={play}>
            {touring ? <Pause size={14} /> : <Play size={14} />}
          </button>
        )}
      </div>
      <div className="globe-legend" aria-live={touring ? "off" : "polite"}>
        {stop?.arrived
          ? stop.site.operator
          : stop?.approaching
            ? "Approaching " + stop.site.name
          : destination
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
        <span>
          {touring
            ? stop?.arrived
              ? "Select the mine to explore it in 3D."
              : "A tour of three mines. Drag to take over."
            : "Drag to rotate. Select a 3D pin or zoom over it."}
        </span>
        <span className="sr-only">
          Use arrow keys to turn the globe, Enter to inspect the plant nearest the centre, and Home to
          reset.
        </span>
        <a href="https://datasets.wri.org/datasets/global-power-plant-database">
          Power plants · WRI v1.3.0
        </a>{" "}
        <a
          href="https://s2maps.eu"
          title="Sentinel-2 cloudless by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016)"
        >
          Satellite · Sentinel-2 cloudless 2016 by EOX
        </a>{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">Both CC BY 4.0</a>
      </figcaption>
      {site && <MineSite site={site} onClose={back} origin={() => surface.current?.getBoundingClientRect()} />}
    </figure>
  );
}
