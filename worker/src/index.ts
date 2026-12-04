import { notesForQuestion, portfolioNotes, type ChatMessage } from "../../src/data/ghostNotes";
import { selectInstructions, answerInstructions, answerInput, lookupTool, usableAnswer } from "../../src/lib/pipPrompts";
import { asksAboutView, pipView, registerGlobeCells, viewLine, withViewSource, type GlobeCell } from "../../src/data/pipViews";
import { mediaById } from "../../src/data/pipMedia";
import globe from "../../public/portfolio-globe.json";
import { runPipTurn, type ModelStep, type ToolCall } from "../../src/lib/pipAgent";
import { limits } from "./limits";
export { PipUsage } from "./limits";

interface Env {
  OPENAI_API_KEY?: string;
  PIP_USAGE?: {
    idFromName(name: string): unknown;
    get(id: unknown): { fetch(req: Request): Promise<Response> };
  };
}
const origins = new Set([
  "https://nikolaitennant.github.io",
  "https://nikolaitennant.com",
  "https://www.nikolaitennant.com",
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
]);
const encoder = new TextEncoder();
const maxRequestBytes = 16000;
registerGlobeCells(globe.coverage as GlobeCell[]);

async function readBody(request: Request): Promise<unknown> {
  if (!request.body || Number(request.headers.get("content-length") ?? 0) > maxRequestBytes)
    throw new Error();
  const reader = request.body.getReader(),
    decoder = new TextDecoder();
  let length = 0,
    text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > maxRequestBytes) {
      await reader.cancel();
      throw new Error();
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

function prepare(raw: unknown) {
  if (!raw || typeof raw !== "object") return;
  const data = raw as Record<string, unknown>;
  // The previous portfolio sent a single input string. Treat it as a visitor
  // question and supply our own sources and instructions for that version too.
  const legacy = data.action === undefined && typeof data.input === "string";
  const q = legacy
    ? (data.input as string)
        .split(/(?:Latest question:|User:)/i)
        .pop()
        ?.trim()
        .slice(0, 500)
    : data.question;
  if (typeof q !== "string" || !q.trim() || q.length > 500) return;
  const action = legacy ? "answer" : data.action;
  if (action !== "turn" && action !== "select" && action !== "answer") return;
  const history: ChatMessage[] = [];
  if (data.history !== undefined) {
    if (!Array.isArray(data.history) || data.history.length > 6) return;
    for (const h of data.history) {
      if (!h || (h.role !== "user" && h.role !== "ai") || typeof h.text !== "string" || h.text.length > 500)
        return;
      history.push({ role: h.role, text: h.text });
    }
  }
  const page = typeof data.page === "string" && /^\/[\w/#-]{0,100}$/.test(data.page) ? data.page : "/";
  const thread = history.map((h) => h.role + ": " + h.text).join("\n");
  const view = pipView(data.scope);
  if (action === "turn") return { turn: { question: q.trim(), history, scope: typeof data.scope === "string" ? data.scope : undefined, page } };
  const context = `Portfolio page: ${page}\n${asksAboutView(q) ? viewLine(view) : ""}${thread ? "Recent conversation:\n" + thread + "\n" : ""}Latest question: ${q.trim()}`;
  if (action === "select")
    return { instructions: selectInstructions, input: context, tools: [lookupTool], tool_choice: { type: "function", name: lookupTool.name }, parallel_tool_calls: false, max_output_tokens: 220 };
  const ids = data.ids ?? [];
  if (
    !Array.isArray(ids) ||
    ids.length > 3 ||
    ids.some((id) => typeof id !== "string" || !portfolioNotes.some((n) => n.id === id))
  )
    return;
  const sources = ids.length
    ? Array.from(new Set(ids)).flatMap((id) => portfolioNotes.filter((n) => n.id === id))
    : notesForQuestion(q, history).slice(0, 3);
  return {
    instructions: answerInstructions,
    input: answerInput(withViewSource(sources, view, q), context, mediaById(data.visual)),
    max_output_tokens: limits.outputTokens,
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") ?? "";
    if (!origins.has(origin)) return new Response(null, { status: 403 });
    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      Vary: "Origin",
      "Cache-Control": "no-store",
    };
    const status = (code: number, extra: Record<string, string> = {}) =>
      new Response(null, { status: code, headers: { ...headers, ...extra } });
    if (new URL(request.url).pathname !== "/api/chat") return status(404);
    if (request.method === "OPTIONS") return status(204);
    if (request.method !== "POST") return status(405);
    if (!request.headers.get("content-type")?.startsWith("application/json")) return status(415);
    let raw: unknown;
    try {
      raw = await readBody(request);
    } catch {
      return status(400);
    }
    const prompt = prepare(raw);
    if (!prompt) return status(400);
    if (!env.OPENAI_API_KEY || !env.PIP_USAGE) return status(503);
    const ip = request.headers.get("CF-Connecting-IP");
    if (!ip) return status(503);
    try {
      const key = await crypto.subtle.digest(
        "SHA-256",
        encoder.encode(new Date().toISOString().slice(0, 10) + "/" + ip),
      );
      const visitor = Array.from(new Uint8Array(key), (v) => v.toString(16).padStart(2, "0")).join("");
      const ledger = env.PIP_USAGE.get(env.PIP_USAGE.idFromName("portfolio-usage-v1"));
      async function generate(step: ModelStep) {
        if (request.signal.aborted) throw status(499);
        const { imageId, ...parameters } = step;
        const image = mediaById(imageId);
        const input = image ? [{ role: "user", content: [
          { type: "input_text", text: step.input },
          { type: "input_image", image_url: "https://nikolaitennant.com" + image.src, detail: "low" },
        ] }] : step.input;
        const payload = JSON.stringify({ ...parameters, input, model: "gpt-6-luna", store: false, text: { verbosity: "low" }, reasoning: { effort: "none" } });
        if (encoder.encode(payload).length > limits.inputBytes) throw status(413);
        const reservation = await ledger.fetch(new Request("https://usage/reserve", {
          method: "POST", headers: { "X-Pip-Visitor": visitor },
        }));
        if (reservation.status === 429) throw status(429, { "Retry-After": reservation.headers.get("Retry-After") ?? "600" });
        if (reservation.status !== 204) throw status(503);
        const upstream = await fetch("https://api.openai.com/v1/responses", {
          method: "POST", headers: { Authorization: "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" },
          body: payload,
          signal: AbortSignal.timeout(15000),
        });
        if (!upstream.ok) {
          console.warn("Pip provider unavailable", { status: upstream.status });
          throw status(503);
        }
        const data = await upstream.json() as { status?: string; output?: { type: string; name?: string; arguments?: string; content?: { type: string; text?: string }[] }[] };
        if (data.status === "incomplete" || !Array.isArray(data.output)) throw status(503);
        const calls: ToolCall[] = data.output.flatMap(item => item.type === "function_call" && item.name && item.arguments ? [{ name: item.name, arguments: item.arguments }] : []);
        const text = data.output.filter(item => item.type === "message").flatMap(item => item.content ?? [])
          .filter(part => part.type === "output_text").map(part => part.text).join("\n").trim().slice(0, 2400);
        return { calls, text };
      }
      if (prompt.turn) return Response.json(await runPipTurn(prompt.turn, generate), { headers });
      // Cached versions of the site used separate source selection and answer requests.
      const result = await generate(prompt as ModelStep);
      let text = usableAnswer(result.text);
      if (prompt.tools) {
        const call = result.calls.find(item => item.name === lookupTool.name);
        if (!call) return status(503);
        const args = JSON.parse(call.arguments);
        if (!Array.isArray(args.ids) || args.ids.length > 3 || args.ids.some((id: unknown) => !portfolioNotes.some(note => note.id === id))) return status(503);
        text = JSON.stringify({ tool: lookupTool.name, ids: args.ids, visual: mediaById(args.visual)?.id ?? null });
      }
      if (!text) return status(503);
      return Response.json({ output_text: text, output: [{ type: "message", content: [{ type: "output_text", text }] }] }, { headers });
    } catch (error) {
      if (error instanceof Response) return error;
      return status(503);
    }
  },
};
