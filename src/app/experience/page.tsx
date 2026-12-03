import { pageMetadata } from "@/lib/pageMetadata";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";

export const metadata = pageMetadata(
  "/experience/",
  "Experience | Nikolai Tennant",
  "How Nikolai builds multi-agent systems for company and facility discovery at NatureAlpha, his two research engineering roles at dunnhumby, and his work at Brown.",
  "Nikolai Tennant’s experience",
);

export default function ExperiencePage() {
  return (
    <>
      <Experience />
      <Education />
      <Skills />
    </>
  );
}
