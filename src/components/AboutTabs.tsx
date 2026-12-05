"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";

const tabs = [
  { id: "background", label: "How I got here" },
  { id: "outside-work", label: "Outside work" },
] as const;

type Tab = (typeof tabs)[number]["id"];

export default function AboutTabs({ background, outside }: { background: ReactNode; outside: ReactNode }) {
  const [active, setActive] = useState<Tab | null>(null);

  useEffect(() => {
    function fromLocation() {
      const hash = location.hash;
      setActive(hash === "#art" || hash === "#outside-work" ? "outside-work" : "background");
    }
    fromLocation();
    window.addEventListener("hashchange", fromLocation);
    window.addEventListener("popstate", fromLocation);
    return () => {
      window.removeEventListener("hashchange", fromLocation);
      window.removeEventListener("popstate", fromLocation);
    };
  }, []);

  useEffect(() => {
    if (active === "outside-work" && location.hash === "#art") {
      document.getElementById("art")?.scrollIntoView({ block: "start" });
    }
  }, [active]);

  function select(id: Tab) {
    setActive(id);
    if (location.hash !== "#" + id) window.history.pushState(null, "", "#" + id);
  }

  function onKey(event: KeyboardEvent<HTMLAnchorElement>, current: Tab) {
    let next: Tab;
    switch (event.key) {
      case " ": next = current; break;
      case "Home": next = "background"; break;
      case "End": next = "outside-work"; break;
      case "ArrowRight":
      case "ArrowLeft": next = current === "background" ? "outside-work" : "background"; break;
      default: return;
    }
    event.preventDefault();
    select(next);
    document.getElementById("tab-" + next)?.focus({ preventScroll: true });
  }

  return (
    <>
      <nav role={active ? "tablist" : undefined} aria-label="About sections" className="about-tabs">
        {tabs.map(({ id, label }) => <a key={id} id={"tab-" + id} href={"#" + id}
          role={active ? "tab" : undefined} aria-selected={active ? active === id : undefined}
          aria-controls={active ? id : undefined} tabIndex={active && active !== id ? -1 : undefined}
          onKeyDown={event => onKey(event, id)} onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            select(id);
          }}>{label}</a>)}
      </nav>
      {tabs.map(({ id, label }) => (
        <section key={id} id={id} role={active ? "tabpanel" : undefined} aria-labelledby={"tab-" + id}
          tabIndex={active ? 0 : undefined} hidden={!!active && active !== id} className="about-chapter">
          <h2 className="sr-only">{label}</h2>
          {id === "background" ? background : outside}
        </section>
      ))}
    </>
  );
}
