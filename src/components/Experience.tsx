"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, GraduationCap, LineChart, Microscope, Smartphone, Waypoints } from "lucide-react";
import { education, experience } from "@/data/portfolio";
import Education from "./Education";
import GhostArtwork from "./ghost/GhostArtwork";

const stops = [
  { id: "brown-history", label: "Brown", title: "BA in History", period: education[1].period.replace(" - ", " – "), icon: BookOpen },
  { id: "brown-masters", label: "Brown", title: "MSc in Data Science", period: education[0].period.replace(" - ", " – "), icon: GraduationCap },
  ...[...experience].reverse().map((role, index) => ({ id: role.id, label: role.company, title: role.title, period: role.period,
    icon: [Microscope, Smartphone, LineChart, Waypoints][index] })),
];
const current = stops.length - 1;

function Role({ id }: { id: string }) {
  const role = experience.find(item => item.id === id);
  if (!role) return <Education level={id === "brown-masters" ? "masters" : "bachelors"} />;
  return <>
    <p className="timeline-place">{role.companyUrl ? <a href={role.companyUrl}>{role.company} <ArrowUpRight size={13} aria-hidden="true" /></a> : role.company}</p>
    <h2>{role.title}</h2><p>{role.description}</p>
    {role.story ? role.story.map(paragraph => <p key={paragraph}>{paragraph}</p>) :
      <ul className="timeline-facts">{role.highlights.map(item => <li key={item.label}>{item.text}</li>)}</ul>}
    {role.product && <a href={role.product.href} className="work-link">{role.product.name} <ArrowUpRight size={14} aria-hidden="true" /></a>}
    {id === "singh-lab" && <Link className="work-link" href="/research/">TimeFlies in <i>Scientific Reports</i><ArrowRight size={14} aria-hidden="true" /></Link>}
  </>;
}

export default function Experience() {
  const [selected, setSelected] = useState<number | null>(0);
  const strip = useRef<HTMLDivElement>(null);
  const bird = useRef<HTMLSpanElement>(null);
  const previous = useRef(0);
  const jump = useRef<string | null>(null);
  const alignButton = useRef<number | null>(null);
  function readStop(id: string) {
    const panel = document.getElementById(id);
    const stop = panel?.closest(".map-station")?.querySelector<HTMLButtonElement>(".map-stop");
    stop?.focus({ preventScroll: true });
    stop?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  useEffect(() => {
    let frame = 0;
    function fromLocation() {
      const hash = location.hash.slice(1);
      const id = hash === "education" ? "brown-history" : hash;
      const index = stops.findIndex(stop => stop.id === id);
      if (index < 0) return;
      setSelected(index);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => readStop(id));
    }
    fromLocation();
    window.addEventListener("hashchange", fromLocation);
    window.addEventListener("popstate", fromLocation);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", fromLocation); window.removeEventListener("popstate", fromLocation); };
  }, []);
  useLayoutEffect(() => {
    const root = strip.current, token = bird.current;
    if (!root || !token) return;
    const markers = Array.from(root.querySelectorAll<HTMLElement>(".map-pin"));
    const track = root.querySelector<SVGPathElement>(".map-track")!;
    let frame = 0;
    function draw(animate: boolean) {
      cancelAnimationFrame(frame);
      const bounds = root!.getBoundingClientRect();
      const points = markers.map(marker => { const r = marker.getBoundingClientRect(); return { x: r.left + r.width / 2 - bounds.left, y: r.top + r.height / 2 - bounds.top }; });
      let d = "M" + points[0].x + " " + points[0].y;
      const positions = [0];
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i], mid = (a.y + b.y) / 2;
        d += " C" + a.x + " " + mid + " " + b.x + " " + mid + " " + b.x + " " + b.y;
        track.setAttribute("d", d);
        positions.push(track.getTotalLength());
      }
      if (selected === null) { token!.hidden = true; return; }
      token!.hidden = false;
      const target = positions[selected], start = positions[previous.current] ?? target;
      const place = (length: number) => {
        const point = track.getPointAtLength(length);
        token!.style.transform = "translate(" + point.x + "px," + point.y + "px)";
      };
      if (!animate || start === target || matchMedia("(prefers-reduced-motion: reduce)").matches) { place(target); return; }
      const begin = performance.now(), duration = Math.min(900, 330 + Math.abs(target - start) * .6);
      function tick(now: number) { const t = Math.min(1, (now - begin) / duration); place(start + (target - start) * t * t * (3 - 2 * t)); if (t < 1) frame = requestAnimationFrame(tick); }
      frame = requestAnimationFrame(tick);
    }
    draw(true);
    if (selected !== null) previous.current = selected;
    // ResizeObserver reports initial geometry too. Redraw only for an actual size change.
    let size = root.offsetWidth + ":" + root.offsetHeight;
    const observer = new ResizeObserver(() => {
      const next = root.offsetWidth + ":" + root.offsetHeight;
      if (next !== size) { size = next; draw(false); }
    });
    observer.observe(root);
    if (jump.current) { readStop(jump.current); jump.current = null; }
    else if (selected !== null && alignButton.current !== null) {
      const delta = markers[selected].getBoundingClientRect().top - alignButton.current;
      if (Math.abs(delta) > 1) window.scrollBy({ top:delta, behavior:"instant" });
    }
    alignButton.current = null;
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [selected]);
  function choose(index: number, scroll = false) {
    const id = stops[index].id;
    if (scroll && selected === index) { readStop(id); return; }
    const close = selected === index && !scroll;
    if (scroll) jump.current = id;
    else alignButton.current = strip.current?.querySelectorAll(".map-pin")[index].getBoundingClientRect().top ?? null;
    window.history.replaceState(window.history.state, "", close ? location.pathname : "#" + id);
    setSelected(close ? null : index);
  }
  return <section data-pip-view="career" className="career-path mx-auto max-w-6xl px-5 sm:px-8" id="experience" aria-labelledby="path-heading">
    <header className="path-intro">
      <svg aria-hidden="true" viewBox="0 0 750 110" preserveAspectRatio="none"><path d="M-30 51C113-18 205 101 367 54S616 8 797 69V87C609 32 507 89 376 93S105 22-30 81Z"/><path d="M-33 89C112 29 229 126 389 91S632 38 790 83V106C632 69 539 119 398 128S110 71-33 117Z"/></svg>
      <h1 id="path-heading">Experience</h1><p>From a history degree at Brown to building production AI in London.</p>
      <a className="work-link" href="#naturealpha" onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); choose(current, true); }}>My current role at AlphaX <ArrowDown size={15} aria-hidden="true" /></a>
    </header>
    <p className="road-instruction">Choose a stop to explore my work and education.</p>
    <div className="career-strip" ref={strip}>
      <svg className="strip-road" aria-hidden="true">
        <defs><path id="career-road-path" className="map-track"/></defs>
        <use href="#career-road-path" className="map-edge"/><use href="#career-road-path" className="map-paving"/><use href="#career-road-path" className="map-centre"/>
      </svg>
      <span ref={bird} className="strip-bird journey-piece" aria-hidden="true"><svg viewBox="0 0 160 132"><GhostArtwork /></svg></span>
      <ol className="map-stations" aria-label="Career stops">
        {stops.map((stop, index) => {
          const active = selected === index, Icon = stop.icon;
          return <li key={stop.id} className="map-station" data-active={active}>
            <h2 className="station-heading"><button type="button" className="map-stop" onClick={() => choose(index)} aria-expanded={active} aria-controls={stop.id} aria-label={stop.label + ", " + stop.title}>
              <span className="map-date">{stop.period}</span>
              <span className="map-pin"><Icon size={18} aria-hidden="true" /></span>
              <span className="map-label"><span>{stop.label}</span><strong>{stop.title}</strong></span>
              <ChevronDown className="map-chevron" size={16} aria-hidden="true" />
            </button></h2>
            <section tabIndex={-1} id={stop.id} data-pip-view={stop.id} className="timeline-content map-detail" hidden={!active} aria-label={stop.label + " · " + stop.title}>
              {index === 0 && <span id="education" />}<Role id={stop.id} />
            </section>
          </li>;
        })}
      </ol>
    </div>
  </section>;
}
