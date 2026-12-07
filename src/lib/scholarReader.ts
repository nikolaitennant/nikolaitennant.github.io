import sample from "@/data/readerSample.json";

type ReaderModule = {
  memory: WebAssembly.Memory;
  __heap_base: WebAssembly.Global;
  rank_page(query: number, queryLength: number, page: number, pageLength: number): number;
  open_question(index: number): void;
  open_library(): void;
  open_page(document: number, page: number, question: number, citation: number): void;
  turn_page(step: number, count: number): void;
  reader_back(): void;
  screen_kind(): number;
  screen_item(): number;
  screen_page(): number;
  screen_question(): number;
  screen_citation(): number;
};

export type ReaderScreen = { kind: "home" } | { kind: "library" } | { kind: "answer"; index: number } | { kind: "page"; doc: string; page: number; quote?: string };

export async function loadScholarReader() {
  const response = await fetch("/projects/rag-scholar/page-search.wasm");
  if (!response.ok) throw new Error("The iPhone demo could not be loaded");
  const { instance } = await WebAssembly.instantiate(await response.arrayBuffer());
  const core = instance.exports as unknown as ReaderModule;
  const base = Number(core.__heap_base.value);
  const encoder = new TextEncoder();
  const encode = (text: string) => encoder.encode(text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " "));

  function screen(): ReaderScreen {
    const item = core.screen_item();
    switch (core.screen_kind()) {
      case 1: return { kind: "answer", index: item };
      case 2: return { kind: "library" };
      case 3: return {
        kind: "page", doc: sample.readings[item].id, page: core.screen_page(),
        quote: sample.questions[core.screen_question()]?.citations[core.screen_citation()]?.quote,
      };
      default: return { kind: "home" };
    }
  }

  return {
    screen,
    back: core.reader_back,
    library: core.open_library,
    question: core.open_question,
    turnPage: core.turn_page,
    page(id: string, page: number, question = -1, citation = -1) {
      core.open_page(sample.readings.findIndex(doc => doc.id === id), page, question, citation);
    },
    rank(query: string, page: string) {
      const q = encode(query), p = encode(page);
      const size = base + q.length + p.length;
      if (size > core.memory.buffer.byteLength) core.memory.grow(Math.ceil((size - core.memory.buffer.byteLength) / 65536));
      const bytes = new Uint8Array(core.memory.buffer);
      bytes.set(q, base);
      bytes.set(p, base + q.length);
      return core.rank_page(base, q.length, base + q.length, p.length);
    },
  };
}
