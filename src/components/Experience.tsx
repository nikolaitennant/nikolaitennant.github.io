"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, LineChart, Microscope, Smartphone, Waypoints } from "lucide-react";
import { education, experience } from "@/data/portfolio";
import Education from "./Education";
import PipArtwork from "./pip/PipArtwork";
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
  { id: "brown-masters", icon: null, label: "Brown University", title: "MSc in Data Science", period: education[0].period.replace(" - ", " – "), summary: "I tested whether SenID could recognise senescent cells across species." },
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

function Highlights({ items }: { items?: { label: string; text: string }[] }) {
  return items && <ul className="timeline-facts">{items.map(item => <li key={item.label}>{item.text}</li>)}</ul>;
}

function Role({ id, repeatEmployer }: { id: string; repeatEmployer: boolean }) {
  const role = experience.find(item => item.id === id);
  if (!role) return <Education level={id === "brown-masters" ? "masters" : "bachelors"} />;
  const study = "study" in role ? role.study : undefined;
  const highlights = "highlights" in role ? role.highlights : undefined;
  return <>
    {!repeatEmployer && <p className="employer-context"><a href={role.companyUrl}>{role.company}<ArrowUpRight size={13} aria-hidden="true" /></a> {role.companyContext}</p>}
    <div className="station-body">
      <div className="station-prose">
        {study && <h3 className="timeline-subheading">Applied data science rotation</h3>}
        <p>{role.description}</p>
        {study && "profiling" in role && <>
          <p>{study.problem}</p>
          <p>{study.method}</p>
          <RetailFigure />
          <p>{role.profiling}</p>
        </>}
        {role.story?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {id === "singh-lab" && <Highlights items={highlights} />}
      </div>
      {highlights && id !== "singh-lab" && <div>
        {study && <h3 className="timeline-subheading">Data engineering rotation</h3>}
        <Highlights items={highlights} />
      </div>}
      {role.product && <div className="station-links">
        <SystemFigure />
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
    </div>
  </>;
}

type Pin = { x: number; y: number };

// Split the resting S-curve at its midpoint. As the panel opens, the two
// halves bend around the story and a straight section grows between them.
function roadSegment(a: Pin, b: Pin, inset: number, top: number, bottom: number, progress: number) {
  const dx = b.x - a.x, dy = b.y - a.y;
  if (inset >= a.x || progress <= 0) {
    const mid = a.y + dy / 2;
    return ` C${a.x} ${mid}, ${b.x} ${mid}, ${b.x} ${b.y}`;
  }
  const t = Math.min(1, progress * 2);
  const blend = t * t * (3 - 2 * t);
  const mix = (start: number, end: number) => start + (end - start) * blend;
  top = Math.min(top, bottom);
  const edge = inset / 3, turn = Math.min(48, (bottom - top) / 2);
  const x = mix(a.x + dx / 2, edge);
  return [
    ` V${mix(a.y, top)}`,
    ` C${a.x} ${mix(a.y + dy / 4, top + turn)}, ${mix(a.x + dx / 4, edge)} ${mix(a.y + dy * .375, top)}, ${x} ${mix(a.y + dy / 2, top + turn)}`,
    ` V${mix(a.y + dy / 2, bottom - turn)}`,
    ` C${mix(b.x - dx / 4, edge)} ${mix(b.y - dy * .375, bottom)}, ${b.x} ${mix(b.y - dy / 4, bottom - turn)}, ${b.x} ${mix(b.y, bottom)}`,
    ` V${b.y}`,
  ].join("");
}

export default function Experience() {
  const [openStops, setOpenStops] = useState<number[]>([]);
  const [enhanced, setEnhanced] = useState(false);
  const selected = openStops.at(-1) ?? null;
  const strip = useRef<HTMLDivElement>(null);
  const bird = useRef<HTMLSpanElement>(null);
  const perch = useRef(current);
  const position = useRef<Pin | null>(null);
  const jump = useRef<string | null>(null);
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
      perch.current = index;
      setOpenStops(open => open.at(-1) === index ? open : [...open.filter(item => item !== index), index]);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => readStop(id));
    }
    fromLocation();
    window.addEventListener("hashchange", fromLocation);
    window.addEventListener("popstate", fromLocation);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", fromLocation); window.removeEventListener("popstate", fromLocation); };
  }, []);
  useEffect(() => {
    const route = strip.current, pip = bird.current?.querySelector("svg");
    if (!route || !pip) return;
    const observer = new IntersectionObserver(([entry]) => {
      route.toggleAttribute("data-pip-visible", entry.isIntersecting);
    }, { rootMargin: "-80px 0px 0px" });
    observer.observe(pip);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    const root = strip.current, token = bird.current;
    if (!root || !token) return;
    const stations = Array.from(root.querySelectorAll<HTMLElement>(".map-station"), station => ({
      pin: station.querySelector<HTMLElement>(".map-pin")!,
      clip: station.querySelector<HTMLElement>(".station-clip")!,
      detail: station.querySelector<HTMLElement>(".map-detail")!,
      body: station.querySelector<HTMLElement>(".station-body")!,
    }));
    const track = root.querySelector<SVGPathElement>(".map-track")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const destination = perch.current;
    let end = { x: 0, y: 0 };
    function measure() {
      const bounds = root!.getBoundingClientRect();
      const points = stations.map(({ pin }) => {
        const rect = pin.getBoundingClientRect();
        return { x: rect.left + rect.width / 2 - bounds.left, y: rect.top + rect.height / 2 - bounds.top };
      });
      end = points[destination];
      let path = `M${points[0].x} ${points[0].y}`;
      for (let i = 0; i < points.length - 1; i++) {
        const { clip, detail, body } = stations[i];
        const panel = clip.getBoundingClientRect(), story = body.getBoundingClientRect();
        const progress = panel.height / Math.max(1, detail.getBoundingClientRect().height);
        path += roadSegment(points[i], points[i + 1], story.left - bounds.left,
          story.top - bounds.top, Math.min(panel.bottom, story.bottom) - bounds.top, progress);
      }
      track.setAttribute("d", path);
    }
    measure();

    // A second click can redirect Pip in mid-flight. Start at the last
    // painted position, independent of the length of the unfolding road.
    const start = position.current ?? end;
    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    const duration = distance < 1 ? 0 : Math.min(680, 290 + distance * .55);
    const begin = performance.now();
    let frame = 0;
    function place(now: number) {
      const t = reduced.matches || !duration ? 1 : Math.min(1, Math.max(0, (now - begin) / duration));
      const ease = t * t * (3 - 2 * t);
      const lift = Math.sin(t * Math.PI);
      const x = start.x + (end.x - start.x) * ease - lift * Math.min(18, end.x * .24);
      const y = start.y + (end.y - start.y) * ease - lift * Math.min(distance * .12, 18);
      position.current = { x, y };
      token!.style.transform = `translate3d(${x}px,${y}px,0) rotate(${lift * 8}deg)`;
      token!.toggleAttribute("data-flying", t < 1);
      return t < 1;
    }
    function fly(now: number) { if (place(now)) frame = requestAnimationFrame(fly); }
    fly(begin);
    const observer = new ResizeObserver(() => { measure(); place(performance.now()); });
    observer.observe(root);
    stations.forEach(({ clip }) => observer.observe(clip));
    if (jump.current) { readStop(jump.current); jump.current = null; }
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [openStops]);
  function choose(index: number, scroll = false) {
    const id = stops[index].id;
    if (scroll && selected === index && perch.current === index) { readStop(id); return; }
    const remaining = openStops.filter(item => item !== index);
    const next = !scroll && remaining.length < openStops.length ? remaining : [...remaining, index];
    perch.current = index;
    if (scroll) jump.current = id;
    const last = next.at(-1);
    window.history.replaceState(window.history.state, "", last === undefined ? location.pathname : "#" + stops[last].id);
    setOpenStops(next);
  }
  return <section data-pip-view="career" className="career-path mx-auto max-w-6xl px-5 sm:px-8" id="experience" aria-labelledby="path-heading">
    <header className="path-intro">
      <div className="path-title"><p>Providence <span aria-hidden="true">⟶</span> London</p><h1 id="path-heading">Experience</h1></div>
      <div className="path-preface"><p>I started studying ageing at Brown and kept working with the Singh Lab as I moved into industry. At dunnhumby I went from building models for Tesco Mobile to engineering data pipelines. At AlphaX I design the software that coordinates AI agents and keeps investigations running in parallel.</p>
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
      <span ref={bird} className="strip-bird journey-piece" aria-hidden="true"><svg viewBox="0 0 160 132"><PipArtwork /></svg></span>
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
              <span className="map-label"><span>{stop.label}</span><strong>{stop.title}</strong><span className="map-summary" aria-hidden={active}><span><span>{stop.summary}</span></span></span></span>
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
