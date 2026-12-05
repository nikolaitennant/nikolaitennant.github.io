"use client";

import { useId } from "react";
import { motion, type MotionValue } from "framer-motion";

export default function GhostArtwork({ drag }: { drag?: MotionValue<number> }) {
  const id = useId().replace(/:/g, "");
  return (
    <>
      <defs>
        <linearGradient id={id + "paper"} x2=".8" y2="1">
          <stop stopColor="var(--wisp-light)" /><stop offset=".63" stopColor="var(--wisp-silk)" /><stop offset="1" stopColor="var(--wisp-fold)" />
        </linearGradient>
        <linearGradient id={id + "shadow"} x2=".6" y2="1">
          <stop stopColor="var(--wisp-fold)" /><stop offset="1" stopColor="var(--wisp-deep)" />
        </linearGradient>
      </defs>
      <g className="pip-body" strokeLinejoin="round" strokeWidth=".8" stroke="var(--wisp-rim)">
        <g className="pip-far-wing">
          <path d="m58 68 7-21 21-35 1 42-15 21Z" fill={`url(#${id}shadow)`} />
          <path d="m67 48 19-36-8 37-14 18Z" fill="var(--wisp-silk)" />
        </g>
        <g className="pip-tail">
          <path d="m91 74 58-18-25 19 16 6-45 8-20-8Z" fill={`url(#${id}shadow)`} />
          <path d="m98 75 51-19-36 22-26 4Z" fill="var(--wisp-silk)" />
        </g>
        <path d="m32 65 25-17 32 16 19 12-19 15-19 8-26-11Z" fill={`url(#${id}paper)`} />
        <path d="m44 88 25-7 39-5-38 23Z" fill={`url(#${id}shadow)`} />
        <motion.g style={{ skewX: drag, originX: "39%", originY: "60%" }}>
          <g className="pip-wing">
            <path d="M54 70 111 23 96 62 69 82Z" fill={`url(#${id}paper)`} />
            <path d="m54 70 57-47-43 50Z" fill="var(--wisp-light)" />
            <path d="m68 73 43-50-15 39-27 20Z" fill="var(--wisp-fold)" />
            <path d="m69 73 27-11" fill="none" stroke="var(--wisp-crease)" />
          </g>
        </motion.g>
        <g className="pip-head">
          <path d="m24 59 9-13 14-6 15 10-6 16-13 11-14-8Z" fill={`url(#${id}paper)`} />
          <path d="m24 59 9-13 14-6-9 13Z" fill="var(--wisp-light)" />
          <path d="m45 74 11-8 6-16-15 13Z" fill="var(--wisp-fold)" />
          <path d="m9 65 19-10 4 8Z" fill="#bc9863" stroke="#806e55" />
          <path d="m9 65 23-2-3 5Z" fill="#887052" stroke="#806e55" />
          <g className="guide-ghost-eyes" stroke="none">
            <ellipse cx="37" cy="54" rx="3.55" ry="4" fill="var(--wisp-eye)" />
            <g className="guide-ghost-gaze">
              <circle cx="36.2" cy="52.9" r="1" fill="#fff" />
            </g>
          </g>
        </g>
        <path d="m67 98-1 6-7 2m16-10 1 6-4 3" stroke="var(--wisp-crease)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </g>
    </>
  );
}
