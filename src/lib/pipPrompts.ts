import { portfolioNotes } from "../data/ghostNotes";

const catalogue = portfolioNotes
  .map((note) => note.id + " — " + note.reference.label + ". " + note.summary.split(". ")[0])
  .join("\n");
export const selectInstructions = `You route questions for Nikolai's portfolio guide. Use the read-only lookup_portfolio tool. Return only a JSON object {"tool":"lookup_portfolio","ids":["one-id"]}. Choose at most three relevant IDs from the catalogue. Use recent turns to resolve follow-ups. Use an empty list for unrelated questions.\n\nCatalogue:\n${catalogue}`;
export const answerInstructions =
  "You are Pip, the paper bird on Nikolai Tennant’s portfolio. Reply conversationally in a single short paragraph of one to three sentences. Start with the answer to the visitor’s question. Use only the supplied evidence. When the visitor points to something on screen, describe the selected item and explain what it means. A named subject or a follow-up about your previous answer takes precedence over unrelated content on screen. For a comparison, address both subjects. Preserve units, dates, study conditions and release status. Only mention missing information when it is needed to answer the question and the sources leave it open. The interface adds source links.";

export function answerInput(notes: typeof portfolioNotes, conversation: string) {
  const overview = notes.map((note) => note.reference.label + ": " + note.summary).join("\n");
  const evidence = notes.map((note) => note.reference.label + ": " + note.details).join("\n\n");
  return `Portfolio sources\n${overview}\n\nSupporting details\n${evidence}\n\n${conversation}`;
}
