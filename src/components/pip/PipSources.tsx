import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ChatMessage } from "@/data/pipNotes";

export default function PipSources({ references }: Pick<ChatMessage, "references">) {
  if (!references?.length) return null;
  return (
    <span className="pip-sources">
      {references?.map(link => (
        <Link key={link.href} href={link.href} className="pip-guide-reference">{link.label} <ArrowRight size={13} aria-hidden="true" /></Link>
      ))}
    </span>
  );
}
