import { readFileSync } from "node:fs";
import { join } from "node:path";

// One data source for the download, the player and the published scores.
// scripts/football/refit.py writes exactly 19 fields with no quoted values.
const csv = readFileSync(join(process.cwd(), "public/projects/football/match-forecasts.csv"), "utf8");
export const fixtures = csv.trim().split(/\r?\n/).slice(1).map((row, id) => {
  const fields = row.split(",");
  if (fields.length !== 19 || row.includes('"')) throw new Error("Unexpected forecast row " + id);
  const [fold, day, home, away, homeGoals, awayGoals, result] = fields;
  const probabilities = fields.slice(7).map(Number);
  const date = new Date(day + "T12:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
  return {
    id, fold: Number(fold), date, day, home, away, score: homeGoals + "–" + awayGoals,
    actual: ["Home", "Draw", "Away"].indexOf(result), prices: probabilities.slice(0, 3),
    model: probabilities.slice(3, 6), market: probabilities.slice(6, 9), fixed: probabilities.slice(9),
  };
});
export type Fixture = typeof fixtures[number];
export const chelsea = fixtures.find(f => f.home === "Chelsea" && f.away === "Liverpool" && f.day === "2022-01-02")!;

export function scores(key: "market" | "model" | "fixed", matches = fixtures) {
  let drawError = 0, logLoss = 0;
  for (const match of matches) {
    drawError += (match[key][1] - Number(match.actual === 1)) ** 2;
    logLoss -= Math.log(match[key][match.actual]);
  }
  return { brier: (drawError / matches.length).toFixed(4), loss: (logLoss / matches.length).toFixed(4) };
}
