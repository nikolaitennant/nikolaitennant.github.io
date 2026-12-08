const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const sample = require("../src/data/readerSample.json");
const phoneTargets = require("../src/data/ragScholarTouches.json");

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

test("the recorded iPhone library and class switcher are reachable from each course and conversation", () => {
  for (const course of ["film", "stats"]) {
    const freshHome = readFileSync(require.resolve("../public/projects/rag-scholar/iphone/" + course + "-homeNew.webp"));
    assert.equal(freshHome.toString("ascii", 8, 12), "WEBP");
    const expected = {
      home: ["classes", "documents", "resume", "new", "chat"],
      documents: ["classes", "tabHome", "mainFile", "otherFile"],
      chat: ["home", "rootHome", "documents", "classes", "expand"],
      excerpt: ["rootHome", "documents", "page"],
      new: ["rootHome", "documents", "readings", "askOwn"],
      drawer: ["film", "stats", "manage", "close"],
      libraryDrawer: ["film", "stats", "manage", "close"],
      themes: ["previewReadingRoom", "previewTheme", "previewCherryGrove", "previewNightCircuit"],
      readingRoom: ["close"], observatory: ["close"], cherryGrove: ["close"], nightCircuit: ["close"],
    };
    for (const [screen, actions] of Object.entries(expected)) {
      const name = course + "-" + screen;
      for (const action of actions) {
        const box = phoneTargets[name]?.[action];
        assert.ok(box, name + " needs a touch target for " + action);
        const [x, y, width, height] = box;
        assert.ok(x >= 0 && y >= 0 && width > 0 && height > 0 && x + width <= 1.0001 && y + height <= 1.0001,
          name + " has an off-screen target for " + action);
      }
    }
  }
});

test("every iPhone walkthrough screen has its native dark appearance", () => {
  const screens = [...Object.keys(phoneTargets), "film-homeNew", "stats-homeNew"];
  for (const name of screens) {
    const bytes = readFileSync(require.resolve("../public/projects/rag-scholar/iphone/dark/" + name + ".webp"));
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", name);
  }
});
