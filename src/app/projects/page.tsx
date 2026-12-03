import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects | Nikolai Tennant",
  description: "RAG Scholar, the Earendil simulation project, Flow Studio, Premier League forecasts and statistical studies of Los Angeles Airbnb prices and US cities.",
};

export default function ProjectsPage() {
  return <Projects />;
}
