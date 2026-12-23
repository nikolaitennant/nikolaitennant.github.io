"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp, Volume2, VolumeX } from "lucide-react";
import { usePipAI } from "@/hooks/usePipAI";
import { pipView } from "@/data/pipViews";
import { mediaById } from "@/data/pipMedia";
import { visiblePipView } from "@/lib/visiblePipView";
import { usePipConversation } from "./PipConversation";
import PipFlight from "./PipFlight";
import PipSources from "./PipSources";

// This navigation shortcut works even when the chat service is unavailable.
const highlights = [
  { href: "/experience/#naturealpha", label: "Mapping company assets" },
  { href: "/research/#timeflies", label: "TimeFlies at Brown" },
  { href: "/projects/#rag-scholar-demo", label: "Try RAG Scholar" },
];

const prompts = [
  { label: "What does Nikolai build?", question: "What does Nikolai build at AlphaX?" },
  { label: "What did TimeFlies find?", question: "What did TimeFlies find, and what was Nikolai’s contribution?" },
];
export default function PipGuide({ dock = false, mine, homeBird = false }: { dock?: boolean; mine?: string; homeBird?: boolean }) {
  const heading = useId();
  const scene = useId();
  const { messages: thread, setMessages, thinking, setThinking, error, setError, pending, startVisit } = usePipConversation();
  const messages = useMemo(() => mine ? thread.filter(message => message.viewId === mine) : thread, [mine, thread]);
  const currentTurn = !mine || thread.at(-1)?.viewId === mine;
  const { requestReply } = usePipAI();
  const [draft, setDraft] = useState("");
  const [minimised, setMinimised] = useState(false);
  const [showEarlier, setShowEarlier] = useState(false);
  const [preview, setPreview] = useState("");
  const [chirps, setChirps] = useState(false);
  useEffect(() => {
    if (homeBird) {
      try { setChirps(localStorage.getItem("pip-chirps") === "on"); } catch {}
    }
  }, [homeBird]);
  function toggleChirps() {
    setChirps(!chirps);
    try { localStorage.setItem("pip-chirps", chirps ? "off" : "on"); } catch {}
  }
  const [section, setSection] = useState<string>();
  const mounted = useRef(false);
  const [reaction, setReaction] = useState<"idle" | "hello" | "reply" | "startled">("idle");
  const log = useRef<HTMLDivElement>(null);
  const followLog = useRef(true);
  const hasThread = messages.length > 0;
  const open = hasThread && (dock || Boolean(mine) || !minimised);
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
    if (main) observer.observe(main, { attributes: true, attributeFilter: ["data-pip-view", "data-pip-selected", "hidden"], subtree: true });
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
    if (!last) return;
    if (mine) {
      const dialog = pane.closest("dialog");
      if (dialog && last.matches('[data-role="ai"]')) {
        const offset = last.getBoundingClientRect().top - dialog.getBoundingClientRect().top;
        if (offset > dialog.clientHeight * .5) dialog.scrollTop += offset - 24;
      }
    } else {
      pane.scrollTop += last.getBoundingClientRect().top - pane.getBoundingClientRect().top - 5;
    }
  }, [messages, thinking, open, mine]);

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
      setMessages(previous => [...previous, { role: "ai", text: reply.text, viewId: scope, references: reply.references, sourceIds: reply.sourceIds, mediaId: reply.mediaId }]);
      setReaction("reply");
      if (mounted.current && reply.stops.length) startVisit(reply.stops);
    } catch (reason) {
      if (pending.current === request) setError(reason instanceof Error && reason.message === "limit"
        ? "Pip has reached a chat limit. Please try later."
        : "The model couldn’t answer just now.");
    } finally {
      if (pending.current === request) {
        pending.current = null;
        setThinking(false);
      }
    }
  }

  return (
    <section id={mine || dock ? undefined : "pip"} className="pip-guide" data-chat={open} data-display={dock ? "dock" : mine ? "mine" : "scene"} data-embedded={mine ? true : undefined} data-no-swipe aria-label={mine ? "Conversation about " + subject?.label : dock ? "Conversation" : undefined} aria-labelledby={dock || mine ? undefined : heading}>
      {/* Preserve bookmarks made before the guide moved to #pip. */}
      {!mine && !dock && <span id="ghost-guide" aria-hidden="true" className="block h-0" />}
      {open && !mine && !dock && <header className="pip-scene-header">
        <PipFlight compact onGreet={() => setReaction("hello")} /><h2 id={heading}>Ask Pip</h2>
        <button type="button" aria-controls={scene} onClick={() => setMinimised(true)}>Hide chat <ChevronUp size={14}/></button>
      </header>}
      {open && latestUser > 0 && <button className="pip-history" type="button" onClick={() => { followLog.current = false; setShowEarlier(!showEarlier); }} aria-expanded={showEarlier}>
        {showEarlier ? "Hide earlier messages" : "Earlier messages (" + latestUser + ")"}
      </button>}
      <div id={scene} className="pip-guide-stage" data-thread={open} data-history={showEarlier} data-mood={thinking ? "thinking" : reaction === "idle" && draft.trim() ? "listening" : reaction} hidden={Boolean((dock || mine) && !open)}>
        {!mine && !dock && !open && <PipFlight compact={false} flip chirps={homeBird && chirps} onGreet={() => { if (!thinking) setReaction("hello"); }} />}
        {homeBird && !open && <button type="button" className="pip-sound-switch" aria-label="Pip’s chirp" aria-pressed={chirps} onClick={toggleChirps}>
          {chirps ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
          <span>Chirps</span>
        </button>}
        {open ? (
          <div
            ref={log}
            className="pip-guide-log"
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
              <div className="pip-guide-message" data-role={role} key={(showEarlier ? 0 : latestUser) + index}>
                <span className="sr-only">{role === "ai" ? "Pip" : "You"}</span>
                <p>{text}</p>
                {media && <a className="pip-media" href={media.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${media.label} at full size`}>
                  <img src={media.src} alt={media.label} /><span>{media.label} ↗</span>
                </a>}
                <PipSources references={references} />
              </div>
              );
            })}
            {currentTurn && error && (
              <div className="pip-error">
                <p role="status">{error}</p>
                <div className="pip-error-links">
                  <Link href="/research/">Research and figures</Link>
                  <a href="/resume.pdf" download="Nikolai-Tennant-AI-Engineer.pdf">Download CV</a>
                  {lastQuestion && <button type="button" onClick={() => void send(lastQuestion.text, true)}>Try again</button>}
                </div>
              </div>
            )}
            {currentTurn && thinking && <p className="pip-guide-wait" role="status"><span className="pip-dots" aria-hidden="true"><i /><i /><i /></span> Thinking…</p>}
          </div>
        ) : !mine && (
          <p className="pip-flight-hint" aria-hidden="true">
            {preview || <span className="tap-hint">Tap to call Pip over</span>}
          </p>
        )}
      </div>

      <div className="pip-guide-controls">
        {!dock && !mine && !open && <div className="pip-guide-heading">
          <h2 id={heading}>Ask Pip</h2>
          {!hasThread && !mine && !dock && <button type="button" onClick={() => startVisit(highlights)}>Show me around <ArrowRight size={13} aria-hidden="true" /></button>}
          {hasThread && (
            <button type="button" aria-expanded={open} aria-controls={scene} onClick={() => setMinimised(!minimised)}>
              {open ? <>Hide chat <ChevronUp /></> : <>Show chat <ChevronDown /></>}
            </button>
          )}
        </div>}
        {mine && !currentTurn && thinking && <p className="pip-guide-wait" role="status">Finishing your previous question…</p>}
        <form className="pip-guide-form" onSubmit={event => {
          event.preventDefault();
          if (mine && draft.trim() && !pending.current && window.matchMedia("(pointer: coarse)").matches) {
            event.currentTarget.querySelector("input")?.blur();
          }
          void send(draft);
        }}>
          <input
            aria-label={mine ? "Ask Pip about " + subject?.label : "Ask Pip about Nikolai’s work"}
            placeholder={mine ? "Ask about " + subject?.label + "…" : dock ? "Ask a question…" : "What would you like to know?"}
            enterKeyHint="send"
            autoComplete="off"
            maxLength={500}
            value={draft}
            onChange={event => setDraft(event.target.value)}
          />
          {draft && <kbd aria-hidden="true" className="pip-enter-hint">Enter ↵</kbd>}
        </form>
        {(!hasThread || suggestAgain) && !thinking && <div className="pip-guide-prompts" aria-label="Suggested questions">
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
