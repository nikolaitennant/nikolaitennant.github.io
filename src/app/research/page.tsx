import { pageMetadata, timefliesImage } from "@/lib/pageMetadata";
import Publications from "@/components/Publications";

export const metadata = pageMetadata(
  "/research/",
  "Ageing research · Clocksmith, TimeFlies and SenID | Nikolai Tennant",
  "Explore Nikolai Tennant’s work on ageing, from SenID microscopy and the TimeFlies paper in Scientific Reports to Clocksmith, research software in development.",
  "Ageing research by Nikolai Tennant",
  timefliesImage,
);

export default function ResearchPage() {
  return <Publications />;
}
