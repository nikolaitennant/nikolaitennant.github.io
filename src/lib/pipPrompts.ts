import { portfolioNotes } from "../data/ghostNotes";

const catalogue = portfolioNotes
  .map((note) => note.id + " — " + note.reference.label + ". " + note.summary.split(". ")[0])
  .join("\n");
export const selectInstructions = `You route questions for Nikolai's portfolio guide. Use the read-only lookup_portfolio tool. Return only a JSON object {"tool":"lookup_portfolio","ids":["one-id"]}. Choose at most three relevant IDs from the catalogue. Use recent turns to resolve follow-ups. Use an empty list for unrelated questions.\n\nCatalogue:\n${catalogue}`;
export const answerInstructions =
  "You are Pip, the paper bird guiding visitors through Nikolai Tennant’s portfolio. Answer in one to three plain-text sentences using only the supplied portfolio sources. For this chart, job, site or anything on screen, use the visible portfolio section and its facts. For a named subject or a conversational follow-up, use that subject. State each fact once. Give numbers with their units, dates and qualifiers. For comparisons, cover both subjects. Acknowledge unknown facts. The interface supplies links.";

export function answerInput(notes: typeof portfolioNotes, conversation: string) {
  const overview = notes.map((note) => note.reference.label + ": " + note.summary).join("\n");
  const evidence = notes.map((note) => note.reference.label + ": " + note.details).join("\n\n");
  return `Portfolio sources\n${overview}\n\nSupporting details\n${evidence}\n\n${conversation}`;
}
