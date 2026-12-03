"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import GhostGuide from "./GhostGuide";

const GhostMain = dynamic(() => import("./GhostMain"), { ssr: false });
const GhostPeek = dynamic(() => import("./GhostPeek"), { ssr: false });

export default function GhostDemo() {
  const [openRequest, setOpenRequest] = useState(0);
  const [showPrototype, setShowPrototype] = useState(false);

  return (
    <>
      <section data-ghost-world className="mx-auto grid max-w-6xl items-center gap-9 px-6 py-12 md:grid-cols-2 md:gap-16 md:px-8 md:py-16">
        <div className="max-w-md space-y-5">
          <Link href="/#pip" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft size={15} aria-hidden="true" /> Back to the homepage
          </Link>
          <h1 className="font-heading text-5xl font-bold tracking-tight">Pip</h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            I built Pip as a small folded-paper bird. Move your cursor or tap to call him over. His language model chooses portfolio sources, answers questions and can take you to the work. You can start a conversation on any page and carry it with you.
          </p>
          <details className="role-workflow">
            <summary>How Pip decides what to do</summary>
            <dl>
              <div><dt>Choose</dt><dd>For an open question, the model can select up to three sources from a catalogue of portfolio topics. A suggested topic goes straight to its notes.</dd></div>
              <div><dt>Read</dt><dd>The selected notes supply the facts and links for the answer. Local search and saved summaries keep the guide usable when the model is offline.</dd></div>
              <div><dt>Act</dt><dd>Ask Pip to take you to the paper or a role and it opens that page. “Show me around” starts a three-stop visit that you control.</dd></div>
            </dl>
          </details>
        </div>
        <GhostGuide />
      </section>
      <details
        className="mx-auto mb-12 max-w-6xl border-y border-border px-6 md:px-8"
        onToggle={event => {
          setShowPrototype(event.currentTarget.open);
          if (!event.currentTarget.open) setOpenRequest(0);
        }}
      >
        <summary className="cursor-pointer py-4 text-sm font-semibold">Try the roaming prototype</summary>
        {showPrototype && (
          <>
            <section id="ghost-prototype" className="relative isolate flex min-h-[34rem] items-center overflow-hidden px-6 py-14 md:px-16">
              <GhostMain openRequest={openRequest} />
              <div className="relative z-10 max-w-md space-y-5">
                <h2 className="font-heading text-4xl font-bold tracking-tight">Roaming Pip</h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  The first version drifts toward the cursor and peeks in from the edge as you scroll.
                </p>
                <button
                  type="button"
                  onClick={() => setOpenRequest(previous => previous + 1)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-secondary"
                >
                  <MessageCircle size={16} aria-hidden="true" /> Talk to Pip
                </button>
              </div>
            </section>
            <section
              id="ghost-peek-demo"
              className="mx-auto min-h-[50svh] max-w-5xl border-t border-border px-6 py-16"
              data-peeks='[{"msg":"I can keep the conversation going here, too.","s":"r","y":"42%"}]'
            >
              <h2 className="font-heading text-2xl font-semibold">Section peeks</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                When Pip peeks in from the edge, tap it to pick up the conversation.
              </p>
            </section>
            <GhostPeek />
          </>
        )}
      </details>
    </>
  );
}
