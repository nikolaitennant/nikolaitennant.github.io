import type { Metadata } from "next";
import { metadata as guideMetadata } from "@/app/guide/page";
import PipGuidePage from "@/components/ghost/PipGuidePage";

export const metadata: Metadata = { ...guideMetadata, robots: { index: false } };

export default PipGuidePage;
