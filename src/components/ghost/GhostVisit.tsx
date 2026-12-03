"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import GhostArtwork from "./GhostArtwork";
import { useGhostConversation } from "./GhostConversation";
import GhostGuide from "./GhostGuide";

export default function GhostVisit() {
  const { visit, nextStop, endVisit, messages } = useGhostConversation();
  const pathname = usePathname();
  const [chatOpen, setChatOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const companion = useRef<HTMLElement>(null);
  const focusOnOpen = useRef(false);
  const [dismissed, setDismissed] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const guidePage = pathname === "/" || pathname === "/guide/" || pathname === "/projects/ghost/";
  const arrived = useRef("");
  const stop = visit?.stops[visit.index];
  const here = Boolean(stop && stop.href.split("#")[0] === pathname);
  useEffect(() => {
    if (chatOpen && focusOnOpen.current) {
      companion.current?.querySelector("input")?.focus({ preventScroll: true });
      focusOnOpen.current = false;
    }
  }, [chatOpen]);
  useEffect(() => {
    if (pathname !== "/") return;
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      const past = entry.boundingClientRect.bottom <= 0;
      setPastHero(past);
      if (!past) setChatOpen(false);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!stop) { arrived.current = ""; return; }
    if (here) arrived.current = stop.href;
    else if (arrived.current === stop.href) endVisit();
  }, [stop, here, endVisit]);

  useEffect(() => {
    const sync = () => setChatOpen(!guidePage && window.location.hash === "#pip");
    sync();
    if (guidePage) setDismissed(false);
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname, guidePage]);

  if (!visit || !stop || !here) {
    if (visit || (guidePage && !(pathname === "/" && pastHero)) || dismissed) return null;
    return (
      <aside ref={companion} className="pip-companion" aria-label="Pip companion" data-open={chatOpen} data-no-swipe
        onKeyDown={event => {
          if (event.key === "Escape" && chatOpen) {
            event.stopPropagation();
            setChatOpen(false);
            launcher.current?.focus({ preventScroll: true });
          }
        }}>
        {chatOpen && <GhostGuide dock />}
        <div className="pip-companion-bar">
          <button type="button" ref={launcher} onClick={event => {
            focusOnOpen.current = !chatOpen && event.detail === 0;
            setChatOpen(!chatOpen);
          }} aria-expanded={chatOpen}>
            <svg key={pathname} className="visit-character pip-arrival" viewBox="0 0 160 132" aria-hidden="true"><GhostArtwork /></svg>
            {chatOpen ? "Close conversation" : messages.length ? "Continue with Pip" : "Ask Pip"}
          </button>
          {chatOpen ? <Link href="/guide/">How Pip works</Link> : <button type="button" aria-label="Dismiss Pip" onClick={() => setDismissed(true)}><X size={14} aria-hidden="true" /></button>}
        </div>
      </aside>
    );
  }
  return (
    <aside className="ghost-visit" aria-label="Pip guided visit" data-no-swipe>
      <svg className="visit-character" viewBox="0 0 160 132" aria-hidden="true"><GhostArtwork /></svg>
      <div>
        <p>Pip {visit.stops.length > 1 && <span> · {visit.index + 1} of {visit.stops.length}</span>}</p>
        <strong>{stop.label}</strong>
        <button onClick={() => visit.index < visit.stops.length - 1 ? nextStop() : endVisit(true)}>
          {visit.index < visit.stops.length - 1 ? "Next stop" : "Back to chat"} <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
      <button className="visit-close" aria-label="End guided visit" onClick={() => endVisit()}><X size={16} aria-hidden="true" /></button>
    </aside>
  );
}
