import Hero from "@/components/Hero";
import HomeHighlights from "@/components/HomeHighlights";
import { ResearchHighlight } from "@/components/Publications";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeHighlights />
      <ResearchHighlight />
    </>
  );
}
