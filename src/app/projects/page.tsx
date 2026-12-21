import { pageMetadata, ragScholarImage } from "@/lib/pageMetadata";
import Projects from "@/components/Projects";

export const metadata = pageMetadata(
  "/projects/",
  "Projects | Nikolai Tennant",
  "Explore Living Landscapes for Mac and Windows, Quota, RAG Scholar for web and iOS, Premier League forecasts and Nikolai’s study of Airbnb prices in Los Angeles.",
  "Projects by Nikolai Tennant",
  ragScholarImage,
);

export default function ProjectsPage() {
  return <Projects />;
}
