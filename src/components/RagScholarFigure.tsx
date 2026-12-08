"use client";

import Image from "next/image";
import ScholarPhone from "./ScholarPhone";
import { ArrowRight, ExternalLink, Maximize2 } from "lucide-react";
import { useReducer, useRef, useState, type PointerEvent } from "react";
import { ragScholar } from "@/data/portfolio";
import { demoClasses, demoImage, demoScreenInfo, demoViewId, imageRoot, type DemoClass, type DemoScreen } from "@/data/ragScholarDemo";
import touchMap from "@/data/ragScholarTouches.json";

type Action = "classes" | "classesTab" | "home" | "tabHome" | "resume" | "chat" | "new" | "documents" | "close"
  | "film" | "stats" | "expand" | "collapse" | "page" | "question" | "mainFile" | "otherFile" | "create" | "upload"
  | "progress" | "themes" | "previewTheme" | "openThemes" | "askOwn";
type Place = { course: DemoClass; screen: DemoScreen };
type DemoState = Place & { trail: Place[]; last: Record<DemoClass, "chat" | "new"> };
const initial: DemoState = { course: "film", screen: "home", trail: [], last: { film: "chat", stats: "chat" } };
const touchRegions: Record<string, Partial<Record<Action, number[]>>> = touchMap;

function move(state: DemoState, action: Action): DemoState {
  const here = { course: state.course, screen: state.screen };
  const previous = state.trail[state.trail.length - 1];
  switch (action) {
    case "close": return { ...state, ...(previous ?? { course: state.course, screen: "home" }), trail: state.trail.slice(0, -1) };
    case "home": case "tabHome": return { ...state, screen: "home", trail: [] };
    case "film": case "stats": {
      if (state.screen === "classList") return { ...state, course: action, screen: "home", trail: [] };
      if (action === state.course && previous) return { ...state, ...previous, trail: state.trail.slice(0, -1) };
      const origin = previous?.screen ?? "home";
      const screen = origin === "home" || origin === "documents" ? origin : state.last[action];
      return { ...state, course: action, screen, trail: [] };
    }
    case "classes": return { ...state, screen: "drawer", trail: [...state.trail, here] };
    case "classesTab": return { ...state, screen: "classList", trail: [] };
    case "progress": case "themes": return { ...state, screen: action, trail: [{ course: state.course, screen: "home" }] };
    case "previewTheme": return { ...state, screen: "observatory", trail: [...state.trail, here] };
    case "documents": {
      if (state.screen === "chat" || state.screen === "excerpt" || state.screen === "new") {
        return { ...state, screen: "readingList", trail: [...state.trail, here] };
      }
      return { ...state, screen: "documents", trail: [] };
    }
    case "expand": return { ...state, screen: "excerpt" };
    case "collapse": return { ...state, screen: "chat" };
    case "page": return { ...state, screen: "page", trail: [...state.trail, here] };
    case "resume": return { ...state, screen: state.last[state.course], trail: [] };
    case "chat": case "question": case "new": {
      const screen = action === "new" ? "new" : "chat";
      return { ...state, screen, last: { ...state.last, [state.course]: screen }, trail: [] };
    }
    default: return state;
  }
}

const hints: Record<DemoScreen, string> = {
  home: "Swipe left for chat. Tap the class name to switch subjects.",
  drawer: "Choose a class to see its readings and conversations.",
  classList: "Choose a class to open its Home.",
  chat: "Tap the source beneath the answer to see the evidence.",
  excerpt: "Open page 2 to check the passage in the handout.",
  page: "Read the highlighted passage or open the complete handout.",
  new: "Try the sample question, or open one of the class readings.",
  documents: "Choose a handout to read the original PDF.",
  readingList: "Open a reading, or tap Done to return to the conversation.",
  progress: "See the achievements this student has earned.",
  themes: "Study points unlock new illustrations for Home.",
  observatory: "Preview the artwork and colours before spending study points.",
};
const shortcuts: Record<DemoScreen, Action[]> = {
  home: ["classes", "chat"], drawer: ["film", "stats"], classList: ["film", "stats"],
  chat: ["expand", "home"], excerpt: ["page", "collapse"], page: ["mainFile", "close"],
  new: ["question", "documents"], documents: ["mainFile", "otherFile"],
  readingList: ["mainFile", "close"],
  progress: ["themes", "close"], themes: ["previewTheme", "close"], observatory: ["close"],
};

export default function RagScholarFigure() {
  const [state, dispatch] = useReducer(move, initial);
  const [preview, setPreview] = useState<"iphone" | "desktop" | "museum">("iphone");
  const desktop = preview === "desktop";
  const museum = preview === "museum";
  const [interacted, setInteracted] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const expandButton = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);
  const swiped = useRef(false);
  const { course, screen } = state;
  const c = demoClasses[course];
  const info = demoScreenInfo(course, screen);
  const shot = desktop ? imageRoot + "desktop-citation.webp" : demoImage(course, screen);
  const regions = touchRegions[course + "-" + screen] ?? {};
  const labels: Record<Action, string> = {
    classes: "Switch class", classesTab: "Classes", home: "Back to Home", tabHome: "Home", resume: "Resume chat", chat: c.chat,
    new: "Start a new chat", documents: "Class documents", close: screen === "page" ? "Back to the citation" : screen === "readingList" ? "Return to chat" : "Close",
    film: demoClasses.film.name, stats: demoClasses.stats.name, expand: "Show citation", collapse: "Close citation",
    page: "Open cited page", question: "Try the sample question", mainFile: c.main + " (PDF)", otherFile: c.other + " (PDF)",
    create: "Create a class in the live app", upload: "Upload your files in the live app",
    progress: "Learning progress", themes: "View themes", previewTheme: "Preview Observatory",
    openThemes: "Choose a theme in the live app", askOwn: "Ask your own question in RAG Scholar",
  };
  function act(action: Action) {
    setInteracted(true);
    dispatch(action);
    if (surface.current?.closest("figure")?.contains(document.activeElement)) surface.current.focus({ preventScroll: true });
  }
  function swipeEnd(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.7) return;
    let action: Action | undefined;
    const fromEdge = start.x - event.currentTarget.getBoundingClientRect().left < 28;
    if (screen === "home") {
      if (dx < 0) action = "resume";
      else if (fromEdge) action = "classes";
    }
    else if (screen === "drawer" && dx < 0) action = "close";
    else if (["new", "chat", "excerpt"].includes(screen) && dx > 0) {
      action = fromEdge ? "classes" : "home";
    }
    if (action) { swiped.current = true; act(action); }
  }
  function control(action: Action, box?: number[]) {
    const label = labels[action];
    const style = box ? { left: box[0] * 100 + "%", top: box[1] * 100 + "%", width: box[2] * 100 + "%", height: box[3] * 100 + "%" } : undefined;
    const shared = { className: box ? "scholar-hotspot" : "scholar-demo-action", style, "aria-label": label, title: label };
    const pdf = action === "mainFile" || action === "otherFile";
    if (pdf || action === "create" || action === "upload" || action === "askOwn" || action === "openThemes") {
      const file = action === "otherFile" ? c.otherFile : c.mainFile;
      const href = pdf ? imageRoot + "readings/" + file + ".pdf" + (screen === "page" ? "#page=2" : "") : ragScholar.reader;
      return <a key={action} {...shared} href={href} target="_blank" rel="noreferrer">{!box && <>{label} <ExternalLink size={13} aria-hidden="true" /></>}</a>;
    }
    return <button key={action} {...shared} type="button" onClick={() => act(action)}>{!box && <>{label} <ArrowRight size={14} aria-hidden="true" /></>}</button>;
  }
  const phone = (
    <div className="scholar-screen-wrap scholar-interactive" data-no-swipe ref={surface} tabIndex={-1} role="group"
      aria-label={"Recorded iPhone demo. " + info.title}
      onPointerDownCapture={e => {
        swiped.current = false;
        gesture.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
      }}
      onPointerUpCapture={swipeEnd} onPointerCancel={() => { gesture.current = null; }}
      onClickCapture={e => {
        if (swiped.current && e.detail !== 0) {
          swiped.current = false;
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onKeyDown={e => {
        if (!expanded && e.key === "Escape" && screen !== "home") {
          e.preventDefault();
          act(state.trail.length ? "close" : "home");
        }
      }}>
      <div className="scholar-screen">
        <Image src={shot} width={1206} height={2622} sizes="(max-width: 370px) 89vw, 23rem" alt={info.fact} draggable={false} />
      </div>
      {(Object.keys(regions) as Action[]).map(action => control(action, regions[action]))}
    </div>
  );
  const caption = (
    <>
      <span aria-live="polite">{desktop ? "A sample museum survey. The audit sheet opens beside the answer." : <><strong>{info.title}</strong> {hints[screen]}</>}</span>
      {!desktop && <div className="scholar-demo-actions" role="group" aria-label="Walkthrough actions">{shortcuts[screen].map(action => control(action))}</div>}
      <a href={shot} className="scholar-full-size"><Maximize2 size={13} aria-hidden="true" /> Full-size screenshot</a>
    </>
  );
  return (
    <figure id="rag-scholar-demo" className={"scholar-figure" + (desktop ? " scholar-desktop-figure" : "")}
      data-pip-view={desktop ? "rag-desktop" : museum ? "rag-phone-demo" : demoViewId(course, screen)} data-pip-selected={interacted || undefined}>
      <div role="group" aria-label="RAG Scholar previews" className="scholar-screen-choices">
        <button type="button" aria-pressed={preview === "iphone"} onClick={() => { setPreview("iphone"); setInteracted(true); }}>iPhone demo</button>
        <button type="button" aria-pressed={desktop} onClick={() => { setPreview("desktop"); setInteracted(true); }}>Desktop reader</button>
        <button type="button" aria-pressed={museum} onClick={() => { setPreview("museum"); setInteracted(true); }}>Search readings</button>
        {preview === "iphone" && <button ref={expandButton} type="button" className="scholar-expand" aria-label="Expand iPhone demo" title="Expand iPhone demo"
          onClick={() => { setExpanded(true); dialog.current?.showModal(); }}><Maximize2 size={16} aria-hidden="true" /></button>}
      </div>
      {museum ? <ScholarPhone /> : desktop ? <div className="scholar-screen-wrap"><a className="scholar-screen" href={shot} aria-label="Open the full-size desktop reader screenshot">
        <Image src={shot} width={1848} height={1116} sizes="(max-width: 700px) 92vw, 600px" alt="The desktop reader explains the museum survey response rate. The cited audit sheet is open beside the conversation." />
      </a></div> : expanded ? <div className="scholar-inline-placeholder" aria-hidden="true" /> : phone}
      <dialog ref={dialog} className="scholar-player" data-no-swipe aria-label="Expanded iPhone demo"
        onClose={() => { setExpanded(false); expandButton.current?.focus({ preventScroll: true }); }}>
        <div className="scholar-player-heading"><span>RAG Scholar</span><button type="button" onClick={() => dialog.current?.close()}>Done</button></div>
        {expanded && <>{phone}<div className="scholar-caption">{caption}</div></>}
      </dialog>
      {!expanded && <figcaption className="scholar-caption">{museum
        ? "Search six readings from a museum survey, or choose a recorded answer and follow its citations."
        : caption}</figcaption>}
    </figure>
  );
}
