import { pageMetadata } from "@/lib/pageMetadata";
import About from "@/components/About";

export const metadata = pageMetadata(
  "/about/",
  "About me | Nikolai Tennant",
  "Meet Nikolai, a London-based AI engineer. From studying history at Brown to ageing research, retail machine learning at dunnhumby and building AI at AlphaX (NatureAlpha).",
  "About Nikolai Tennant",
);

export default function AboutPage() {
  return <About />;
}
