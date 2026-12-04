"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyCitation({ citation }: { citation: string }) {
  const [state, setState] = useState<"ready" | "copied" | "select">("ready");
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (state === "select") {
      field.current?.focus();
      field.current?.select();
    }
    if (state === "copied") {
      const timer = window.setTimeout(() => setState("ready"), 3000);
      return () => window.clearTimeout(timer);
    }
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(citation);
      setState("copied");
    } catch {
      setState("select");
      field.current?.select();
    }
  }

  return (
    <div className="citation-copy">
      <button type="button" onClick={copy}>
        {state === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        <span aria-live="polite">{state === "copied" ? "Citation copied" : "Copy citation"}</span>
      </button>
      {state === "select" && <label>Copy the selected citation
        <textarea ref={field} readOnly rows={4} value={citation} />
      </label>}
    </div>
  );
}
