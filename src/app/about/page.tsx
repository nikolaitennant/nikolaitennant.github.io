import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About me | Nikolai Tennant",
  description: "Meet Nikolai, a London-based AI engineer. From studying history at Brown to ageing research, retail machine learning at dunnhumby and building AI at NatureAlpha.",
};

export default function AboutPage() {
  return <About />;
}
