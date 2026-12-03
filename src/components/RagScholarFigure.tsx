"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

const screens = [
  {
    view: "rag-answer",
    label: "Cited answer",
    file: "ios-answer.webp",
    alt: "The iPhone chat explains cognitive biases. Its expanded source shows a passage from page 45 of Cognitive Psychology Chapter 3.",
    caption: "In the app’s sample psychology course, a question about cognitive biases leads to page 45.",
  },
  {
    view: "rag-home",
    label: "Class home",
    file: "ios-home.webp",
    alt: "The RAG Scholar iPhone home screen for Introduction to Psychology, with recent conversations about cognitive biases and memory.",
    caption: "Recent conversations in the app’s sample psychology course.",
  },
];

export default function RagScholarFigure() {
  const [picked, setPicked] = useState<number | null>(null);
  const selected = picked ?? 0;
  const screen = screens[selected];
  const imageUrl = `/projects/rag-scholar/${screen.file}`;

  return (
    <figure className="scholar-figure" data-pip-view={screen.view} data-pip-selected={picked !== null || undefined}>
      <div role="group" aria-label="Choose an iPhone screen" className="scholar-screen-choices">
        {screens.map((item, index) => (
          <button key={item.file} type="button" aria-pressed={selected === index} onClick={() => setPicked(index)}>
            {item.label}
          </button>
        ))}
      </div>
      <a className="scholar-screen" href={imageUrl} aria-label={`Open the full-size ${screen.label.toLowerCase()} screenshot`}>
        <Image src={imageUrl} width={804} height={1748} sizes="(max-width: 699px) 68vw, 16rem" alt={screen.alt} />
      </a>
      <figcaption>
        <span aria-live="polite">{screen.caption}</span>
        <a href={imageUrl} aria-label={`View ${screen.label.toLowerCase()} at full size`}><Maximize2 size={13} aria-hidden="true" /> Full size</a>
      </figcaption>
    </figure>
  );
}
