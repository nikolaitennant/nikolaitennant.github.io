const { test } = require("node:test");
const assert = require("node:assert/strict");
const { answer, attention, questions, queries, tokens } = require("../src/app/blog/bert-figures/example.ts");

test("the attention diagram reproduces the rounded arithmetic in the BERT walkthrough", () => {
  const { rows, total } = attention(0);
  assert.deepEqual(rows.map(row => row.score), [1, 2, 0]);
  assert.deepEqual(rows.map(row => row.weight), [0.245, 0.665, 0.090]);
  assert.equal(total.toFixed(3), "2.545");
  assert.ok(rows[2].weight < rows[1].weight && rows[2].contribution > rows[1].contribution);
});

test("switching the attention query changes the mix and keeps the values fixed", () => {
  const results = queries.map((_,i) => attention(i));
  for (const { rows } of results) {
    assert.deepEqual(rows.map(row => row.value), [4, 1, 10]);
    assert.equal(rows.reduce((sum, row) => sum + row.weight, 0).toFixed(3), "1.000");
  }
  assert.equal(new Set(results.map(result => result.total)).size, queries.length);
});

test("span scores select a phrase, a single token and an empty answer", () => {
  for (const { start, end } of questions) {
    for (const distribution of [start, end]) {
      assert.equal(distribution.length, tokens.length);
      assert.equal(distribution.reduce((sum, n) => sum + n), 100);
    }
  }
  assert.deepEqual(answer(0), { from: 1, to: 2, text: "30 days" });
  assert.deepEqual(answer(1), { from: 3, to: 3, text: "50" });
  assert.deepEqual(answer(2), { from: 0, to: 0, text: "No answer" });
});
