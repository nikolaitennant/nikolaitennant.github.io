"use client";

import { useCallback } from "react";
import { usePathname } from "next/navigation";
import { personalInfo } from "@/data/portfolio";
import { notesForQuestion, portfolioNotes, type ChatMessage } from "@/data/ghostNotes";
import { asksAboutView, pipView, viewLine, withViewSource } from "@/data/pipViews";
import { visiblePipView } from "@/lib/visiblePipView";

import { selectInstructions, answerInstructions, answerInput } from "@/lib/pipPrompts";

export type { ChatMessage } from "@/data/ghostNotes";

const PROXY_URL = process.env.NEXT_PUBLIC_GHOST_PROXY_URL ?? "https://ghost-ai-proxy.nikolaitennant.workers.dev";

function readReply(data: unknown): string {
  if (!data || typeof data !== "object") return "";
  const reply = data as {
    status?: string;
    output_text?: unknown;
    output?: { type: string; content?: { type: string; text?: string }[] }[];
  };
  if (reply.status === "incomplete") return "";
  if (typeof reply.output_text === "string" && reply.output_text.trim()) return reply.output_text.trim();
  if (!Array.isArray(reply.output)) return "";

  return reply.output
    .filter(item => item.type === "message")
    .flatMap(item => item.content ?? [])
    .filter(part => part.type === "output_text" && typeof part.text === "string")
    .map(part => part.text)
    .join("\n")
    .trim();
}

type ReplyOptions = { selectSources?: boolean; visit?: boolean; viewId?: string; onActivity?: (message: string) => void };

type ModelRequest = { action: "select" | "answer"; question: string; page: string; scope?: string; history: { role: string; text: string }[]; ids?: string[] };

async function modelText(instructions: string, input: string, ticket: ModelRequest) {
  const response = await fetch(PROXY_URL.replace(/\/+$/, "") + "/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(/^http:\/\/(?:127\.0\.0\.1|localhost):/.test(PROXY_URL) ? { instructions, input } : ticket),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error("Pip model unavailable");
  return readReply(await response.json());
}

function readSelection(raw: string) {
  try {
    const selection = JSON.parse(raw.trim().replace(/^\x60\x60\x60(?:json)?\s*|\s*\x60\x60\x60$/gi, ""));
    if (selection?.tool !== "lookup_portfolio" || !Array.isArray(selection.ids)) return undefined;
    const ids = Array.from(new Set(selection.ids)).slice(0, 3);
    const notes = ids.flatMap(id => portfolioNotes.filter(note => note.id === id));
    return ids.length && !notes.length ? undefined : notes;
  } catch { return undefined; }
}

export function useGhostAI() {
  const pathname = usePathname();
  const requestReply = useCallback(async (question: string, history: ChatMessage[] = [], options: ReplyOptions = {}) => {
    const scope = options.viewId ?? visiblePipView();
    const view = pipView(scope);
    const referring = Boolean(view && asksAboutView(question));
    let notes = withViewSource(notesForQuestion(question, history), view, question);
    const namesOneSubject = notes.length === 1 && notes[0].match.test(question)
      && /\b(?:naturealpha|alphax|dunnhumby|time\s?flies|senid|rag\s?scholar|earendil|flow studio)\b/i.test(question)
      && !/\b(?:compare|relate|difference|different|both|other|than|versus|vs)\b/i.test(question);
    const previous = history.slice(-6).map(message => message.role + ": " + message.text.slice(0, 500)).join("\n");
    const page = pathname + window.location.hash;
    const context = { question, page, scope, history: history.slice(-6).map(({ role, text }) => ({ role, text: text.slice(0, 500) })) };
    const input = `Page being viewed: ${page}\n${viewLine(view)}${previous ? "Recent conversation:\n" + previous + "\n\n" : ""}Latest question: ${question}`;
    let text = "";
    let fallback = false;

    try {
      if (PROXY_URL && options.selectSources && !referring && !namesOneSubject) {
        options.onActivity?.("Choosing portfolio sources…");
        const selection = readSelection(await modelText(selectInstructions, input, { ...context, action: "select" }));
        if (selection) notes = selection;
      }
      if (!options.visit && PROXY_URL && (notes.length || !options.selectSources)) {
        options.onActivity?.("Writing an answer from the portfolio…");
        const sources = notes.slice(0, 3);
        text = await modelText(answerInstructions, answerInput(sources, input), { ...context, action: "answer", ids: sources.map(note => note.id) });
      }
    } catch { fallback = true; }

    const links = notes.map(note => referring && note.id === view?.noteId && view.link ? view.link : note.reference);
    const references = Array.from(new Map(links.map(link => [link.href, link])).values());
    if (options.visit && references.length) {
      text = "I’ll take you there. You can come back to this conversation afterwards.";
    } else if (!text) {
      fallback = true;
      text = referring && view?.fact ? view.fact : notes.length ? notes.slice(0, 2).map(note => note.summary).join(" ")
        : `I can help with ${personalInfo.name}’s experience, education, research and projects. Which would you like to explore?`;
    }
    return { text, references, sourceIds: notes.map(note => note.id), fallback };
  }, [pathname]);
  return { requestReply };
}
