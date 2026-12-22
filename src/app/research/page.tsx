import { pageMetadata, timefliesImage } from "@/lib/pageMetadata";
import Publications from "@/components/Publications";

export const metadata = pageMetadata(
  "/research/",
  "Ageing research · TimeFlies, Clocksmith and SenID | Nikolai Tennant",
  "I study the biology of ageing. Can the molecular changes that help us predict an organism’s age also help explain why it ages?",
  "Ageing research by Nikolai Tennant",
  timefliesImage,
);

export default function ResearchPage() {
  return <Publications />;
}
