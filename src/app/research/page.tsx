import { pageMetadata, timefliesImage } from "@/lib/pageMetadata";
import Publications from "@/components/Publications";

export const metadata = pageMetadata(
  "/research/",
  "Ageing research · TimeFlies, Clocksmith and SenID | Nikolai Tennant",
  "Does a more accurate ageing clock identify more useful genes? Explore my independent research, our TimeFlies study at Brown, Clocksmith and SenID.",
  "Ageing research by Nikolai Tennant",
  timefliesImage,
);

export default function ResearchPage() {
  return <Publications />;
}
