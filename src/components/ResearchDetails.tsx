"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export default function ResearchDetails({ label, children }: { label: string; children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    // A Next.js navigation can reach a fragment before its parent disclosure opens.
    function revealFragment() {
      const target = document.getElementById(location.hash.slice(1));
      const panel = details.current;
      if (!panel || !target || !panel.contains(target)) return;
      panel.open = true;
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }
    revealFragment();
    window.addEventListener("hashchange", revealFragment);
    window.addEventListener("popstate", revealFragment);
    return () => {
      window.removeEventListener("hashchange", revealFragment);
      window.removeEventListener("popstate", revealFragment);
    };
  }, []);

  // Browsers can expand a fragment target before React hydrates.
  return (
    <details ref={details} className="research-details" suppressHydrationWarning>
      <summary>{label} <ChevronDown size={18} aria-hidden="true" /></summary>
      {children}
    </details>
  );
}
