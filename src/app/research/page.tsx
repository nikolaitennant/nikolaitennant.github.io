import { manuscriptImage, pageMetadata } from "@/lib/pageMetadata";
import Publications from "@/components/Publications";

export const metadata = pageMetadata(
  "/research/",
  "Research · TimeFlies and SenID | Nikolai Tennant",
  "Nikolai Tennant’s co-first-author TimeFlies paper in Scientific Reports, ongoing work on age prediction in Alzheimer’s-model flies, and SenID research with Anthony Agudelo and Matt Murakami.",
  "TimeFlies and SenID, research by Nikolai Tennant",
  manuscriptImage,
);

export default function ResearchPage() {
  return <Publications />;
}
