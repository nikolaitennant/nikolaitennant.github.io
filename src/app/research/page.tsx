import { pageMetadata, timefliesImage } from "@/lib/pageMetadata";
import Publications from "@/components/Publications";

export const metadata = pageMetadata(
  "/research/",
  "Ageing research · Clocksmith, TimeFlies and SenID | Nikolai Tennant",
  "Explore TimeFlies, the single-cell ageing clock published in Scientific Reports, and Clocksmith, a Python package in development for building and testing ageing clocks.",
  "Ageing research by Nikolai Tennant",
  timefliesImage,
);

export default function ResearchPage() {
  return <Publications />;
}
