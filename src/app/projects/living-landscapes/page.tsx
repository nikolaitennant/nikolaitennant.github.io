import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GoTo from "@/components/GoTo";
import { livingLandscapes } from "@/data/portfolio";
import { livingLandscapesImage, pageMetadata } from "@/lib/pageMetadata";

// The address to share for Living Landscapes (LinkedIn, messages): it has its own title and picture, then opens the
// project on the Projects page.
export const metadata: Metadata = {
  ...pageMetadata(
    "/projects/living-landscapes/",
    "Living Landscapes | Nikolai Tennant",
    livingLandscapes.description,
    "Living Landscapes, a Mac app by Nikolai Tennant",
    livingLandscapesImage,
  ),
  robots: { index: false, follow: true },
};

export default function LivingLandscapesPage() {
  return (
    <section className="projects-page mx-auto max-w-6xl px-5 sm:px-8">
      <GoTo href="/projects/#living-landscapes" />
      <h1>{livingLandscapes.title}</h1>
      <p className="work-description">{livingLandscapes.description}</p>
      <p className="paper-links"><Link href="/projects/#living-landscapes">See it on the Projects page <ArrowRight size={14} aria-hidden="true" /></Link></p>
    </section>
  );
}
