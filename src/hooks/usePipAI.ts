"use client";

import { useCallback } from "react";
import { usePathname } from "next/navigation";
import type { ChatMessage } from "@/data/pipNotes";
import type { ModelStep, PipReply, Turn } from "@/lib/pipAgent";

// Keep existing preview environments working when only the old key is set.
const proxy = process.env.NEXT_PUBLIC_PIP_PROXY_URL
  ?? process.env.NEXT_PUBLIC_GHOST_PROXY_URL
  ?? "https://pip.nikolaitennant.workers.dev";
const endpoint = proxy.replace(/\/+$/, "") + "/api/chat";
const local = /^http:\/\/(?:127\.0\.0\.1|localhost):/.test(proxy);

async function post(body: unknown, signal: AbortSignal) {
  const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal });
  if (!response.ok) throw new Error(response.status === 429 ? "limit" : "unavailable");
  return response.json();
}

export function usePipAI() {
  const pathname = usePathname();
  const requestReply = useCallback(async (question: string, history: ChatMessage[], scope: string | undefined, signal: AbortSignal): Promise<PipReply> => {
    const turn: Turn = { question, page: pathname, scope, history: history.slice(-6).map(({ role, text }) => ({ role, text: text.slice(0, 500) })) };
    if (!local) {
      const reply: PipReply = await post({ action: "turn", ...turn }, signal);
      if (!reply.text?.trim() || !Array.isArray(reply.references) || !Array.isArray(reply.stops)) throw new Error("unavailable");
      return reply;
    }
    const { runPipTurn } = await import("@/lib/pipAgent");
    return runPipTurn(turn, async (step: ModelStep) => {
      const format = step.tools ? '\nYou may call a portfolio tool. Return JSON {"text":"your direct reply","calls":[]} or {"text":"","calls":[{"name":"tool name","arguments":{"ids":["topic"]}}]}. Available tools: ' + JSON.stringify(step.tools) + "\nRequired tool selection: " + JSON.stringify(step.tool_choice) : "";
      const data = await post({ instructions: step.instructions + format, input: step.input }, signal);
      const text = String(data.output_text ?? "").trim();
      if (!step.tools || !text.replace(/^`{3}(?:json)?\s*/i, "").startsWith("{")) return { text, calls: [] };
      const parsed = JSON.parse(text.replace(/^`{3}(?:json)?\s*|\s*`{3}$/gi, ""));
      const calls = Array.isArray(parsed.calls) ? parsed.calls.slice(0, 4).map((call: { name: string; arguments: unknown }) => ({ name: call.name, arguments: typeof call.arguments === "string" ? call.arguments : JSON.stringify(call.arguments) })) : [];
      return { text: typeof parsed.text === "string" ? parsed.text : "", calls };
    });
  }, [pathname]);
  return { requestReply };
}
