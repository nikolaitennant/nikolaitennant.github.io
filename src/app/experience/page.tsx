import type { Metadata } from "next";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";

export const metadata: Metadata = {
  title: "Experience | Nikolai Tennant",
  description: "Agentic AI and geospatial validation for AlphaX at NatureAlpha, research engineering at dunnhumby, and research at Brown University.",
};

export default function ExperiencePage() {
  return (
    <>
      <Experience />
      <Education />
      <Skills />
    </>
  );
}
