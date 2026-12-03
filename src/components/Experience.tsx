"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, GraduationCap, LineChart, Microscope, Smartphone, Waypoints, type LucideIcon } from "lucide-react";
import { education, experience } from "@/data/portfolio";
import Orchestration from "./Orchestration";
import GhostArtwork from "./ghost/GhostArtwork";

type Entry = {
  id: string; title: string; company: string; companyUrl?: string; period: string; description: string;
  highlights?: { label: string; text: string }[]; technologies: string[]; product?: { name: string; href: string };
};
function degreeEntry(index: number, id: string, description: string): Entry {
  const degree = education[index];
  return { id, title: degree.degree, company: degree.school, companyUrl: "https://www.brown.edu/", period: degree.period.replace(" - ", " – "), description,
    highlights: [{ label: "Grade point average", text: degree.gpa }], technologies: degree.coursework };
}
const stops: {role: Entry; label: string; shortRole: string; icon: LucideIcon; x: number; y: number}[] = [
  { role: degreeEntry(1, "brown-history", "I studied history alongside computer science, from the history of law to Stalinism and colonial America. My minor was in data science."), label: "Brown", shortRole: "BA History", icon: BookOpen, x: 96, y: 78 },
  { role: degreeEntry(0, "brown-masters", "I stayed at Brown for a master’s in data science, studying statistics, machine learning and data engineering. I also joined the Singh Lab to work on ageing."), label: "Brown", shortRole: "MSc Data Science", icon: GraduationCap, x: 300, y: 78 },
  { role: experience[3], label: "Singh Lab", shortRole: "Ageing research", icon: Microscope, x: 504, y: 78 },
  { role: experience[2], label: "dunnhumby", shortRole: "Associate", icon: Smartphone, x: 504, y: 217 },
  { role: experience[1], label: "dunnhumby", shortRole: "Research Engineer", icon: LineChart, x: 300, y: 217 },
  { role: experience[0], label: "NatureAlpha", shortRole: "AI engineering", icon: Waypoints, x: 96, y: 217 },
];

const legs = ["M96 78H300", "M300 78H504", "M504 78C591 78 591 217 504 217", "M504 217H300", "M300 217H96"];
const road = legs.join(" ");
const currentStop = stops.length - 1;

export default function Experience() {
  const [selected, setSelected] = useState(currentStop);
  const route = useRef<SVGPathElement>(null);
  const token = useRef<HTMLSpanElement>(null);
  const detail = useRef<HTMLElement>(null);
  const position = useRef<number>();
  const { role } = stops[selected];

  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.slice(1);
      const index = stops.findIndex(stop => stop.role.id === hash);
      if (index >= 0 || !hash) setSelected(index < 0 ? currentStop : index);
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, []);

  useEffect(() => {
    if (!route.current || !token.current) return;
    const path = route.current;
    const piece = token.current;
    const tracks = path.ownerSVGElement?.querySelectorAll<SVGPathElement>("[data-leg]");
    if (!tracks) return;
    const target = Array.from(tracks).slice(0, selected).reduce((sum, leg) => sum + leg.getTotalLength(), 0);
    const start = position.current ?? target;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function place(distance: number) {
      const point = path.getPointAtLength(distance);
      piece.style.left = (point.x / 600) * 100 + "%";
      piece.style.top = (point.y / 310) * 100 + "%";
      position.current = distance;
    }
    if (preference.matches || Math.abs(target - start) < 1) {
      place(target);
      return;
    }
    const begin = performance.now();
    const duration = Math.min(850, 300 + Math.abs(start - target) * 0.55);
    let frame = 0;
    function tick(now: number) {
      const t = preference.matches ? 1 : Math.min(1, (now - begin) / duration);
      place(start + (target - start) * (t * t * (3 - 2 * t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [selected]);

  function visit(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const hash = "#" + stops[index].role.id;
    if (window.location.hash !== hash) window.history.pushState(window.history.state, "", hash);
    setSelected(index);
  }

  return (
    <section data-pip-view="career" id="experience" className="journey mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="journey-heading">
      <header className="journey-heading">
        <h1 id="journey-heading">Experience</h1>
        <p>I started at Brown in 2018, studying history before a master’s in data science. My path since then runs from ageing research to retail and AI engineering in London.</p>
      </header>
      <div className="journey-layout" data-pip-view={role.id}>
        <nav data-no-swipe className="journey-navigation" aria-label="Career stops">
          <p className="journey-instruction">Choose a stop from Brown to NatureAlpha.</p>
          <div className="journey-board">
            <svg aria-hidden="true" viewBox="0 0 600 310" preserveAspectRatio="none">
              <defs>{legs.map(leg => <path data-leg key={leg} d={leg} />)}</defs>
              <path className="route-edge" d={road} />
              <path className="route-paving" ref={route} d={road} />
              <path className="route-line" d={road} />
              <path className="route-direction" d="m193 73 7 5-7 5m203-10 7 5-7 5m169 59 4 7 4-7m-168 71-7 5 7 5m-204-10-7 5 7 5" />
            </svg>
            <span className="journey-piece" ref={token} aria-hidden="true"><svg viewBox="0 0 160 132"><GhostArtwork /></svg></span>
            <ol>
              {stops.map(({ role: stop, label, shortRole, icon: Icon, x, y }, index) => (
                <li key={stop.id} style={{ left: (x / 600) * 100 + "%", top: (y / 310) * 100 + "%" }}>
                  <a id={stop.id} href={"#" + stop.id} onClick={event => visit(event, index)} aria-current={selected === index ? "step" : undefined} aria-controls="role-detail" aria-label={stop.company + ", " + stop.title}>
                    <span className="journey-stop-date">{stop.period.split(" – ")[0]}</span>
                    <span className="journey-marker"><Icon size={20} aria-hidden="true" /></span>
                    <span className="journey-stop-name">{label}</span>
                    <span className="journey-stop-role">{shortRole}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div className="journey-controls">
            {selected > 0 && <a href={"#" + stops[selected - 1].role.id} onClick={event => visit(event, selected - 1)}><ArrowLeft size={15} aria-hidden="true" /> Previous stop</a>}
            <button className="journey-read" type="button" onClick={() => { detail.current?.focus({ preventScroll: true }); detail.current?.scrollIntoView({ block: "start" }); }}>
              {role.id.startsWith("brown-") ? "Read degree" : "Read role"} <ArrowDown size={14} aria-hidden="true" />
            </button>
            {selected < currentStop && <a className="journey-forward" href={"#" + stops[selected + 1].role.id} onClick={event => visit(event, selected + 1)}>Next stop <ArrowRight size={15} aria-hidden="true" /></a>}
          </div>
        </nav>

        <section ref={detail} id="role-detail" tabIndex={-1} className="journey-detail" aria-labelledby="role-title">
          <p className="journey-date">{role.period}</p>
          <h2 id="role-title">{role.title}</h2>
          {role.companyUrl ? <a href={role.companyUrl} className="journey-company">{role.company} <ArrowUpRight size={14} aria-hidden="true" /></a> : <p className="journey-company">{role.company}</p>}
          <p className="journey-description">{role.description}</p>
          {role.highlights && <dl className="journey-facts">{role.highlights.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.text}</dd></div>)}</dl>}
          {role.id === "naturealpha" && <Orchestration example="alphax" />}
          {role.id === "singh-lab" && <Link href="/research/" className="work-link">My co-first-author paper <ArrowRight size={15} aria-hidden="true" /></Link>}
          {role.id.startsWith("brown-") && <a href="#education" className="work-link">Full education at Brown <ArrowDown size={15} aria-hidden="true" /></a>}
          {role.product && <a className="work-link" href={role.product.href}>{role.product.name} <ArrowUpRight size={15} aria-hidden="true" /></a>}
          <p className="journey-tools">{role.technologies.join(" · ")}</p>
        </section>
        <span className="sr-only" role="status">{role.title} at {role.company}</span>
      </div>
    </section>
  );
}
