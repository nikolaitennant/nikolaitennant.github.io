"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, LineChart, Microscope, Smartphone, Waypoints } from "lucide-react";
import { education, experience } from "@/data/portfolio";
import Education from "./Education";
import GhostArtwork from "./ghost/GhostArtwork";
import RetailFigure from "./RetailFigure";
import SystemFigure from "./SystemFigure";

const roleIcons: Record<string, typeof Microscope> = {
  "singh-lab": Microscope,
  "dunnhumby-associate": Smartphone,
  dunnhumby: LineChart,
  naturealpha: Waypoints,
};
const stops = [
  { id: "brown-history", icon: null, label: "Brown University", title: "BA in History", period: education[1].period.replace(" - ", " – "), summary: "The Russian Revolution, the early Soviet Union and a certificate in data fluency." },
  { id: "brown-masters", icon: null, label: "Brown University", title: "MSc in Data Science", period: education[0].period.replace(" - ", " – "), summary: "SenID recognised signs of cellular ageing across species." },
  ...[...experience].reverse().map(role => ({
    id: role.id, label: role.company, title: role.title, period: role.period, summary: role.mapSummary,
    icon: roleIcons[role.id] ?? Waypoints,
  })),
];
const current = stops.length - 1;
const landmarks = [
  { id: "brown-history", short: "Brown", art: "brown", caption: "Van Wickle Gates, Providence" },
  { id: "singh-lab", short: "Singh Lab", art: "lab", caption: "Drosophila melanogaster" },
  { id: "dunnhumby-associate", short: "dunnhumby", art: "retail", caption: "The handset assortment study" },
  { id: "naturealpha", short: "AlphaX", art: "mine", caption: "An open-pit copper mine" },
];

function Role({ id, repeatEmployer }: { id: string; repeatEmployer: boolean }) {
  const role = experience.find(item => item.id === id);
  if (!role) return <Education level={id === "brown-masters" ? "masters" : "bachelors"} />;
  return <>
    {!repeatEmployer && <p className="employer-context"><a href={role.companyUrl}>{role.company}<ArrowUpRight size={13} aria-hidden="true" /></a> {role.companyContext}</p>}
    {"study" in role && role.study ? <>
      <h3 className="timeline-subheading">Applied data science rotation</h3>
      <p>{role.description}</p>
      <p>{role.study.problem}</p>
      <p>{role.study.method}</p>
      <RetailFigure />
      <p>{role.profiling}</p>
      <h3 className="timeline-subheading">Data engineering rotation</h3>
    </> : role.story ? <div className="role-story">
      <div className="role-prose">
        <p>{role.description}</p>
        {role.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {id === "naturealpha" && <SystemFigure />}
    </div> : <p>{role.description}</p>}
    {"highlights" in role && role.highlights && <ul className="timeline-facts">{role.highlights.map(item => <li key={item.label}>{item.text}</li>)}</ul>}
    {role.product && <div className="station-links">
      <a href={role.product.href} className="work-link">{role.product.name} <ArrowUpRight size={14} aria-hidden="true" /></a>
      <Link className="degree-project" href="/#asset-globe">
        <Image src="/models/escondida-satellite.webp" width={768} height={768} sizes="92px" alt="Satellite view of the terraced Escondida copper mine in Chile" />
        <span>Explore an operating site on my public-data globe <ArrowRight size={14} aria-hidden="true" /></span>
      </Link>
    </div>}
    {id === "singh-lab" && <figure className="career-paper" data-pip-view="timeflies-6">
      <Link href="/research/#model-heading" aria-label="Explore the published TimeFlies model">
        <Image src="/research/timeflies/figure-6.webp" width={2008} height={902} sizes="(max-width:600px) 78vw, 350px" alt="Figure 6 compares five model families and diagrams the neural network that predicts donor age." />
      </Link>
      <figcaption><Link href="/research/#model-heading">TimeFlies, Fig. 6 <ArrowRight size={13} aria-hidden="true" /></Link><br />Tennant, Pavuluri et al. · <i>Scientific Reports</i> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a></figcaption>
    </figure>}
  </>;
}

export default function Experience() {
  const [openStops, setOpenStops] = useState<number[]>([]);
  const [enhanced, setEnhanced] = useState(false);
  const selected = openStops.at(-1) ?? null;
  const strip = useRef<HTMLDivElement>(null);
  const bird = useRef<HTMLSpanElement>(null);
  const previous = useRef(current);
  const jump = useRef<string | null>(null);
  const clickedTitle = useRef<{ element: HTMLElement; top: number } | null>(null);
  function readStop(id: string) {
    const panel = document.getElementById(id);
    const stop = panel?.closest(".map-station")?.querySelector<HTMLButtonElement>(".map-stop");
    stop?.focus({ preventScroll: true });
    stop?.scrollIntoView({ block: "start", behavior: "instant" });
  }
  useEffect(() => {
    setEnhanced(true);
    let frame = 0;
    function fromLocation() {
      const hash = location.hash.slice(1);
      const id = hash === "education" ? "brown-history" : hash;
      const index = stops.findIndex(stop => stop.id === id);
      if (index < 0) {
        if (!hash) setOpenStops(open => open.length ? [] : open);
        return;
      }
      setOpenStops(open => open.at(-1) === index ? open : [...open.filter(item => item !== index), index]);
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
    const origin = previous.current, destination = selected ?? current;
    let positions: number[] = [];
    function measure() {
      const bounds = root!.getBoundingClientRect();
      const points = markers.map(marker => { const r = marker.getBoundingClientRect(); return { x: r.left + r.width / 2 - bounds.left, y: r.top + r.height / 2 - bounds.top }; });
      let d = "M" + points[0].x + " " + points[0].y;
      positions = [0];
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i], mid = (a.y + b.y) / 2;
        d += " C" + a.x + " " + mid + " " + b.x + " " + mid + " " + b.x + " " + b.y;
        track.setAttribute("d", d);
        positions.push(track.getTotalLength());
      }
    }
    measure();
    const begin = performance.now();
    const duration = origin === destination || matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0 : Math.min(900, 330 + Math.abs(positions[destination] - positions[origin]) * .6);
    function place(now: number) {
      const t = duration ? Math.min(1, (now - begin) / duration) : 1;
      const distance = positions[origin] + (positions[destination] - positions[origin]) * t * t * (3 - 2 * t);
      const point = track.getPointAtLength(distance);
      token!.style.transform = "translate(" + point.x + "px," + point.y + "px)";
      return t;
    }
    function tick(now: number) { if (place(now) < 1) frame = requestAnimationFrame(tick); }
    tick(begin);
    previous.current = destination;
    const observer = new ResizeObserver(() => {
      measure();
      place(performance.now());
    });
    observer.observe(root);
    if (jump.current) { readStop(jump.current); jump.current = null; }
    else if (clickedTitle.current) {
      const { element, top } = clickedTitle.current;
      const delta = element.getBoundingClientRect().top - top;
      if (Math.abs(delta) > 1) window.scrollBy({ top:delta, behavior:"instant" });
    }
    clickedTitle.current = null;
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [openStops, selected]);
  function choose(index: number, scroll = false) {
    const id = stops[index].id;
    if (scroll && selected === index) { readStop(id); return; }
    const remaining = openStops.filter(item => item !== index);
    const next = !scroll && remaining.length < openStops.length ? remaining : [...remaining, index];
    if (scroll) jump.current = id;
    else {
      const element = strip.current?.querySelectorAll<HTMLElement>(".map-label strong")[index];
      if (element) clickedTitle.current = { element, top: element.getBoundingClientRect().top };
    }
    const last = next.at(-1);
    window.history.replaceState(window.history.state, "", last === undefined ? location.pathname : "#" + stops[last].id);
    setOpenStops(next);
  }
  return <section data-pip-view="career" className="career-path mx-auto max-w-6xl px-5 sm:px-8" id="experience" aria-labelledby="path-heading">
    <header className="path-intro">
      <div className="path-title"><p>Providence <span aria-hidden="true">⟶</span> London</p><h1 id="path-heading">Experience</h1></div>
      <div className="path-preface"><p>I studied history at Brown University. Since then I’ve built an ageing clock with biologists, rebuilt the assortment logic for Tesco Mobile’s handset range and designed a multi-agent system that maps companies’ physical operations.</p>
        <a className="work-link" href="#naturealpha" onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); choose(current, true); }}>My current role at AlphaX <ArrowDown size={15} aria-hidden="true" /></a>
      </div>
      <svg className="path-tide" aria-hidden="true" viewBox="0 0 360 96" preserveAspectRatio="none">
        <path d="M-8 32C60 4 108 9 160 41S288 82 369 27V43C295 99 223 88 157 58S55 18-8 52Z"/>
        <path d="M-8 54C74 8 115 33 171 61S297 90 369 44V66C302 99 233 109 163 80S60 42-8 75Z"/>
        <path d="M-8 26C58-1 110 10 162 39S287 77 369 24" fill="none"/>
      </svg>
    </header>
    <div className="route-column">
      <nav className="route-index" aria-label="Jump to an institution">
        {landmarks.map(place => <a key={place.id} href={"#" + place.id} onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault(); choose(stops.findIndex(stop => stop.id === place.id), true);
        }}>{place.short} <ArrowDown size={12} aria-hidden="true" /></a>)}
      </nav>
      <p className="sr-only" id="road-instruction">Open a stop along the road.</p>
      <div className="career-strip" ref={strip}>
      <svg className="strip-road" aria-hidden="true">
        <defs><path id="career-road-path" className="map-track"/></defs>
        <use href="#career-road-path" className="map-edge"/><use href="#career-road-path" className="map-paving"/><use href="#career-road-path" className="map-centre"/>
      </svg>
      <span ref={bird} className="strip-bird journey-piece" aria-hidden="true"><svg viewBox="0 0 160 132"><GhostArtwork /></svg></span>
      <ol className="map-stations" aria-label="Career stops" aria-describedby="road-instruction">
        {stops.map((stop, index) => {
          const active = openStops.includes(index), Icon = stop.icon;
          const place = landmarks.find(item => item.id === stop.id);
          const repeatEmployer = stops[index - 1]?.label === stop.label && (!enhanced || openStops.includes(index - 1));
          return <li key={stop.id} className="map-station" data-pip-view={stop.id} data-active={active} data-landmark={place?.art}>
            {place && <figure className="route-landmark">
              <Image src={"/experience/" + place.art + ".webp"} width={590} height={365} alt="" sizes="(max-width:650px) 80px, (max-width:959px) 145px, 235px" />
              <figcaption>{place.caption}</figcaption>
            </figure>}
            <h2 className="station-heading"><button type="button" className="map-stop" onClick={() => choose(index)} aria-expanded={active} aria-controls={stop.id}>
              <span className="map-date">{stop.period}</span>
              <span className="map-pin">
                {Icon ? <Icon size={18} aria-hidden="true" /> : <span className="brown-wordmark map-crest" aria-hidden="true">
                      <svg className="brown-logo-light" viewBox="0 0 166 287"><use href="/brown-university.svg#logo" width="580" height="287" /></svg>
                      <svg className="brown-logo-dark" viewBox="0 0 166 288"><use href="/brown-university.svg#logo_white" width="576" height="288" /></svg>
                    </span>}
              </span>
              <span className="map-label"><span>{stop.label}</span><strong>{stop.title}</strong>{!active && <span className="map-summary">{stop.summary}</span>}</span>
              <ChevronDown className="map-chevron" size={16} aria-hidden="true" />
            </button></h2>
            <section id={stop.id} data-pip-view={stop.id} className="station-reveal" data-open={active}
              inert={enhanced && !active} aria-hidden={enhanced ? !active : undefined} aria-label={stop.label + " · " + stop.title}>
              <div className="station-clip"><div className="timeline-content map-detail">
                {index === 0 && <span id="education" />}<Role id={stop.id} repeatEmployer={repeatEmployer} />
              </div></div>
            </section>
          </li>;
        })}
      </ol>
      </div>
    </div>
  </section>;
}
