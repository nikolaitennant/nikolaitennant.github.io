import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GhostGuide from "./GhostGuide";

export default function GuidePageContent() {
  return (
    <section data-ghost-world data-pip-view="pip" className="mx-auto grid max-w-6xl items-center gap-9 px-6 py-12 md:grid-cols-2 md:gap-16 md:px-8 md:py-16">
      <div className="max-w-md space-y-5">
        <Link href="/#pip" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft size={15} aria-hidden="true" /> Back to the homepage
        </Link>
        <h1 className="font-heading text-5xl font-bold tracking-tight">Pip</h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          I built a little paper bird you can ask about my work. Try asking what a figure in my paper shows, or what the capacity on a mine means. Pip knows which section you have open and carries the conversation with you as you move.
        </p>
        <details className="role-workflow">
          <summary>How Pip answers</summary>
          <p>Pip can look up a project in my CV, read the section you’re on or take you on a tour. Ask to see the TimeFlies diagram and the model can look at the published image with you. The source is linked beneath its answer.</p>
          <p>Your conversation follows you between chapters. Home starts a fresh conversation. “Back to chat” at the end of a tour returns to the thread you started.</p>
        </details>
      </div>
      <GhostGuide />
    </section>
  );
}
