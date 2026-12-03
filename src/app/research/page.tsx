import type { Metadata } from "next";
import Publications from "@/components/Publications";

export const metadata: Metadata = {
  title: "Research · TimeFlies and SenID | Nikolai Tennant",
  description: "Nikolai Tennant’s co-first-author TimeFlies paper in Scientific Reports, ongoing work on age prediction in Alzheimer’s-model flies, and SenID research with Anthony Agudelo and Matt Murakami.",
};

export default function ResearchPage() {
  return <Publications />;
}
