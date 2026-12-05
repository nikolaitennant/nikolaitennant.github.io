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
          I built Pip so you can ask questions as you explore. Open a figure in my paper or a mine on the globe, and ask the little paper bird what you’re looking at.
        </p>
        <details className="role-workflow">
          <summary>How Pip answers</summary>
          <p>Pip uses a language model to read the section you have open, look up work in my portfolio and CV, show a published figure or plan a tour. You can open the sources beneath an answer.</p>
          <p>Your chat follows you between chapters. Home starts a fresh thread. At the end of a tour, “Back to chat” reopens the conversation you started.</p>
        </details>
      </div>
      <GhostGuide />
    </section>
  );
}
