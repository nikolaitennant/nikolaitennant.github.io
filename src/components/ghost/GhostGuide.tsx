"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useGhostAI } from "@/hooks/useGhostAI";
import { pipView } from "@/data/pipViews";
import { visiblePipView } from "@/lib/visiblePipView";
import { useGhostConversation } from "./GhostConversation";
import GhostFlight from "./GhostFlight";
import GhostSources from "./GhostSources";

const prompts = [
  { label: "How does AlphaX work?", question: "What does AlphaX do, and which parts did Nikolai build?" },
  { label: "What did TimeFlies find?", question: "What did TimeFlies find, and what was Nikolai’s contribution?" },
];
const tour = [
  { href: "/research/", label: "TimeFlies in Scientific Reports" },
  { href: "/experience/#naturealpha", label: "Engineering at NatureAlpha" },
  { href: "/research/#senid", label: "SenID and cellular ageing" },
];

export default function GhostGuide({ dock = false, mine }: { dock?: boolean; mine?: string }) {
  const heading = useId();
  const scene = useId();
  const { messages, setMessages, thinking, setThinking, pending, startVisit } = useGhostConversation();
  const { requestReply } = useGhostAI();
  const [draft, setDraft] = useState("");
  const [minimised, setMinimised] = useState(false);
  const [preview, setPreview] = useState("");
  const [activity, setActivity] = useState("");
  const [section, setSection] = useState<string>();
  const mounted = useRef(false);
  const [reaction, setReaction] = useState<"idle" | "hello" | "reply" | "startled">("idle");
  const log = useRef<HTMLDivElement>(null);
  const followLog = useRef(true);
  const hasThread = messages.length > 0;
  const open = hasThread && !minimised;
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  useEffect(() => {
    if (!dock) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setSection(visiblePipView()));
    };
    const main = document.querySelector("main");
    const observer = new MutationObserver(update);
    if (main) observer.observe(main, { attributes: true, attributeFilter: ["data-pip-view", "data-pip-selected"], subtree: true });
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [dock]);
  const viewId = mine ?? section;
  const subject = pipView(viewId);
  const contextPrompt = subject?.question;
  const suggestions = contextPrompt ? [{ label: contextPrompt, question: contextPrompt }]
    : dock && subject ? [{ label: "Explain this section", question: "What am I looking at in this section?" }] : prompts;
  const lastQuestion = messages.slice().reverse().find(message => message.role === "user");
  const suggestAgain = (dock || mine) && subject && viewId !== lastQuestion?.viewId;

  useEffect(() => {
    if (reaction === "idle") return;
    const timeout = window.setTimeout(() => setReaction("idle"), 900);
    return () => window.clearTimeout(timeout);
  }, [reaction]);

  useEffect(() => {
    if (log.current && followLog.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, thinking, open]);

  async function send(question: string, shortcut = false) {
    const text = question.trim();
    if (!text || pending.current) return;
    const scope = mine ?? visiblePipView();

    followLog.current = true;
    setDraft("");
    setMinimised(false);
    setMessages(previous => [...previous, { role: "user", text, viewId: scope }]);
    setReaction("idle");

    if (/^(?:please )?(?:show me around|give me a tour|tour the portfolio)[.!?]?$/i.test(text)) {
      setMessages(previous => [...previous, { role: "ai", text: "Let’s start with the paper, visit NatureAlpha and finish with SenID." }]);
      startVisit(tour);
      return;
    }
    if (/^boo[!.]?$/i.test(text)) {
      setMessages(previous => [...previous, { role: "ai", text: "You ruffled my feathers." }]);
      setReaction("startled");
      return;
    }

    pending.current = true;
    setThinking(true);
    try {
      const visit = /^(?:please\s+)?(?:(?:can|could|would) you\s+)?(?:take me to\b|open\b|go to\b|show me (?:the |his |your )?(?:paper|research page|education page|projects page|career (?:map|path))\b)/i.test(text);
      const reply = await requestReply(text, messages, { selectSources: !shortcut, visit, viewId: scope, onActivity: setActivity });
      setMessages(previous => [...previous, { role: "ai", ...reply }]);
      setReaction("reply");
      if (visit && mounted.current && reply.references.length) startVisit(reply.references);
    } finally {
      pending.current = false;
      setThinking(false);
      setActivity("");
    }
  }

  return (
    <section id={mine || dock ? undefined : "pip"} className="ghost-guide" data-embedded={mine ? true : undefined} data-no-swipe aria-labelledby={heading}>
      {!mine && !dock && <span id="ghost-guide" aria-hidden="true" className="block h-0" />}
      <div id={scene} className="ghost-guide-stage" data-thread={open} data-mood={thinking ? "thinking" : reaction === "idle" && draft.trim() ? "listening" : reaction} hidden={Boolean(mine && !open)}>
        {!mine && <GhostFlight compact={open} onGreet={() => { if (!thinking) setReaction("hello"); }} />}
        {open ? (
          <div
            ref={log}
            className="ghost-guide-log"
            role="log"
            aria-label="Pip conversation"
            tabIndex={0}
            onScroll={event => {
              const el = event.currentTarget;
              followLog.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
            }}
          >
            {messages.map(({ role, text, references, fallback }, index) => (
              <div className="ghost-guide-message" data-role={role} key={index}>
                <span className="sr-only">{role === "ai" ? "Pip" : "You"}</span>
                <p>{text}</p>
                <GhostSources references={references} fallback={fallback} />
              </div>
            ))}
            {thinking && <p className="ghost-guide-wait">{activity || "Pip is thinking…"}</p>}
          </div>
        ) : !mine && (
          <p className="ghost-flight-hint" aria-hidden="true">
            {reaction === "hello" ? "Hi there." : preview || <span className="tap-hint">Tap Pip to say hello</span>}
          </p>
        )}
      </div>

      <div className="ghost-guide-controls">
        <div className="ghost-guide-heading">
          <h2 id={heading}>Ask Pip</h2>
          {!hasThread && !mine && !dock && <button type="button" onClick={() => void send("Show me around", true)}>Show me around <ArrowRight size={13} aria-hidden="true" /></button>}
          {hasThread && (
            <button type="button" aria-expanded={open} aria-controls={scene} onClick={() => setMinimised(!minimised)}>
              {open ? <>Hide chat <ChevronUp /></> : <>Show chat <ChevronDown /></>}
            </button>
          )}
        </div>
        {subject && <p className="pip-subject">{subject.label}</p>}
        <form className="ghost-guide-form" onSubmit={event => { event.preventDefault(); void send(draft); }}>
          <input
            aria-label="Ask Pip about Nikolai’s work"
            placeholder="What would you like to know?"
            enterKeyHint="send"
            autoComplete="off"
            maxLength={500}
            value={draft}
            onChange={event => setDraft(event.target.value)}
          />
          {draft && <kbd aria-hidden="true" className="ghost-enter-hint">Enter ↵</kbd>}
        </form>
        {(!hasThread || suggestAgain) && !thinking && <div className="ghost-guide-prompts" aria-label="Suggested questions">
          {suggestions.map(({ label, question }) => (
            <button
              type="button" key={label}
              aria-label={label} title={question}
              onPointerEnter={event => { if (event.pointerType !== "touch") setPreview(question); }}
              onPointerLeave={() => setPreview("")} onFocus={() => setPreview(question)} onBlur={() => setPreview("")}
              onClick={() => { setPreview(""); void send(question, true); }}
            >
              {label}
            </button>
          ))}
        </div>}
      </div>
    </section>
  );
}
