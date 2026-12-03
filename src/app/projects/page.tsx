import { pageMetadata, ragScholarImage } from "@/lib/pageMetadata";
import Projects from "@/components/Projects";

export const metadata = pageMetadata(
  "/projects/",
  "Projects | Nikolai Tennant",
  "RAG Scholar uses document retrieval and citations to tackle AI hallucinations. Explore the iOS app, Premier League forecasts and statistical studies of Los Angeles Airbnb prices and US cities.",
  "Projects by Nikolai Tennant",
  ragScholarImage,
);

export default function ProjectsPage() {
  return <Projects />;
}
