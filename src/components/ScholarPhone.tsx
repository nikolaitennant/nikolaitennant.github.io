"use client";

import { useEffect, useRef, useState } from "react";
import { BatteryFull, BookOpen, ChevronLeft, ChevronRight, FileText, LibraryBig, MessageCircle, Search, Signal, Wifi } from "lucide-react";
import sample from "@/data/readerSample.json";
import { loadScholarReader, type ReaderScreen } from "@/lib/scholarReader";
import { ragScholar } from "@/data/portfolio";
import "./scholar-phone.css";

const readings = sample.readings;
const pages = readings.flatMap(doc => doc.pages.map((text, i) => ({ doc, page: i + 1, text })));
type Reader = Awaited<ReturnType<typeof loadScholarReader>>;

function ReadingText({ text, quote }: { text: string; quote?: string }) {
  const start = quote ? text.toLowerCase().indexOf(quote.toLowerCase()) : -1;
  if (!quote || start === -1) return <p>{text}</p>;
  return <p>{text.slice(0, start)}<mark>{text.slice(start, start + quote.length)}</mark>{text.slice(start + quote.length)}</p>;
}

export default function ScholarPhone() {
  const [screen, setScreen] = useState<ReaderScreen>({ kind: "home" });
  const [query, setQuery] = useState("");
  const [reader, setReader] = useState<Reader | null>(null);
  const [loadError, setLoadError] = useState(false);
  const display = useRef<HTMLDivElement>(null);
  const question = screen.kind === "answer" ? sample.questions[screen.index] : null;
  const document = screen.kind === "page" ? readings.find(doc => doc.id === screen.doc) : null;

  useEffect(() => {
    let active = true;
    loadScholarReader().then(core => { if (active) setReader(core); }).catch(() => { if (active) setLoadError(true); });
    return () => { active = false; };
  }, []);
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    display.current?.scrollTo(0, 0);
    display.current?.focus({ preventScroll: true });
  }, [screen]);

  function navigate(action: (reader: Reader) => void) {
    if (!reader) return;
    moved.current = true;
    action(reader);
    setScreen(reader.screen());
  }

  function openCitation(citation: typeof sample.questions[number]["citations"][number]) {
    if (screen.kind !== "answer" || !question) return;
    const index = question.citations.indexOf(citation);
    navigate(r => r.page(citation.doc, citation.page, screen.index, index));
  }

  const matches = screen.kind === "library" && query.trim() && reader ? pages.map(item => ({ ...item, score: reader.rank(query, item.doc.title + " " + item.text) }))
    .filter(item => item.score > 0).sort((a, b) => b.score - a.score) : [];
  const title = screen.kind === "home" ? sample.course : screen.kind === "library" ? "Class readings" : screen.kind === "answer" ? question!.label : document!.title;

  return <div className="scholar-device" aria-label="Interactive iPhone reader demo" role="group">
    <div className="device-status" aria-hidden="true"><span>9:41</span><i /><span><Signal size={12} /><Wifi size={12} /><BatteryFull size={16} /></span></div>
    <div className="device-nav">
      {screen.kind === "home" ? <span><LibraryBig size={15} /> RAG Scholar</span> : <button type="button" onClick={() => navigate(r => r.back())}><ChevronLeft size={16} /> Back</button>}
      {screen.kind !== "library" && !loadError && <button type="button" disabled={!reader} onClick={() => { setQuery(""); navigate(r => r.library()); }}><BookOpen size={16} /> Readings</button>}
    </div>
    <div className="device-content" ref={display} tabIndex={-1} aria-label={title}>
      <h3>{title}</h3>
      {loadError && <p role="status" className="device-sub">This browser couldn’t open the demo. <a href={ragScholar.reader}>Open the web app</a> to try the reader.</p>}
      {screen.kind === "home" && !loadError && <>
        <p className="device-sub">{readings.length} readings · {sample.questions.length} sample questions</p>
        <h4>Ask about this class</h4>
        <div className="device-list">{sample.questions.map((q, index) => <button type="button" disabled={!reader} key={q.label} onClick={() => navigate(r => r.question(index))}>
          <MessageCircle size={16} /><span>{q.question}</span><ChevronRight size={15} />
        </button>)}</div>
      </>}
      {question && <>
        <p className="device-question">{question.question}</p>
        <h4>Recorded answer</h4>
        {question.answer.split("\n\n").map((para, i) => <p className="device-answer" key={i}>{para.split(/\s*\[CITE:(\d+)\]/g).map((part, j) => {
          if (j % 2 === 0) return part;
          const citation = question.citations.find(c => c.id === part);
          if (!citation) return null;
          return <button type="button" className="device-citation" key={j} aria-label={"Open citation " + part + ", page " + citation.page} onClick={() => openCitation(citation)}>{part}</button>;
        })}</p>)}
        {question.citations.length > 0 && <><h4>Source pages</h4><div className="device-list">{question.citations.filter((c, i, all) => all.findIndex(x => x.doc === c.doc && x.page === c.page) === i).map(c =>
          <button type="button" key={c.id} onClick={() => openCitation(c)}><FileText size={16} /><span>{readings.find(doc => doc.id === c.doc)!.title}<small>Page {c.page}</small></span><ChevronRight size={15} /></button>)}</div></>}
      </>}
      {screen.kind === "library" && <>
        <label className="device-search"><Search size={15} /><input type="search" placeholder="Search the readings" aria-label="Search the readings" value={query} maxLength={120} onChange={e => setQuery(e.target.value)} /></label>
        <div className="device-list">{query.trim() ? matches.map(m =>
          <button key={m.doc.id + m.page} type="button" onClick={() => navigate(r => r.page(m.doc.id, m.page))}><FileText size={15} /><span>{m.doc.title}<small>Page {m.page}</small></span><ChevronRight size={14} /></button>)
          : readings.map(d => <button key={d.id} type="button" onClick={() => navigate(r => r.page(d.id, 1))}><FileText size={15} /><span>{d.title}<small>{d.pages.length} {d.pages.length === 1 ? "page" : "pages"}</small></span><ChevronRight size={14} /></button>)}</div>
        {query.trim() && matches.length === 0 && <p className="device-sub" role="status">No matching pages.</p>}
      </>}
      {screen.kind === "page" && document && <>
        <p className="device-sub">Page {screen.page} of {document.pages.length}</p>
        <div className="device-paper"><ReadingText text={document.pages[screen.page - 1]} quote={screen.quote} /></div>
        {document.pages.length > 1 && <div className="device-pagination">{([-1, 1] as const).map(step => <button type="button" key={step} disabled={screen.page + step < 1 || screen.page + step > document.pages.length}
          onClick={() => navigate(r => r.turnPage(step, document.pages.length))}>{step < 0 ? "Previous page" : "Next page"}</button>)}</div>}
      </>}
    </div>
    <div className="device-bottom" aria-hidden="true"><i /></div>
  </div>;
}
