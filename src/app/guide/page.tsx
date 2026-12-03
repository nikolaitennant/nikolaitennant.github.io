import type { Metadata } from "next";
import GhostDemo from "@/components/ghost/GhostDemo";

export const metadata: Metadata = {
  title: "Pip, my portfolio guide | Nikolai Tennant",
  description: "Meet Pip, the interactive guide to Nikolai’s portfolio, and see how it finds answers and takes visitors to his work.",
};

export default function GuidePage() {
  return <GhostDemo />;
}
