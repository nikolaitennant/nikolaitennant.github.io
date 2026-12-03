import { pageMetadata } from "@/lib/pageMetadata";
import PipGuidePage from "@/components/ghost/PipGuidePage";

export const metadata = pageMetadata(
  "/guide/",
  "Pip, my portfolio guide | Nikolai Tennant",
  "Meet Pip, the interactive guide to Nikolai’s portfolio, and see how it finds answers and takes visitors to his work.",
  "Meet Pip, Nikolai Tennant’s portfolio guide",
);

export default function GuidePage() {
  return <PipGuidePage />;
}
