const { test } = require("node:test");
const assert = require("node:assert/strict");
const { fixtures, chelsea, scores } = require("../src/app/projects/football/forecasts.ts");

test("the fixture download has two chronological 150-match tests and consistent probabilities", () => {
  assert.equal(fixtures.length, 300);
  assert.equal(new Set(fixtures.map(g => [g.day,g.home,g.away].join("|"))).size, 300);
  for (const [i, g] of fixtures.entries()) {
    assert.equal(g.fold, i < 150 ? 1 : 2);
    if (i) assert(g.day >= fixtures[i-1].day);
    const [home, away] = g.score.split("–").map(Number);
    assert.equal(g.actual, home > away ? 0 : home === away ? 1 : 2);
    for (const ps of [g.model, g.fixed, g.market]) {
      assert.equal(ps.length, 3);
      assert(ps.every(p => p > 0 && p < 1));
      assert(Math.abs(ps.reduce((s,p) => s + p, 0) - 1) < 2e-9);
    }
    const margin = g.prices.reduce((s,p) => s + 1 / p, 0);
    g.market.forEach((p, j) => assert(Math.abs(p - 1 / g.prices[j] / margin) < 1e-9));
  }
});

test("the refit reproduces Figure 30 and the two correctly called draws include Chelsea", () => {
  const matrix = Array.from({length: 3}, () => [0,0,0]);
  const misses = [];
  for (const g of fixtures.slice(0, 150)) {
    const pick = g.model.indexOf(Math.max(...g.model));
    matrix[2 - g.actual][2 - pick]++;
    if (g.actual === 1 && pick !== 1) misses.push(g.model[1]);
  }
  assert.deepEqual(matrix, [[34,0,25],[10,2,18],[6,0,55]]);
  assert.equal(misses.length, 28);
  assert.equal((100 * misses.reduce((a,b) => a+b) / misses.length).toFixed(1), "24.3");
  assert.equal(chelsea.fold, 1);
  assert.equal(chelsea.score, "2–2");
  assert.equal(Math.max(...chelsea.model), chelsea.model[1]);
  assert.equal(Math.max(...chelsea.market), chelsea.market[2]);
});

test("the published comparison distinguishes draw error from log loss", () => {
  assert.deepEqual(scores("market"), { brier: "0.1792", loss: "0.9501" });
  assert.deepEqual(scores("model"), { brier: "0.1788", loss: "1.0059" });
  assert.deepEqual(scores("fixed"), { brier: "0.1808", loss: "1.0043" });
  for (const fold of [1, 2]) {
    const games = fixtures.filter(g => g.fold === fold);
    assert(+scores("market", games).loss < +scores("model", games).loss);
    assert.equal(+scores("model", games).brier < +scores("market", games).brier, fold === 1);
  }
});
