"use client";

import { useId, useState } from "react";
import ScholarPhone from "./ScholarPhone";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

const screens = [
  {
    view: "rag-answer",
    label: "Cited answer",
    file: "ios-answer.webp",
    alt: "The iPhone chat explains cognitive biases. Its expanded source shows a passage from page 45 of Cognitive Psychology Chapter 3.",
    caption: "In the sample psychology course, the answer cites page 45. Select its source row to open or close the passage.",
  },
  {
    view: "rag-home",
    label: "Class home",
    file: "ios-home.webp",
    alt: "The RAG Scholar iPhone home screen for Introduction to Psychology, with recent conversations about cognitive biases and memory.",
    caption: "Recent conversations in the app’s sample psychology course.",
  },
  {
    view: "rag-desktop",
    label: "Desktop reader",
    file: "desktop-citation.webp",
    alt: "A student asks for the survey response rate. The chat explains that 84 of 120 invited visitors responded. The cited audit sheet is open on the right.",
    caption: "A question from a sample class. The student asks for the survey response rate and opens the audit sheet behind the answer.",
  },
];

export default function RagScholarFigure() {
  const passage = useId();
  const [picked, setPicked] = useState<number | null>(null);
  const [sourceOpen, setSourceOpen] = useState(true);
  const selected = picked ?? -1;
  const demo = selected === -1;
  const screen = screens[demo ? 0 : selected];
  const isAnswer = !demo && screen.view === "rag-answer";
  const isDesktop = screen.view === "rag-desktop";
  const closed = isAnswer && !sourceOpen;
  const imageUrl = "/projects/rag-scholar/" + (closed ? "ios-answer-closed.webp" : screen.file);

  return (
    <figure id="rag-scholar-demo" className={"scholar-figure" + (isDesktop ? " scholar-desktop-figure" : "")} data-pip-view={demo ? "rag-phone-demo" : closed ? "rag-source-closed" : screen.view} data-pip-selected={picked !== null || undefined}>
      <div role="group" aria-label="Choose an app screen" className="scholar-screen-choices">
        <button type="button" aria-pressed={demo} onClick={() => setPicked(-1)}>iPhone demo</button>
        {screens.map((item, index) => (
          <button key={item.file} type="button" aria-pressed={selected === index} onClick={() => setPicked(index)}>
            {item.label}
          </button>
        ))}
      </div>
      {demo ? <><ScholarPhone /><figcaption>Try a question from the museum survey, then tap a citation to check the original page. Swift powers navigation and reading search in this browser demo.</figcaption></> : <>
      <div className="scholar-screen-wrap">
        <a className="scholar-screen" href={imageUrl} aria-label={`Open the full-size ${screen.label.toLowerCase()} screenshot`}>
          <Image src={imageUrl} width={isDesktop ? 1848 : 804} height={isDesktop ? 1116 : 1748} sizes={isDesktop ? "(max-width: 700px) 92vw, (max-width: 1152px) 52vw, 610px" : "(max-width: 340px) 88vw, 18rem"} alt={closed ? "The iPhone answer about cognitive biases with its page 45 citation collapsed." : screen.alt} />
        </a>
        {isAnswer && <button
          type="button"
          className="scholar-source-toggle"
          aria-expanded={sourceOpen}
          aria-controls={passage}
          aria-label={sourceOpen ? "Close the cited passage on page 45" : "Open the cited passage on page 45"}
          onClick={() => { setPicked(selected); setSourceOpen(!sourceOpen); }}
        />}
        <span id={passage} className="sr-only" hidden={!isAnswer || !sourceOpen}>Cognitive Psychology Chapter 3, page 45. “Cognitive biases are systematic errors in thinking that affect decisions and judgments…”</span>
      </div>
      <figcaption>
        <span aria-live="polite">{closed ? "Select the source row to open the passage behind this sample answer." : screen.caption}</span>
        <a href={imageUrl} aria-label={`View ${screen.label.toLowerCase()} at full size`}><Maximize2 size={13} aria-hidden="true" /> Full size</a>
      </figcaption></>}
    </figure>
  );
}
