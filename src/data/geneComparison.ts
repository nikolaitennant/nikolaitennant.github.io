// Invented observations shared by every scenario. The trend in each group
// belongs to the gene, independently of the model that selected it.
export const trends = {
  A: [1, 1], B: [-1, -1], C: [1, -1], D: [-1, 1], E: [1, 1], F: [-1, -1],
} as const;
type Gene = keyof typeof trends;
export const models = ["Neural network", "Linear model"] as const;
export const inputs = ["Raw counts", "Log-normalised"] as const;
const scenarios: Record<typeof models[number], Record<typeof inputs[number], { correct: number; ranking: Gene[] }>> = {
  "Neural network": {
    "Raw counts": { correct: 18, ranking: ["C", "A", "D", "B"] },
    "Log-normalised": { correct: 18, ranking: ["B", "E", "A", "D"] },
  },
  "Linear model": {
    "Raw counts": { correct: 17, ranking: ["A", "B", "F", "E"] },
    "Log-normalised": { correct: 16, ranking: ["F", "B", "C", "A"] },
  },
};

export function geneComparison(model: typeof models[number], input: typeof inputs[number]) {
  const { correct, ranking } = scenarios[model][input];
  const repeated = ranking.filter(gene => trends[gene][0] === trends[gene][1]).length;
  return { correct, ranking, repeated, accuracy: correct * 5 };
}

export const simulatedComparisons = models.flatMap(model => inputs.map(input => {
  const { ranking, repeated, accuracy } = geneComparison(model, input);
  return `${model}, ${input}: ${accuracy}% accuracy, genes ${ranking.join(", ")}, ${repeated} of 4 trends match.`;
})).join(" ");
