"use client";

import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import GhostArtwork from "./GhostArtwork";
import PipPerch from "./PipPerch";
import { useGhostConversation } from "./GhostConversation";
import GhostGuide from "./GhostGuide";
import { compactPip } from "./pipLayout";

export default function GhostVisit() {
  const { visit, nextStop, endVisit, messages } = useGhostConversation();
  const pathname = usePathname();
  const [chatOpen, setChatOpen] = useState(false);
  const panelId = useId();
  const returnFocus = useRef(false);
  const [closedOn, setClosedOn] = useState("");
  useEffect(() => { setClosedOn(""); }, [pathname]);
  function closeChat() {
    returnFocus.current = true;
    setClosedOn(pathname);
    setChatOpen(false);
  }
  useLayoutEffect(() => {
    if (!chatOpen && returnFocus.current) {
      launcher.current?.focus({ preventScroll: true });
      returnFocus.current = false;
    }
  }, [chatOpen]);
  const launcher = useRef<HTMLButtonElement>(null);
  const companion = useRef<HTMLElement>(null);
  const focusOnOpen = useRef(false);
  const [dismissed, setDismissed] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const reading = ["/about/", "/blog/", "/reports/", "/research/", "/experience/", "/cv/"].some(path => pathname.startsWith(path));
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
    if (pathname !== "/") {
      setPastHero(false);
      return;
    }
    const hero = document.getElementById("hero");
    if (!hero) return;
    const compact = matchMedia(compactPip);
    const stage = hero.querySelector(".ghost-guide-stage") ?? hero;
    let observer: IntersectionObserver;
    const watchPip = () => {
      observer?.disconnect();
      // Hand over as the large bird passes behind the sticky header. On
      // phones keep waiting for the whole introduction to scroll away.
      const top = compact.matches ? 0 : document.querySelector(".site-header")?.clientHeight ?? 0;
      observer = new IntersectionObserver(([entry]) => {
        const past = entry.boundingClientRect.bottom <= top;
        setPastHero(past);
        if (!past) {
          setChatOpen(false);
          setClosedOn("");
        }
      }, { rootMargin: `-${top}px 0px 0px` });
      observer.observe(compact.matches ? hero : stage);
    };
    watchPip();
    compact.addEventListener("change", watchPip);
    return () => {
      observer.disconnect();
      compact.removeEventListener("change", watchPip);
    };
  }, [pathname]);

  useEffect(() => {
    if (!stop) { arrived.current = ""; return; }
    if (here) arrived.current = stop.href;
    else if (arrived.current === stop.href) endVisit();
  }, [stop, here, endVisit]);

  useEffect(() => {
    const sync = () => {
      const requested = !guidePage && window.location.hash === "#pip";
      if (requested) setDismissed(false);
      setChatOpen(requested);
    };
    setDismissed(false);
    sync();
    const ask = () => {
      if (guidePage) return;
      focusOnOpen.current = true;
      setDismissed(false);
      setChatOpen(true);
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("pip:ask", ask);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("pip:ask", ask);
    };
  }, [pathname, guidePage]);

  if (!visit || !stop || !here) {
    if ((guidePage && !(pathname === "/" && pastHero)) || dismissed) return null;
    return (
      <aside ref={companion} className="pip-companion" aria-label="Pip companion" data-open={chatOpen} data-reading={reading} data-no-swipe
        onKeyDown={event => {
          if (event.key === "Escape" && chatOpen) { event.stopPropagation(); closeChat(); }
        }}>
        {chatOpen ? <div className="pip-chat-panel" id={panelId}>
          <header className="pip-chat-header">
            <svg className="visit-character" viewBox="0 0 160 132" aria-hidden="true"><GhostArtwork /></svg>
            <h2>Pip</h2>
            <Link href="/guide/" aria-label="About Pip">About</Link>
            <button type="button" aria-label="Close conversation" onClick={closeChat}><X size={18} /></button>
          </header>
          <GhostGuide dock />
        </div> : <div className="pip-launcher">
          <button type="button" aria-label="Dismiss Pip" className="pip-dismiss" onClick={() => setDismissed(true)}><X size={13} /></button>
          <button type="button" ref={launcher} className="pip-call" aria-expanded={false} onClick={event => {
            focusOnOpen.current = event.detail === 0;
            setChatOpen(true);
          }}>
            <span className="pip-call-label">{messages.length ? "Continue with Pip" : "Ask Pip"}</span>
            <PipPerch key={pathname} reading={reading} arrive={closedOn !== pathname} />
          </button>
        </div>}
      </aside>
    );
  }
  return (
    <aside className="ghost-visit" aria-label="Pip guided visit" data-no-swipe>
      <PipPerch key={stop.href} />
      <div className="pip-tour-copy">
        <p>Pip {visit.stops.length > 1 && <span> · {visit.index + 1} of {visit.stops.length}</span>}</p>
        <strong>{stop.label}</strong>
        <button onClick={() => visit.index < visit.stops.length - 1 ? nextStop() : endVisit(true)}>
          {visit.index < visit.stops.length - 1 ? "Next stop" : messages.length ? "Back to chat" : "Back to Pip"} <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
      <button className="visit-close" aria-label="End guided visit" onClick={() => endVisit()}><X size={16} aria-hidden="true" /></button>
    </aside>
  );
}
