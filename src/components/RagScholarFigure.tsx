"use client";

import Image from "next/image";
import ScholarPhone from "./ScholarPhone";
import { ArrowRight, ExternalLink, Maximize2 } from "lucide-react";
import { useReducer, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { ragScholar } from "@/data/portfolio";
import { demoClasses, demoImage, demoScreenInfo, demoViewId, imageRoot, type DemoClass, type DemoScreen } from "@/data/ragScholarDemo";
import touchMap from "@/data/ragScholarTouches.json";

type Action = "classes" | "manage" | "home" | "rootHome" | "tabHome" | "resume" | "chat" | "new" | "documents" | "close"
  | "film" | "stats" | "expand" | "collapse" | "page" | "question" | "mainFile" | "otherFile" | "create" | "upload"
  | "search" | "foundChat" | "clearSearch" | "closeDrawer" | "progress" | "themes" | "previewTheme" | "previewReadingRoom" | "previewCherryGrove" | "previewNightCircuit" | "openThemes" | "askOwn" | "readings";
type Place = { course: DemoClass; screen: DemoScreen };
type HomeScreen = "home" | "chat" | "new" | "excerpt";
type DemoState = Place & {
  trail: Place[];
  last: Record<DemoClass, "chat" | "new">;
  libraryReturn: HomeScreen;
};
const initial: DemoState = { course: "film", screen: "home", trail: [], last: { film: "chat", stats: "chat" }, libraryReturn: "home" };
const touchRegions: Record<string, Partial<Record<Action, number[]>>> = touchMap;

function move(state: DemoState, action: Action): DemoState {
  const here = { course: state.course, screen: state.screen };
  const previous = state.trail[state.trail.length - 1];
  switch (action) {
    case "close": case "clearSearch":
      return { ...state, ...(previous ?? { course: state.course, screen: "home" }), trail: state.trail.slice(0, -1) };
    case "closeDrawer": return { ...state, ...(state.trail[0] ?? { course: state.course, screen: "home" }), trail: [] };
    case "home": case "rootHome": return { ...state, screen: "home", trail: [] };
    case "tabHome": return { ...state, screen: state.libraryReturn, trail: [] };
    case "film": case "stats": {
      const origin = state.trail[0]?.screen ?? "home";
      const same = action === state.course;
      const screen = same || origin === "home" || origin === "documents" ? origin : state.last[action];
      const libraryReturn = same || state.libraryReturn === "home" ? state.libraryReturn : state.last[action];
      return { ...state, course: action, screen, libraryReturn, trail: [] };
    }
    case "classes": {
      const drawer = here.screen === "home" ? "drawer" : here.screen === "documents" ? "libraryDrawer" : "chatDrawer";
      return { ...state, screen: drawer, trail: [here] };
    }
    case "manage": return { ...state, screen: "classList" };
    case "search": return { ...state, screen: "search", trail: [...state.trail, here] };
    case "foundChat": return { ...state, course: "stats", screen: "chat", last: { ...state.last, stats: "chat" }, trail: [] };
    case "progress": case "themes": return { ...state, screen: action, trail: [{ course: state.course, screen: "home" }] };
    case "previewReadingRoom": case "previewTheme": case "previewCherryGrove": case "previewNightCircuit": {
      const screens = { previewReadingRoom: "readingRoom", previewTheme: "observatory", previewCherryGrove: "cherryGrove", previewNightCircuit: "nightCircuit" } as const;
      return { ...state, screen: screens[action], trail: [...state.trail, here] };
    }
    case "documents": case "readings": {
      const libraryReturn = here.screen === "chat" || here.screen === "new" || here.screen === "excerpt" ? here.screen : "home";
      return { ...state, screen: "documents", libraryReturn, trail: [] };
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
  home: "Tap the chat button or swipe left to open the conversation.",
  drawer: "Choose a class or open a recent conversation.",
  chatDrawer: "Choose a class or open a recent conversation.",
  libraryDrawer: "Choose a class to see its readings.",
  search: "Open the matching conversation in Applied Statistics.",
  classList: "Choose a course or close the class manager.",
  chat: "Tap the source beneath the answer to see the evidence.",
  excerpt: "Open page 2 to check the passage in the handout.",
  page: "Read the highlighted passage or open the complete handout.",
  new: "Try the sample question or tap the reading count to open the class library.",
  documents: "Choose a handout or use Home to return to your work.",
  progress: "See the achievements this student has earned.",
  themes: "Tap a theme to see it on this class’s Home.",
  readingRoom: "Reading Room is included with every class.",
  observatory: "Preview the observatory on the class banner.",
  cherryGrove: "Preview the cherry grove on the class banner.",
  nightCircuit: "Preview the night tram on the class banner.",
};
const shortcuts: Record<DemoScreen, Action[]> = {
  home: ["resume", "classes"], drawer: ["film", "stats"], chatDrawer: ["film", "stats"], libraryDrawer: ["film", "stats"],
  search: ["foundChat", "clearSearch"], classList: ["film", "stats"],
  chat: ["expand", "home"], excerpt: ["page", "collapse"], page: ["mainFile", "close"],
  new: ["question", "readings"], documents: ["mainFile", "otherFile"],
  progress: ["themes", "close"], themes: ["previewTheme", "close"], readingRoom: ["close"], observatory: ["close"], cherryGrove: ["close"], nightCircuit: ["close"],
};

function watchAppearance(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const darkAppearance = () => document.documentElement.classList.contains("dark");

export default function RagScholarFigure() {
  const dark = useSyncExternalStore(watchAppearance, darkAppearance, () => true);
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
  const homeWithNewChat = screen === "home" && state.last[course] === "new";
  const iphoneShot = demoImage(course, homeWithNewChat ? "homeNew" : screen, dark ? "dark" : "light");
  const shot = desktop ? imageRoot + "desktop-citation.webp" : iphoneShot + "?v=17";
  const regions = touchRegions[course + "-" + screen] ?? {};
  const labels: Record<Action, string> = {
    classes: "Switch class", manage: "Manage classes", home: "Back to Home", rootHome: "Home", tabHome: "Home", resume: "Open class chat", chat: c.chat,
    new: "Start a new chat", documents: "Library", readings: "View the class readings", close: screen === "page" ? "Back to the citation" : "Close",
    search: "Try a search for cinema", foundChat: "The cinema survey in Applied Statistics", clearSearch: "Close search", closeDrawer: "Close class switcher",
    film: demoClasses.film.name, stats: demoClasses.stats.name, expand: "Show citation", collapse: "Close citation",
    page: "Open cited page", question: "Try the sample question", mainFile: c.main + " (PDF)", otherFile: c.other + " (PDF)",
    create: "Create a class in the live app", upload: "Upload your files in the live app",
    progress: "Learning progress", themes: "View themes", previewTheme: "Preview Observatory", previewReadingRoom: "Preview Reading Room",
    previewCherryGrove: "Preview Cherry Grove", previewNightCircuit: "Preview Night Circuit",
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
    if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.7) return;
    // A short horizontal drag should leave the control beneath the finger alone.
    swiped.current = true;
    if (Math.abs(dx) < 48) return;
    let action: Action | undefined;
    const fromEdge = start.x - event.currentTarget.getBoundingClientRect().left < 28;
    if (screen === "home") {
      if (dx < 0) action = "resume";
      else if (fromEdge) action = "classes";
    }
    else if (screen === "documents" && fromEdge && dx > 0) action = "classes";
    else if (["drawer", "chatDrawer", "libraryDrawer", "search"].includes(screen) && dx < 0) action = "closeDrawer";
    else if (["new", "chat", "excerpt"].includes(screen) && dx > 0) action = "home";
    if (action) act(action);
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
          act(state.trail.length ? "close" : screen === "documents" ? "tabHome" : "home");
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
