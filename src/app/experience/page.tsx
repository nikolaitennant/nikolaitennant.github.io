import { pageMetadata } from "@/lib/pageMetadata";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";

export const metadata = pageMetadata(
  "/experience/",
  "Experience | Nikolai Tennant",
  "Nikolai’s path from history and data science at Brown to retail research at dunnhumby and production AI engineering at AlphaX (NatureAlpha).",
  "Nikolai Tennant’s experience",
);

export default function ExperiencePage() {
  return (
    <>
      <Experience />
      <Skills />
    </>
  );
}
