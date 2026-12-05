import { pageMetadata, timefliesImage } from "@/lib/pageMetadata";
import Publications from "@/components/Publications";

export const metadata = pageMetadata(
  "/research/",
  "Research · TimeFlies and SenID | Nikolai Tennant",
  "Read Nikolai Tennant’s TimeFlies paper in Scientific Reports, explore the SenID MSc study, and follow ongoing work on Alzheimer’s-model flies and a proposed ageing-clock benchmark.",
  "TimeFlies and SenID, research by Nikolai Tennant",
  timefliesImage,
);

export default function ResearchPage() {
  return <Publications />;
}
