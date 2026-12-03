import type { Metadata } from "next";
import PipGuidePage from "@/components/ghost/PipGuidePage";

export const metadata: Metadata = {
  title: "Pip, my portfolio guide | Nikolai Tennant",
  description: "Meet Pip, the interactive guide to Nikolai’s portfolio, and see how it finds answers and takes visitors to his work.",
};

export default function GuidePage() {
  return <PipGuidePage />;
}
