import { pageMetadata } from "@/lib/pageMetadata";
import Projects from "@/components/Projects";

export const metadata = pageMetadata(
  "/projects/",
  "Projects | Nikolai Tennant",
  "RAG Scholar, the Earendil simulation project, Flow Studio, Premier League forecasts and statistical studies of Los Angeles Airbnb prices and US cities.",
  "Projects by Nikolai Tennant",
);

export default function ProjectsPage() {
  return <Projects />;
}
