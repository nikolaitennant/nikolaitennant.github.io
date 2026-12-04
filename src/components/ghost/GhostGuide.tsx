"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useGhostAI } from "@/hooks/useGhostAI";
import { pipView } from "@/data/pipViews";
import { mediaById } from "@/data/pipMedia";
import { visiblePipView } from "@/lib/visiblePipView";
import { useGhostConversation } from "./GhostConversation";
import GhostFlight from "./GhostFlight";
import GhostSources from "./GhostSources";

const prompts = [
  { label: "What does Nikolai build?", question: "What does Nikolai build at AlphaX?" },
  { label: "What did TimeFlies find?", question: "What did TimeFlies find, and what was Nikolai’s contribution?" },
];
export default function GhostGuide({ dock = false, mine }: { dock?: boolean; mine?: string }) {
  const heading = useId();
  const scene = useId();
  const { messages, setMessages, thinking, setThinking, error, setError, pending, startVisit } = useGhostConversation();
  const { requestReply } = useGhostAI();
  const [draft, setDraft] = useState("");
  const [minimised, setMinimised] = useState(false);
  const [showEarlier, setShowEarlier] = useState(false);
  const [preview, setPreview] = useState("");
  const [section, setSection] = useState<string>();
  const mounted = useRef(false);
  const [reaction, setReaction] = useState<"idle" | "hello" | "reply" | "startled">("idle");
  const log = useRef<HTMLDivElement>(null);
  const followLog = useRef(true);
  const hasThread = messages.length > 0;
  const open = hasThread && (dock || !minimised);
  const latestUser = messages.reduce((last, message, index) => message.role === "user" ? index : last, 0);
  const visibleMessages = showEarlier ? messages : messages.slice(latestUser);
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
    : dock ? [] : prompts;
  const lastQuestion = messages.slice().reverse().find(message => message.role === "user");
  const suggestAgain = (dock || mine) && subject && viewId !== lastQuestion?.viewId;

  useEffect(() => {
    if (reaction === "idle") return;
    const timeout = window.setTimeout(() => setReaction("idle"), 900);
    return () => window.clearTimeout(timeout);
  }, [reaction]);

  useEffect(() => {
    const pane = log.current;
    if (!pane || !followLog.current) return;
    const last = pane.lastElementChild;
    if (last) pane.scrollTop += last.getBoundingClientRect().top - pane.getBoundingClientRect().top - 5;
  }, [messages, thinking, open]);

  async function send(question: string, retry = false) {
    const text = question.trim();
    if (!text || pending.current) return;
    const scope = (retry ? lastQuestion?.viewId : undefined) ?? mine ?? visiblePipView();

    followLog.current = true;
    setDraft("");
    setMinimised(false);
    setShowEarlier(false);
    setError("");
    if (!retry) setMessages(previous => [...previous, { role: "user", text, viewId: scope }]);
    setReaction("idle");

    const request = new AbortController();
    pending.current = request;
    setThinking(true);
    try {
      const reply = await requestReply(text, retry ? messages.slice(0, -1) : messages, scope, request.signal);
      if (pending.current !== request) return;
      setMessages(previous => [...previous, { role: "ai", text: reply.text, references: reply.references, sourceIds: reply.sourceIds, mediaId: reply.mediaId }]);
      setReaction("reply");
      if (mounted.current && reply.stops.length) startVisit(reply.stops);
    } catch (reason) {
      if (pending.current === request) setError(reason instanceof Error && reason.message === "limit"
        ? "Pip has reached the shared usage limit. Please try later."
        : "The model couldn’t answer just now.");
    } finally {
      if (pending.current === request) {
        pending.current = null;
        setThinking(false);
      }
    }
  }

  return (
    <section id={mine || dock ? undefined : "pip"} className="ghost-guide" data-chat={open} data-display={dock ? "dock" : mine ? "mine" : "scene"} data-embedded={mine ? true : undefined} data-no-swipe aria-label={dock ? "Conversation" : undefined} aria-labelledby={dock ? undefined : heading}>
      {!mine && !dock && <span id="ghost-guide" aria-hidden="true" className="block h-0" />}
      {open && !mine && !dock && <header className="pip-scene-header">
        <GhostFlight compact onGreet={() => setReaction("hello")} /><h2 id={heading}>Ask Pip</h2>
        <button type="button" aria-controls={scene} onClick={() => setMinimised(true)}>Hide chat <ChevronUp size={14}/></button>
      </header>}
      {open && latestUser > 0 && <button className="pip-history" type="button" onClick={() => { followLog.current = false; setShowEarlier(!showEarlier); }} aria-expanded={showEarlier}>
        {showEarlier ? "Hide earlier messages" : "Earlier messages (" + latestUser + ")"}
      </button>}
      <div id={scene} className="ghost-guide-stage" data-thread={open} data-history={showEarlier} data-mood={thinking ? "thinking" : reaction === "idle" && draft.trim() ? "listening" : reaction} hidden={Boolean((dock || mine) && !open)}>
        {!mine && !dock && !open && <GhostFlight compact={false} onGreet={() => { if (!thinking) setReaction("hello"); }} />}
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
            {visibleMessages.map(({ role, text, references, mediaId }, index) => {
              const media = mediaById(mediaId);
              return (
              <div className="ghost-guide-message" data-role={role} key={(showEarlier ? 0 : latestUser) + index}>
                <span className="sr-only">{role === "ai" ? "Pip" : "You"}</span>
                <p>{text}</p>
                {media && <a className="pip-media" href={media.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${media.label} at full size`}>
                  <img src={media.src} alt={media.label} /><span>{media.label} ↗</span>
                </a>}
                <GhostSources references={references} />
              </div>
              );
            })}
            {error && <div className="pip-error" role="status">{error} {lastQuestion && <button onClick={() => void send(lastQuestion.text, true)}>Try again</button>}</div>}
            {thinking && <p className="ghost-guide-wait" role="status"><span className="pip-dots" aria-hidden="true"><i /><i /><i /></span> Thinking…</p>}
          </div>
        ) : !mine && (
          <p className="ghost-flight-hint" aria-hidden="true">
            {reaction === "hello" ? "Hi there." : preview || <span className="tap-hint">Tap Pip to say hello</span>}
          </p>
        )}
      </div>

      <div className="ghost-guide-controls">
        {!dock && (!open || mine) && <div className="ghost-guide-heading">
          <h2 id={heading}>Ask Pip</h2>
          {!hasThread && !mine && !dock && <button type="button" onClick={() => void send("Show me around")}>Show me around <ArrowRight size={13} aria-hidden="true" /></button>}
          {hasThread && (
            <button type="button" aria-expanded={open} aria-controls={scene} onClick={() => setMinimised(!minimised)}>
              {open ? <>Hide chat <ChevronUp /></> : <>Show chat <ChevronDown /></>}
            </button>
          )}
        </div>}
        {!dock && subject && <p className="pip-subject">{subject.label}</p>}
        <form className="ghost-guide-form" onSubmit={event => { event.preventDefault(); void send(draft); }}>
          <input
            aria-label="Ask Pip about Nikolai’s work"
            placeholder={dock ? "Ask a question…" : "What would you like to know?"}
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
              onClick={() => { setPreview(""); void send(question); }}
            >
              {label}
            </button>
          ))}
        </div>}
      </div>
    </section>
  );
}
