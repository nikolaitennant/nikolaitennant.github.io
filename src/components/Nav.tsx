"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Moon, Sun } from "lucide-react";
import { chapters } from "@/data/navigation";
import { useGhostConversation } from "./ghost/GhostConversation";

export default function Nav({ index, onChapter }: { index: number; onChapter: (href: string, direction?: number) => void }) {
  const pathname = usePathname();
  const reportChapter = pathname.startsWith("/reports/") ? (pathname === "/reports/senid/" ? "/research/" : "/projects/") : undefined;
  const { reset } = useGhostConversation();
  const [dark, setDark] = useState(true);
  const directions = index < 0 ? [] : [
    { page: chapters[index - 1], direction: -1, name: "Previous", icon: ArrowLeft },
    { page: chapters[index + 1], direction: 1, name: "Next", icon: ArrowRight },
  ];

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("portfolio-theme", next ? "dark" : "light"); } catch {}
  }

  return (
    <header className="site-header sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="site-header-inner mx-auto max-w-6xl">
        <Link href="/" onNavigate={() => { onChapter("/"); if (pathname === "/") reset(); }} aria-label="NT, Nikolai Tennant home" className="site-brand">
          NT<span aria-hidden="true">.</span>
        </Link>

        <ul className="site-pages">
          {chapters.filter(chapter => chapter.href !== "/contact/").map(({ label, href }) => {
            const current = pathname === href ? "page" : href === reportChapter || (href !== "/" && pathname.startsWith(href)) ? "location" : undefined;

            return (
              <li key={href}>
                <Link href={href} onNavigate={() => { onChapter(href); if (href === "/" && current) reset(); }} aria-current={current} className="site-page-link">
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="site-header-actions">
          <Link href="/contact/" onNavigate={() => onChapter("/contact/")} aria-current={pathname === "/contact/" ? "page" : undefined} className="site-cv-link">Contact</Link>
          <Link href="/cv/" onNavigate={() => onChapter("/cv/")} aria-current={pathname === "/cv/" ? "page" : undefined} className="site-cv-link">CV</Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="site-theme-button"
            aria-label="Toggle theme"
            aria-pressed={!dark}
          >
            {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
          {directions.map(({ page, direction, name, icon: Icon }) => page && (
            <Link
              key={name} href={page.href} aria-label={`${name} page, ${page.label}`}
              className={`page-arrow ${direction < 0 ? "page-arrow-back" : "page-arrow-next"}`}
              onNavigate={() => onChapter(page.href, direction)}
            >
              <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
              <span className="page-arrow-hint" aria-hidden="true">{page.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
