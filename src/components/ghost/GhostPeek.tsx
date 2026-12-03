"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useGhostAI } from "@/hooks/useGhostAI";
import { useGhostConversation } from "./GhostConversation";
import GhostSources from "./GhostSources";

export default function GhostPeek() {
  const pathname = usePathname();
  const { messages, setMessages, pending, thinking, setThinking } = useGhostConversation();
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [hasReply, setHasReply] = useState(false);
  const chipsVisible = !messages.some(message => message.role === "user");
  const [chatOpen, setChatOpen] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const { requestReply } = useGhostAI();

  useEffect(() => {
    const log = logRef.current;
    if (log && chatOpen) log.scrollTop = log.scrollHeight;
  }, [messages, thinking, chatOpen]);

  useEffect(() => {
    if (!hasReply) return;
    const timer = window.setTimeout(() => setHasReply(false), 800);
    return () => window.clearTimeout(timer);
  }, [hasReply]);

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || pending.current) return;
    pending.current = true;
    setHasReply(false);
    setDraft("");
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setThinking(true);
    try {
      const reply = await requestReply(trimmed, messages);
      setMessages((prev) => [...prev, { role: "ai", ...reply }]);
      setHasReply(true);
    } catch {
      setMessages((prev) => [...prev, { role: "ai", text: "Sorry, couldn\u2019t process that." }]);
    } finally {
      pending.current = false;
      setThinking(false);
    }
  }

  useEffect(() => {
    const peekW = document.getElementById("peekW");
    const pkMsg = document.getElementById("pkMsg");
    const floater = document.getElementById("gw-float");
    const panel = document.getElementById("cb-peek");
    const peekGhost = peekW?.querySelector<HTMLButtonElement>("button.ghost");
    const closeButton = panel?.querySelector<HTMLButtonElement>(".chat-x");
    if (!peekW || !pkMsg || !floater || !panel || !peekGhost || !closeButton) return;

    setChatOpen(false);
    peekW.classList.remove("vis");
    peekGhost.tabIndex = -1;
    panel.classList.remove("open");
    floater.classList.add("hidden");
    const about = document.getElementById("ghost-prototype");
    const listeners = new AbortController();
    const { signal } = listeners;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const peekIndices = new Map<string, number>();
    let timer: number | undefined;
    let currentSection: HTMLElement | null = null;
    let active = false;
    let flight: Animation | undefined;

    function hidePeek() {
      window.clearTimeout(timer);
      peekW!.classList.remove("vis");
      peekGhost!.tabIndex = -1;
    }

    function schedulePeek(section: HTMLElement, delay = 850) {
      hidePeek();
      const messages = JSON.parse(section.dataset.peeks ?? "[]") as { msg: string; s: string; y: string }[];
      if (!messages.length || active) return;

      timer = window.setTimeout(() => {
        if (section !== currentSection || active) return;
        const index = peekIndices.get(section.id) ?? 0;
        const peek = messages[index % messages.length];
        peekIndices.set(section.id, index + 1);

        pkMsg!.textContent = peek.msg;
        peekW!.className = `peek-wrap from-${peek.s}`;
        peekW!.style.top = peek.y || "45%";
        peekW!.style.bottom = "auto";
        timer = window.setTimeout(() => {
          peekW!.classList.add("vis");
          peekGhost!.tabIndex = 0;
          timer = window.setTimeout(() => schedulePeek(section, 3500), 7500);
        }, 40);
      }, delay);
    }

    const observer = new IntersectionObserver(entries => {
      const entering = entries.find(entry => entry.isIntersecting);
      if (entering) {
        currentSection = entering.target as HTMLElement;
        schedulePeek(currentSection);
      } else if (entries.some(entry => entry.target === currentSection && !entry.isIntersecting)) {
        currentSection = null;
        hidePeek();
      }
    }, { rootMargin: `-${Math.round(window.innerHeight * 0.32)}px 0px -${Math.round(window.innerHeight * 0.45)}px 0px` });
    document.querySelectorAll<HTMLElement>("section[id]:not(#hero)").forEach(section => observer.observe(section));

    function positionChat() {
      const compact = window.innerWidth <= 767;
      const panelWidth = Math.min(360, window.innerWidth - 24);
      const left = compact ? (window.innerWidth - panelWidth) / 2 : Math.max(16, (window.innerWidth - panelWidth - 122) / 2);
      const top = Math.max(76, Math.min(window.innerHeight * 0.34, window.innerHeight - 275));
      const ghostLeft = compact ? (window.innerWidth - 130) / 2 : left + panelWidth + 8;
      const ghostTop = compact ? Math.max(16, top - 112) : top - 10;

      panel!.style.left = `${left}px`;
      panel!.style.top = `${top}px`;
      floater!.style.left = `${ghostLeft}px`;
      floater!.style.top = `${ghostTop}px`;
      return { ghostLeft, ghostTop };
    }

    function closeChat() {
      if (!active) return;
      flight?.cancel();
      panel!.classList.remove("open");
      floater!.classList.add("hidden");
      setChatOpen(false);
      active = false;
      const mainGhost = document.getElementById("gw-main");
      if (mainGhost) mainGhost.style.opacity = "1";
      if (currentSection?.dataset.peeks) {
        peekW!.classList.add("vis");
        peekGhost!.tabIndex = 0;
        peekGhost!.focus({ preventScroll: true });
        const section = currentSection;
        timer = window.setTimeout(() => schedulePeek(section), 5000);
      }
    }

    peekGhost.addEventListener("click", () => {
      if (active) return;
      const from = peekGhost.getBoundingClientRect();
      hidePeek();
      active = true;
      const mainGhost = document.getElementById("gw-main");
      if (mainGhost) mainGhost.style.opacity = "0.15";

      const { ghostLeft, ghostTop } = positionChat();
      floater.classList.remove("hidden");
      setMessages(previous => previous.length > 1 ? previous : [{
        role: "ai",
        text: pkMsg.textContent ? `${pkMsg.textContent} Want to know more?` : "Ask me about Nikolai’s work.",
      }]);

      function openChat() {
        if (!active) return;
        panel!.classList.add("open");
        setChatOpen(true);
        closeButton!.focus({ preventScroll: true });
      }
      if (reducedMotion.matches || !floater.animate) {
        openChat();
        return;
      }
      flight = floater.animate([
        { transform: `translate(${from.left - ghostLeft}px, ${from.top - ghostTop}px) scale(0.55)` },
        { transform: "translateY(-4px) scale(1.025)", offset: 0.84 },
        { transform: "translateY(0) scale(1)" },
      ], { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      flight.onfinish = openChat;
    }, { signal });

    closeButton.addEventListener("click", closeChat, { signal });
    window.addEventListener("keydown", event => {
      if (event.key === "Escape") closeChat();
    }, { signal });
    window.addEventListener("resize", () => { if (active) positionChat(); }, { signal });
    const aboutObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !active) hidePeek();
    }, { threshold: 0.3 });
    if (about) aboutObserver.observe(about);

    return () => {
      listeners.abort();
      observer.disconnect();
      aboutObserver.disconnect();
      window.clearTimeout(timer);
      flight?.cancel();
      const mainGhost = document.getElementById("gw-main");
      if (mainGhost) mainGhost.style.opacity = "1";
    };

  }, [pathname, setMessages]);

  return (
    <>
    {/* Floating ghost that appears when peek is clicked */}
    <div className="gw hidden" id="gw-float" aria-hidden="true">
      <div className="ghost" data-reply={hasReply}>
        <div className="g-glow" />
        <div className="g-shape" dangerouslySetInnerHTML={{ __html: `
          <svg viewBox="0 0 90 105" fill="none">
            <defs>
              <radialGradient id="gGrad3" cx="45" cy="30" r="50" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="rgba(220, 240, 255, 0.6)"/>
                <stop offset="25%" stop-color="rgba(195, 225, 255, 0.4)"/>
                <stop offset="50%" stop-color="rgba(170, 205, 250, 0.25)"/>
                <stop offset="75%" stop-color="rgba(145, 185, 245, 0.12)"/>
                <stop offset="100%" stop-color="rgba(120, 170, 240, 0.05)"/>
              </radialGradient>
              <radialGradient id="gInner3" cx="45" cy="35" r="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="rgba(210, 235, 255, 0.35)"/>
                <stop offset="100%" stop-color="rgba(160, 200, 255, 0)"/>
              </radialGradient>
              <filter id="gBlur3"><feGaussianBlur in="SourceGraphic" stdDeviation="0.4"/></filter>
            </defs>
            <path d="M 45 6 C 65 6, 78 20, 78 40 L 78 65 C 78 68, 76 72, 74 75 L 70 85 C 68 88, 66 86, 64 82 L 60 72 C 58 69, 56 71, 54 75 L 50 85 C 48 88, 46 86, 44 82 L 40 72 C 38 69, 36 71, 34 75 L 30 85 C 28 88, 26 86, 24 82 L 20 72 C 18 68, 14 68, 12 65 L 12 40 C 12 20, 25 6, 45 6 Z" fill="url(#gGrad3)" stroke="rgba(190,225,255,0.25)" stroke-width="0.8" filter="url(#gBlur3)"/>
            <circle class="ghost-inner-pulse" cx="45" cy="35" r="22" fill="url(#gInner3)"/>
          </svg>
        ` }} />
        <div className="g-eyes">
          <div className="eye"><div className="lid" /><div className="pupil" /></div>
          <div className="eye"><div className="lid" /><div className="pupil" /></div>
        </div>
        <div className="mw"><div className={thinking ? "m-talk" : "m-happy"} /></div>
        <div className="sparkles">
          <div className="spark s1" />
          <div className="spark s2" />
          <div className="spark s3" />
        </div>
      </div>
    </div>

    {/* Peek chat */}
    <div className="chatbox" id="cb-peek" role="region" aria-label="Chat with Pip" aria-hidden={!chatOpen}>
      <button className="chat-x" type="button" aria-label="Close chat">&#x2715;</button>
      <div className="chat-msgs" ref={logRef} role="log" tabIndex={0} aria-label="Chat messages">
        {messages.map((msg, i) => (
          <p key={i} className={`cm ${msg.role === "ai" ? "cm-ai" : "cm-u"}`}>
            {msg.text}
            <GhostSources references={msg.references} fallback={msg.fallback} />
          </p>
        ))}
        {thinking && <div className="thinking" role="status" aria-label="Pip is thinking"><span /><span /><span /></div>}
      </div>
      {chipsVisible && (
        <div className="chat-chips">
          {["AlphaX", "dunnhumby", "RAG Scholar", "Research"].map((c) => (
            <button key={c} className="chip" onClick={() => { input.current?.focus(); void handleSend(c); }}>{c}</button>
          ))}
        </div>
      )}
      <form className="chat-input ghost-composer" onSubmit={event => { event.preventDefault(); void handleSend(draft); }}>
        <input ref={input} aria-label="Ask about Nikolai" type="text" enterKeyHint="send" placeholder="Ask about Nikolai…" id="ci-peek" autoComplete="off" maxLength={500} value={draft} onChange={event => setDraft(event.target.value)} />
      </form>
    </div>

    {/* Peek ghost at edge */}
    <div className="peek-wrap" id="peekW">
      <div className="peek-msg" id="pkMsg" />
      <button type="button" className="ghost" aria-label="Chat with Pip about this section" tabIndex={-1}>
        <span className="g-glow" />
        <span className="g-shape" dangerouslySetInnerHTML={{ __html: `
          <svg viewBox="0 0 90 105" fill="none">
            <defs>
              <radialGradient id="gGrad2" cx="45" cy="30" r="50" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="rgba(210, 235, 255, 0.45)"/>
                <stop offset="30%" stop-color="rgba(180, 215, 255, 0.3)"/>
                <stop offset="60%" stop-color="rgba(150, 190, 250, 0.15)"/>
                <stop offset="100%" stop-color="rgba(120, 170, 240, 0.05)"/>
              </radialGradient>
              <radialGradient id="gInner2" cx="45" cy="35" r="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="rgba(200, 230, 255, 0.25)"/>
                <stop offset="100%" stop-color="rgba(160, 200, 255, 0)"/>
              </radialGradient>
              <filter id="gBlur2"><feGaussianBlur in="SourceGraphic" stdDeviation="0.5"/></filter>
            </defs>
            <path d="M 45 6 C 65 6, 78 20, 78 40 L 78 65 C 78 68, 76 72, 74 75 L 70 85 C 68 88, 66 86, 64 82 L 60 72 C 58 69, 56 71, 54 75 L 50 85 C 48 88, 46 86, 44 82 L 40 72 C 38 69, 36 71, 34 75 L 30 85 C 28 88, 26 86, 24 82 L 20 72 C 18 68, 14 68, 12 65 L 12 40 C 12 20, 25 6, 45 6 Z" fill="url(#gGrad2)" stroke="rgba(180,220,255,0.18)" stroke-width="0.8" filter="url(#gBlur2)"/>
            <circle class="ghost-inner-pulse" cx="45" cy="35" r="22" fill="url(#gInner2)"/>
          </svg>
        ` }} />
        <span className="g-eyes">
          <span className="eye"><span className="lid" /><span className="pupil" /></span>
          <span className="eye"><span className="lid" /><span className="pupil" /></span>
        </span>
        <span className="mw"><span className="m-idle" /></span>
      </button>
    </div>
    </>
  );
}
