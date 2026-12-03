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
          <p>When you point to a figure, a mine or an iPhone screen, Pip uses the facts for that item. Naming a project takes you straight to its sources. For a broader question, the model first chooses which portfolio sources to read. You can open the evidence underneath the answer.</p>
          <p>Ask to see the paper and Pip can take you there. “Show me around” starts a short tour. When the model is unavailable, Pip can still share the original notes.</p>
        </details>
      </div>
      <GhostGuide />
    </section>
  );
}
