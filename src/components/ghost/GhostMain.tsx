"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useGhostAI } from "@/hooks/useGhostAI";
import { useGhostConversation } from "./GhostConversation";
import GhostSources from "./GhostSources";

// ===== SESSION MEMORY =====
function getVisitCount(): number {
  try { return parseInt(localStorage.getItem("ghost_visits") || "0", 10); } catch { return 0; }
}
function incrementVisits(): number {
  const count = getVisitCount() + 1;
  try { localStorage.setItem("ghost_visits", String(count)); } catch {}
  return count;
}
function getLastVisitName(): string | null {
  try { return localStorage.getItem("ghost_visitor_name"); } catch { return null; }
}
function saveVisitorName(name: string) {
  try { localStorage.setItem("ghost_visitor_name", name); } catch {}
}
function getTimeGreeting(): string {
  const h = new Date().getHours();
  if (h < 6) return "burning the midnight oil?";
  if (h < 12) return "good morning!";
  if (h < 17) return "good afternoon!";
  if (h < 21) return "good evening!";
  return "it's getting late — thanks for visiting!";
}

export default function GhostMain({ openRequest }: { openRequest: number }) {
  const openChat = useRef<() => void>(() => {});
  const closeChat = useRef<() => void>(() => {});
  const { messages, setMessages, pending, thinking, setThinking } = useGhostConversation();
  const reactionTimer = useRef<ReturnType<typeof setTimeout>>();
  const [chatOpen, setChatOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { requestReply } = useGhostAI();
  const [hasReply, setHasReply] = useState(false);

  useEffect(() => () => clearTimeout(reactionTimer.current), []);

  useEffect(() => {
    if (!chatOpen) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    (touch ? closeButtonRef.current : composerRef.current)?.focus({ preventScroll: true });
  }, [chatOpen]);

  // Scroll chat to bottom (within container only, not the page)
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking, chatOpen]);

  // ===== EASTER EGGS =====
  function checkEasterEgg(text: string): string | null {
    const lower = text.toLowerCase();
    const gh = document.getElementById("gh-main");

    if (lower === "dance" || lower === "spin") {
      if (gh) gh.classList.add("ghost-spin");
      setTimeout(() => gh?.classList.remove("ghost-spin"), 2000);
      return "wheeeee!";
    }
    if (lower === "boo") {
      const glow = document.getElementById("glow-main");
      if (glow) glow.classList.add("ghost-scared");
      setTimeout(() => glow?.classList.remove("ghost-scared"), 2500);
      return "YOU scared ME!";
    }
    const introduction = new RegExp(String.raw`^(?:my name is|call me)\s+([\p{L}][\p{L}’'-]{0,30})[.!]?$`, "iu");
    const nameMatch = text.match(introduction);
    if (nameMatch) {
      saveVisitorName(nameMatch[1]);
      return `nice to meet you, ${nameMatch[1]}!`;
    }
    return null;
  }

  async function handleSend(question = inputValue) {
    const text = question.trim();
    if (!text || pending.current) return;
    setInputValue("");

    setMessages(prev => [...prev, { role: "user", text }]);

    // Check easter eggs
    const egg = checkEasterEgg(text);
    if (egg) {
      setMessages(prev => [...prev, { role: "ai", text: egg }]);
      return;
    }

    pending.current = true;
    clearTimeout(reactionTimer.current);
    setHasReply(false);
    setThinking(true);
    const mw = document.getElementById("mw-main");
    const glow = document.getElementById("glow-main");
    if (mw) mw.innerHTML = '<span class="m-talk"></span>';
    if (glow) glow.classList.add("ghost-thinking");

    try {
      const reply = await requestReply(text, messages);
      setMessages(prev => [...prev, { role: "ai", ...reply }]);
      setHasReply(true);
      if (mw) mw.innerHTML = '<span class="m-happy"></span>';
      if (glow) glow.classList.add("ghost-happy");
      reactionTimer.current = setTimeout(() => {
        setHasReply(false);
        if (mw) mw.innerHTML = '<span class="m-idle"></span>';
        glow?.classList.remove("ghost-happy");
      }, 1050);
    } catch {
      setMessages(prev => [...prev, { role: "ai", text: "sorry, brain fog..." }]);
      if (mw) mw.innerHTML = '<span class="m-idle"></span>';
      if (glow) glow.classList.remove("ghost-thinking");
    } finally {
      glow?.classList.remove("ghost-thinking");
      pending.current = false;
      setThinking(false);
    }
  }

  useEffect(() => {
    const gw = document.getElementById("gw-main")!;
    const gh = document.getElementById("gh-main")!;
    const mw = document.getElementById("mw-main")!;
    const pL = document.getElementById("pL-main")!;
    const pR = document.getElementById("pR-main")!;
    const thought = document.getElementById("thought-main")!;
    const glow = document.getElementById("glow-main");

    if (!gw || !gh || !mw || !pL || !pR || !thought) return;

    const visitCount = incrementVisits();
    const visitorName = getLastVisitName();
    const isReturning = visitCount > 1;
    const timeGreeting = getTimeGreeting();

    let conversing = false;
    let mx = 0, my = 0;
    let cursorNear = false;
    let cursorGreeted = false;
    let lastScrollY = window.scrollY;
    let scrollSpeed = 0;
    let scrollDizzy = false;
    const section = gw.parentElement!;
    let gx = section.offsetWidth * 0.65, gy = section.offsetHeight * 0.4;
    let vx = 0, vy = 0, time = 0;
    let thoughtTimer: ReturnType<typeof setTimeout> | null = null;
    let motionFrame = 0;
    let visible = false;
    let visibleSince = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timers = new Set<ReturnType<typeof setTimeout>>();
    function later(callback: () => void, delay: number) {
      const timer = setTimeout(() => {
        timers.delete(timer);
        callback();
      }, delay);
      timers.add(timer);
      return timer;
    }

    const thoughts = [
      timeGreeting,
      isReturning ? (visitorName ? `${visitorName}! you're back!` : "welcome back!") : "ooh someone's visiting!",
      "click me, I don't bite",
      "that Nature paper was wild",
      "wonder what they'll ask me",
      "should I say hi?",
      "ask me how AlphaX finds assets",
      "RAG Scholar AI is neat",
      "£829K in value... not bad",
      "ask me about TimeFlies",
      "I know things, ask me!",
      "psst... click me",
    ];

    const listeners = new AbortController();
    const { signal } = listeners;
    document.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; }, { signal, passive: true });
    window.addEventListener("scroll", () => {
      scrollSpeed = visible ? Math.abs(window.scrollY - lastScrollY) : 0;
      lastScrollY = window.scrollY;
    }, { signal, passive: true });

    function noise(t: number, seed: number): number {
      return Math.sin(t * 0.7 + seed) * 0.5 + Math.sin(t * 1.3 + seed * 2.1) * 0.3 + Math.sin(t * 2.1 + seed * 0.7) * 0.2;
    }

    function setMouth(t: string) {
      if (pending.current && t !== "talk") return;
      const c: Record<string, string> = { idle: "m-idle", happy: "m-happy", talk: "m-talk", ooh: "m-ooh" };
      mw.innerHTML = `<span class="${c[t] || c.idle}"></span>`;
    }

    // ===== MOVEMENT =====
    function moveLoop() {
      if (!visible || reducedMotion.matches) {
        motionFrame = 0;
        return;
      }
      time += 0.006;
      const sp = conversing ? 0.15 : 1.0;
      const sw = section.offsetWidth;
      const sh = section.offsetHeight;

      const wx = noise(time, 1.0) * sw * 0.2 * sp;
      const wy = noise(time * 0.7, 5.0) * sh * 0.3 * sp;
      const bx = sw * 0.65 + wx;
      const by = sh * 0.45 + wy;

      const sRect = section.getBoundingClientRect();
      const relMx = mx - sRect.left;
      const relMy = my - sRect.top;

      const dx = relMx - gx, dy = relMy - gy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const att = conversing ? 0 : Math.min(0.0003, 12 / (dist + 200));

      vx += (bx - gx) * 0.003 * sp + dx * att;
      vy += (by - gy) * 0.003 * sp + dy * att;
      vx *= 0.97;
      vy *= 0.97;

      if (!conversing && Math.random() < 0.002) {
        vx += (Math.random() - 0.5) * 2.5;
        vy += (Math.random() - 0.5) * 2;
      }

      if (!conversing) {
        gx += vx;
        gy += vy;
      } else {
        vx = 0;
        vy = 0;
      }

      const leftBound = sw * 0.35;
      if (gx < leftBound) { gx = leftBound; vx = Math.abs(vx) * 0.4; }
      if (gx > sw - 160) { gx = sw - 160; vx = -Math.abs(vx) * 0.4; }
      if (gy < 30) { gy = 30; vy = Math.abs(vy) * 0.4; }
      if (gy > sh - 180) { gy = sh - 180; vy = -Math.abs(vy) * 0.4; }

      gw.style.left = gx + "px";
      gw.style.top = gy + "px";

      const tilt = Math.max(-10, Math.min(10, vx * 2.5));
      const lean = cursorNear ? Math.max(-5, Math.min(5, dx * 0.02)) : 0;
      gh.style.transform = `rotate(${tilt + lean}deg)`;

      const speed = Math.sqrt(vx * vx + vy * vy);
      if (speed > 1.5 && !conversing) gh.classList.add("squint");
      else gh.classList.remove("squint");

      // Scroll reaction
      if (scrollSpeed > 50 && !scrollDizzy && !conversing && performance.now() - visibleSince > 750) {
        scrollDizzy = true;
        stopThoughts();
        setMouth("ooh");
        gh.classList.add("ghost-dizzy");
        thought.classList.remove("long");
        thought.textContent = scrollSpeed > 100 ? "whoa slow down!" : "wheee!";
        thought.classList.add("show");
        later(() => {
          thought.classList.remove("show");
          gh.classList.remove("ghost-dizzy");
          setMouth("idle");
          scrollDizzy = false;
          if (!conversing) startThoughts();
        }, 2000);
      }
      scrollSpeed *= 0.9;

      // Cursor proximity
      const ghostScreenX = sRect.left + gx + 65;
      const ghostScreenY = sRect.top + gy + 75;
      const cursorDist = Math.sqrt(Math.pow(mx - ghostScreenX, 2) + Math.pow(my - ghostScreenY, 2));

      if (cursorDist < 150 && !cursorNear && !conversing) {
        cursorNear = true;
        if (!cursorGreeted) {
          cursorGreeted = true;
          stopThoughts();
          setMouth("happy");
          if (glow) glow.classList.add("ghost-happy");
          thought.classList.remove("long");
          thought.textContent = isReturning ? (visitorName ? `hey ${visitorName}!` : "oh, you're back!") : "oh, hey there!";
          thought.classList.add("show");
          later(() => {
            thought.classList.remove("show");
            if (glow) glow.classList.remove("ghost-happy");
            setMouth("idle");
            if (conversing || !visible) return;
            thought.textContent = "click me to chat!";
            thought.classList.add("show");
            later(() => { thought.classList.remove("show"); if (!conversing) startThoughts(); }, 2500);
          }, 2000);
        }
      } else if (cursorDist > 250) {
        cursorNear = false;
      }

      moveEyes();
      motionFrame = requestAnimationFrame(moveLoop);
    }

    // ===== EYES =====
    function moveEyes() {
      const rect = gw.getBoundingClientRect();
      const cx = rect.left + 65, cy = rect.top + 45;
      const dx = mx - cx, dy = my - cy;
      const d = Math.sqrt(dx * dx + dy * dy);
      let sx = (dx / Math.max(d, 60)) * 2.8;
      let sy = (dy / Math.max(d, 60)) * 2.8;
      if (d > 300) {
        sx += noise(time * 2.5, 10) * 2;
        sy += noise(time * 2.5, 20) * 1.5;
      }
      pL.style.transform = `translate(${sx}px, ${sy}px)`;
      pR.style.transform = `translate(${sx}px, ${sy}px)`;
    }

    // ===== BLINK =====
    function blink() {
      if (!visible || reducedMotion.matches) { later(blink, 2800); return; }
      gh.classList.add("blink");
      later(() => {
        gh.classList.remove("blink");
        if (Math.random() < 0.25) {
          later(() => { gh.classList.add("blink"); later(() => gh.classList.remove("blink"), 90); }, 180);
        }
      }, 110);
      later(blink, 2000 + Math.random() * 4500);
    }
    if (!reducedMotion.matches) later(blink, 1200);

    // ===== THOUGHTS =====
    let thoughtIdx = 0;

    function startThoughts() {
      stopThoughts();
      function show() {
        if (conversing || scrollDizzy || !visible) return;
        thought.classList.remove("long");
        thought.textContent = thoughts[thoughtIdx++ % thoughts.length];
        thought.classList.add("show");
        setMouth("ooh");
        thoughtTimer = later(() => {
          thought.classList.remove("show");
          setMouth("idle");
          thoughtTimer = later(show, 3000 + Math.random() * 4000);
        }, 3500);
      }
      thoughtTimer = later(show, 2000 + Math.random() * 2000);
    }

    function stopThoughts() {
      if (thoughtTimer) { clearTimeout(thoughtTimer); timers.delete(thoughtTimer); }
      thought.classList.remove("show");
    }

    // ===== INTRO =====
    function showIntro() {
      stopThoughts();
      setMouth("happy");
      if (glow) glow.classList.add("ghost-happy");
      later(() => {
        if (conversing || !visible) return;
        thought.classList.remove("long");
        thought.textContent = isReturning && visitorName
          ? `hey ${visitorName}, welcome back!`
          : isReturning ? "welcome back!" : "Hi! I\u2019m Nikolai\u2019s AI";
        thought.classList.add("show");
        later(() => {
          thought.classList.remove("show");
          if (glow) glow.classList.remove("ghost-happy");
          later(() => {
            if (conversing || !visible) return;
            thought.textContent = "click me to chat!";
            thought.classList.add("show");
            setMouth("idle");
            later(() => { thought.classList.remove("show"); startThoughts(); }, 3000);
          }, 600);
        }, 2500);
      }, 1500);
    }

    closeChat.current = () => {
      conversing = false;
      setChatOpen(false);
      setMouth("idle");
      if (visible) startThoughts();
      gh.focus({ preventScroll: true });
    };

    openChat.current = () => {
      if (conversing) {
        composerRef.current?.focus({ preventScroll: true });
        return;
      }

      conversing = true;
      if (section.offsetWidth >= 768 && gx < 350) gx = 350;
      stopThoughts();
      if (pending.current) mw.innerHTML = '<span class="m-talk"></span>';
      else setMouth("happy");
      setChatOpen(true);
      setMessages(previous => previous.length ? previous : [{
        role: "ai",
        text: visitorName ? `Hey ${visitorName}! What would you like to know?` : "Hey! Ask me about Nikolai’s work, projects, or research.",
      }]);
    };

    gh.addEventListener("click", () => {
      if (conversing) closeChat.current();
      else openChat.current();
    }, { signal });

    let introduced = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        stopThoughts();
        cancelAnimationFrame(motionFrame);
        motionFrame = 0;
        return;
      }
      visibleSince = performance.now();
      if (!motionFrame && !reducedMotion.matches) motionFrame = requestAnimationFrame(moveLoop);
      if (!introduced && !conversing) {
        introduced = true;
        showIntro();
      } else if (!conversing) {
        startThoughts();
      }
    });
    observer.observe(section);

    return () => {
      observer.disconnect();
      listeners.abort();
      cancelAnimationFrame(motionFrame);
      timers.forEach(clearTimeout);
    };

  }, []);

  useEffect(() => {
    if (openRequest) openChat.current();
  }, [openRequest]);

  return (
    <>
      <div className="gw-main" id="gw-main" data-chat-open={chatOpen}>
        <button
          type="button"
          className="ghost"
          id="gh-main"
          aria-label="Chat with Pip"
          aria-expanded={chatOpen}
          aria-controls={chatOpen ? "ghost-main-chat" : undefined}
          data-reply={hasReply}
        >
          <span className="g-glow" id="glow-main" />
          <span className="g-shape" dangerouslySetInnerHTML={{ __html: `
            <svg viewBox="0 0 90 105" fill="none">
              <defs>
                <radialGradient id="gGrad" cx="45" cy="30" r="50" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="rgba(220, 240, 255, 0.6)"/>
                  <stop offset="25%" stop-color="rgba(195, 225, 255, 0.4)"/>
                  <stop offset="50%" stop-color="rgba(170, 205, 250, 0.25)"/>
                  <stop offset="75%" stop-color="rgba(145, 185, 245, 0.12)"/>
                  <stop offset="100%" stop-color="rgba(120, 170, 240, 0.05)"/>
                </radialGradient>
                <radialGradient id="gInner" cx="45" cy="35" r="25" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="rgba(210, 235, 255, 0.35)"/>
                  <stop offset="100%" stop-color="rgba(160, 200, 255, 0)"/>
                </radialGradient>
                <filter id="gBlur"><feGaussianBlur in="SourceGraphic" stdDeviation="0.4"/></filter>
              </defs>
              <path d="M 45 6 C 65 6, 78 20, 78 40 L 78 65 C 78 68, 76 72, 74 75 L 70 85 C 68 88, 66 86, 64 82 L 60 72 C 58 69, 56 71, 54 75 L 50 85 C 48 88, 46 86, 44 82 L 40 72 C 38 69, 36 71, 34 75 L 30 85 C 28 88, 26 86, 24 82 L 20 72 C 18 68, 14 68, 12 65 L 12 40 C 12 20, 25 6, 45 6 Z" fill="url(#gGrad)" stroke="rgba(190,225,255,0.25)" stroke-width="0.8" filter="url(#gBlur)"/>
              <circle class="ghost-inner-pulse" cx="45" cy="35" r="22" fill="url(#gInner)"/>
            </svg>
          ` }} />
          <span className="g-eyes">
            <span className="eye"><span className="lid" /><span className="pupil" id="pL-main" /></span>
            <span className="eye"><span className="lid" /><span className="pupil" id="pR-main" /></span>
          </span>
          <span className="mw" id="mw-main"><span className="m-idle" /></span>
          <span className="sparkles">
            <span className="spark s1" />
            <span className="spark s2" />
            <span className="spark s3" />
          </span>
        </button>

        {/* Idle thought bubble (when not chatting) */}
        <div className="thought" id="thought-main" aria-hidden="true" />

        {/* Thought-bubble chat (expands from ghost) */}
        {chatOpen && (
          <div
            className="ghost-bubble-chat"
            id="ghost-main-chat"
            aria-label="Chat with Pip"
            role="region"
            onKeyDown={event => { if (event.key === "Escape") closeChat.current(); }}
          >
            <div className="ghost-bubble-connector" />
            <div className="ghost-bubble-connector-sm" />
            <div className="ghost-bubble-body">
              <button ref={closeButtonRef} className="chat-x" type="button" aria-label="Close chat" onClick={() => closeChat.current()}>
                <X size={15} aria-hidden="true" />
              </button>
              <div className="ghost-bubble-msgs" ref={logRef} role="log" aria-label="Chat messages" tabIndex={0}>
                {messages.map((msg, i) => (
                  <div key={i} className={`ghost-bubble-msg ${msg.role === "ai" ? "ghost-bubble-ai" : "ghost-bubble-user"}`}>
                    {msg.text}
                    <GhostSources references={msg.references} fallback={msg.fallback} />
                  </div>
                ))}
                {thinking && (
                  <div className="ghost-bubble-thinking" role="status" aria-label="Pip is thinking">
                    <span /><span /><span />
                  </div>
                )}
              </div>
              {!thinking && !messages.some(message => message.role === "user") && (
                <div className="chat-chips">
                  {["AlphaX", "dunnhumby", "TimeFlies"].map(topic => (
                    <button key={topic} type="button" className="chip" onClick={event => {
                      (event.detail === 0 ? composerRef.current : closeButtonRef.current)?.focus({ preventScroll: true });
                      void handleSend(`Tell me about ${topic}.`);
                    }}>{topic}</button>
                  ))}
                </div>
              )}
              <form className="ghost-composer" onSubmit={event => { event.preventDefault(); void handleSend(); }}>
                <input
                  ref={composerRef}
                  className="ghost-bubble-input"
                  type="text"
                  enterKeyHint="send"
                  placeholder="Ask about Nikolai…"
                  aria-label="Ask about Nikolai"
                  autoComplete="off"
                  maxLength={500}
                  value={inputValue}
                  onChange={event => setInputValue(event.target.value)}
                />
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
