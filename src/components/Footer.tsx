import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { EvervaultCard } from "./ui/evervault-card";

export default function Footer({ closing = false }: { closing?: boolean }) {
  return (
    <footer id="contact" className="portfolio-footer">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-5 text-sm text-muted-foreground sm:px-8">
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="signature-mark"><EvervaultCard text="NT" /></div>
          <span>© {new Date().getFullYear()} Nikolai Tennant</span>
        </div>
        <Link href={closing ? "/" : "/contact/"}>{closing ? "Portfolio home" : "Get in touch"} <ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </footer>
  );
}
