const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const sample = require("../src/data/readerSample.json");

function freshReader() {
  const binary = readFileSync(require.resolve("../public/projects/rag-scholar/page-search.wasm"));
  return new WebAssembly.Instance(new WebAssembly.Module(binary)).exports;
}

test("every recorded citation opens the correct page and returns to its question", () => {
  const r = freshReader();
  for (const [q, question] of sample.questions.entries()) {
    r.open_question(q);
    for (const [i, cite] of question.citations.entries()) {
      const doc = sample.readings.findIndex(d => d.id === cite.doc);
      r.open_page(doc, cite.page, q, i);
      assert.equal(r.screen_kind(), 3);
      assert.equal(r.screen_item(), doc);
      assert.equal(r.screen_page(), cite.page);
      assert.equal(r.screen_question(), q);
      assert.equal(r.screen_citation(), i);
      assert.ok(sample.readings[doc].pages[cite.page - 1].includes(cite.quote));
      r.reader_back();
      assert.equal(r.screen_kind(), 1);
      assert.equal(r.screen_item(), q);
    }
    r.reader_back();
    assert.equal(r.screen_kind(), 0);
  }
});

test("browsing a document respects page boundaries and preserves the library", () => {
  const r = freshReader();
  r.open_library();
  r.open_page(1, 1, -1, -1);
  for (const [step, expected] of [[-1, 1], [1, 2], [1, 2], [-1, 1]]) {
    r.turn_page(step, 2);
    assert.equal(r.screen_page(), expected);
  }
  r.reader_back();
  assert.equal(r.screen_kind(), 2);
});

test("Swift search ranks distinct matching words, including an unmatched query", () => {
  const r = freshReader();
  const memory = new Uint8Array(r.memory.buffer);
  const base = Number(r.__heap_base.value);
  for (const [query, expected] of [["six duplicates", 2], ["six six", 1], ["xyz", 0]]) {
    const page = sample.readings.find(d => d.id === "audit").pages[0].toLowerCase();
    memory.set(Buffer.from(query), base);
    memory.set(Buffer.from(page), base + query.length);
    assert.equal(r.rank_page(base, query.length, base + query.length, page.length), expected);
  }
});
