import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ChatMessage } from "@/data/ghostNotes";

export default function GhostSources({ references, fallback }: Pick<ChatMessage, "references" | "fallback">) {
  if (!references?.length && !fallback) return null;
  return (
    <span className="ghost-sources">
      {references?.map(link => (
        <Link key={link.href} href={link.href} className="ghost-guide-reference">{link.label} <ArrowRight size={13} aria-hidden="true" /></Link>
      ))}
      {fallback && <small>From the portfolio notes</small>}
    </span>
  );
}
