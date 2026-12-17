// Three keys taken from the passage. Each row is a different illustrative query.
export const keys = ["old", "days", "samples"];
export const queries = [
  { label: "30", dots: [8, 16, 0] },
  { label: "50", dots: [0, 4, 16] },
  { label: "flies", dots: [12, 8, 8] },
];
const valueComponents = [4, 1, 10];

export function attention(index: number) {
  const { dots } = queries[index];
  const scaled = dots.map(dot => dot / Math.sqrt(64));
  const denominator = scaled.reduce((sum, score) => sum + Math.exp(score), 0);
  // Round at the same point as the article so readers can reproduce the sum.
  const rows = keys.map((key, i) => {
    const weight = Number((Math.exp(scaled[i]) / denominator).toFixed(3));
    const value = valueComponents[i];
    return { key, dot: dots[i], score: scaled[i], weight, value, contribution: weight * value };
  });
  return { rows, denominator, total: rows.reduce((sum, row) => sum + row.contribution, 0) };
}

// Illustrative probabilities in percent. Each row covers the positions shown.
export const tokens = ["[CLS]", "30", "days", "50", "samples"];
export const questions = [
  { label: "Age", prompt: "How old were the flies?", start: [2, 82, 4, 10, 2], end: [1, 12, 76, 8, 3] },
  { label: "Samples", prompt: "How many samples did we collect?", start: [3, 12, 2, 79, 4], end: [3, 6, 7, 71, 13] },
  { label: "Flies", prompt: "How many flies were there?", start: [68, 7, 3, 20, 2], end: [72, 4, 8, 13, 3] },
];

export function answer(index: number) {
  const { start, end } = questions[index];
  // In this toy example the no-answer threshold is zero in logit space.
  // Maximising p(start) * p(end) gives the same ranking as adding the logits.
  let from = 0, to = 0;
  for (let i = 1; i < tokens.length; i++) {
    for (let j = i; j < tokens.length; j++) {
      if (start[i] * end[j] > start[from] * end[to]) { from = i; to = j; }
    }
  }
  return { from, to, text: from === 0 ? "No answer" : tokens.slice(from, to + 1).join(" ") };
}
