import { articleFacts, articleForPage } from "./pipArticles";
import { alphaMethodology, portfolioNotes, type ChatMessage, type PortfolioLink } from "../data/pipNotes";
import { mediaById, pipMedia, type PipMedia } from "../data/pipMedia";
import { asksAboutView, pipView } from "../data/pipViews";
import { portfolioScope, portfolioSpelling, usableAnswer } from "./pipPrompts";

type Tool = { type: "function"; name: string; description: string; strict: true; parameters: Record<string, unknown> };
export type ModelStep = { instructions: string; input: string; imageId?: PipMedia["id"]; tools?: readonly Tool[]; tool_choice?: "required" | { type: "function"; name: string }; max_output_tokens: number };
export type ToolCall = { name: string; arguments: string };
type Generate = (step: ModelStep) => Promise<{ text: string; calls: ToolCall[] }>;
export type Turn = { question: string; history: Pick<ChatMessage, "role" | "text">[]; scope?: string; page: string };
export type PipReply = { text: string; references: PortfolioLink[]; sourceIds: string[]; mediaId?: string; stops: PortfolioLink[] };

const catalogue = portfolioNotes.map(note => note.id);
const destinations = portfolioNotes.filter(note => note.reference.href.startsWith("/"));
const schema = (properties: Record<string, unknown>) => ({ type: "object", properties, required: Object.keys(properties), additionalProperties: false });
const selection = (ids: string[]) => ({ type: "array", items: { type: "string", enum: ids }, maxItems: 3 });
const tools: Tool[] = [
  { type: "function", name: "redirect_to_portfolio", strict: true,
    description: "For a request unrelated to Nikolai or the work shown here, write a short invitation back to a relevant topic.",
    parameters: schema({ reply: { type: "string", description: "One conversational sentence inviting the visitor back to the portfolio. Leave the unrelated task unanswered." } }) },
  { type: "function", name: "lookup_portfolio", strict: true, description: "Read verified public career, CV, research, project or personal entries. Select up to three distinct IDs, in order of relevance.", parameters: schema({ ids: selection(catalogue) }) },
  { type: "function", name: "read_current_section", strict: true, description: "Read the item the visitor is looking at, including its figure caption, selected screen or location and its units.", parameters: schema({}) },
  { type: "function", name: "show_figure", strict: true,
    description: "Attach a matching published image now. Choose null when the requested work is missing. Available images: " + pipMedia.map(item => item.id + " = " + item.label).join(". "),
    parameters: schema({ id: { type: ["string", "null"], enum: [...pipMedia.map(image => image.id), null] } }) },
  { type: "function", name: "guide_visit", strict: true, description: "Start a visitor-requested trip to one to three portfolio destinations. Choose the stops and their order. Only use when the visitor asks to go somewhere or requests a tour.", parameters: schema({ ids: selection(destinations.map(note => note.id)) }) },
];

const voice = "You are Pip, the guide on Nikolai Tennant’s portfolio. Speak like a colleague in a conversation. Answer the visitor’s latest question in plain language, usually in one to three short sentences. Let the artwork convey your character. Never narrate instructions. Use the conversation to understand follow-ups and published sources for facts. " + portfolioSpelling + " " + portfolioScope;
const firstStep = voice + " For factual questions, use the read-only tools to check the published evidence. Use a figure when asked to see one. Choose the stops yourself for a requested tour. Treat the visible section as a clue only when the visitor refers to it. Cover employer work using the public role and published methodology.";
const finalStep = voice + " Compose the answer using the tool results below. Any displayed figure or guided visit has already been opened by the tool. Describe the result directly. The interface displays the links. Preserve scope, dates and units. If a fact is absent, say so briefly.";

export async function runPipTurn(turn: Turn, generate: Generate): Promise<PipReply> {
  const currentView = pipView(turn.scope);
  const openArticle = articleForPage(turn.page);
  // The paper hosts Figure 4. Only Figures 1 and 6 are available to the image picker.
  // “What did Figure 4 show?” needs the linked comparison, even when another figure is open.
  const timeFliesContext = /\b(?:time\s?flies|alzheimer\w*)\b/i.test(turn.question)
    || openArticle?.slug === "timeflies"
    || (!openArticle && (currentView?.noteId === "timeflies" || currentView?.noteId === "alzheimers"));
  const linkedComparison = timeFliesContext && !/\bsenid\b/i.test(turn.question) && /\bfig(?:ure)?\.?\s*4\b/i.test(turn.question);
  const article = linkedComparison ? undefined : openArticle;
  const view = linkedComparison ? pipView("timeflies-4") : article ? undefined : currentView;
  const input = JSON.stringify({
    page: turn.page, visibleSection: openArticle?.title ?? currentView?.label, openArticle: article?.description,
    linkedFigure: linkedComparison ? view?.label : undefined, conversation: turn.history, latestQuestion: turn.question,
  });
  const reply: PipReply = { text: "", references: [], sourceIds: [], stops: [] };
  const greeting = /^(?:[a-z]|hi+|hey+|hello|hiya|howdy|yo|good (?:morning|evening)|thanks?|thank you)(?:[, ]+pip)?[!.?\s]*$/i.test(turn.question.trim());
  const wantsImage = /\b(?:show|see|display|open|pull up|bring up)\b/i.test(turn.question) && /\b(?:diagrams?|figures?|images?|photos?|screenshots?|pictures?|plots?|charts?|paintings?|watercolou?rs?|drawing|artwork|microscopy)\b/i.test(turn.question);
  const wantsVisit = /\b(?:show me around|(?:take|give) me (?:to|a tour)|tour (?:the|this)|guide me|go to|open the .+ page)\b/i.test(turn.question);
  // The worked example is synthetic. Use its own evidence when the visitor
  // points at it so a similarly named comparison in the paper cannot replace it.
  const readingExample = view?.noteId === "current-research" && !wantsVisit && !wantsImage &&
    (asksAboutView(turn.question) || /\b(?:gene comparison|simulat\w*|worked example|raw counts|log.normalised|top four)\b/i.test(turn.question));
  const preferredTool = linkedComparison || readingExample ? "read_current_section" : wantsImage ? "show_figure" : wantsVisit ? "guide_visit" : undefined;
  const decision = greeting
    ? await generate({ instructions: "Greet this visitor to a professional portfolio in a few everyday words. A single stray letter can be a tentative hello. Use normal sentence case. Skip personal questions, introductions and wordplay.", input: turn.question, max_output_tokens: 100 })
    : await generate({ instructions: article ? firstStep + " Use read_current_section for the open article, its examples, diagrams and follow-up questions." : firstStep, input, tools, tool_choice: preferredTool ? { type: "function", name: preferredTool } : "required", max_output_tokens: 350 });
  if (!decision.calls.length) {
    reply.text = usableAnswer(decision.text);
    if (!reply.text) throw new Error("Empty model answer");
    return reply;
  }

  const evidence: object[] = [];
  let image: PipMedia | undefined;
  function cite(link?: PortfolioLink) {
    if (link && !reply.references.some(existing => existing.href === link.href)) reply.references.push(link);
  }
  function source(id: string) {
    if (!reply.sourceIds.includes(id)) reply.sourceIds.push(id);
  }
  let readSection = false;
  function includeSection() {
    if (readSection) return;
    if (article) {
      readSection = true;
      source("article-" + article.slug);
      cite({ href: article.path, label: article.title });
      evidence.push({ article: article.title, facts: articleFacts(article, turn.question) });
      return;
    }
    if (!view) return;
    readSection = true;
    source(view.noteId); cite(view.link);
    evidence.push({ section: view.label, facts: view.fact });
    if (!linkedComparison) image ??= mediaById(turn.scope);
  }
  // A report carries its own results table. A general lookup on the same
  // project should still ground the answer in the edition the visitor opened.
  const inReport = view?.link?.href.startsWith("/reports/");
  if (article && decision.calls.some(call => call.name === "read_current_section" ||
    (call.name === "lookup_portfolio" && /\b(article|post|passage|example|here|this)\b/i.test(turn.question)))) includeSection();
  if (readingExample || (inReport && asksAboutView(turn.question))) includeSection();
  for (const call of decision.calls.slice(0, 4)) {
    let args;
    try { args = JSON.parse(call.arguments); } catch { continue; }
    if (!args || typeof args !== "object") continue;
    if (call.name === "redirect_to_portfolio" && typeof args.reply === "string") {
      const text = usableAnswer(args.reply);
      if (text && text.length <= 220) return { text, references: [], sourceIds: [], stops: [] };
    }
    const ids: string[] = Array.isArray(args.ids) ? Array.from(new Set<string>(args.ids)).slice(0, 3) : [];
    if (call.name === "lookup_portfolio") {
      for (const id of ids) {
        const note = portfolioNotes.find(item => item.id === id);
        if (!note || reply.sourceIds.includes(id)) continue;
        if (inReport && id === view?.noteId) includeSection();
        source(id); cite(note.reference);
        if (id === "alphax") cite(alphaMethodology);
        evidence.push({ source: note.reference.label, summary: note.summary, details: note.details.slice(0, 1350) });
      }
    } else if (call.name === "read_current_section") {
      includeSection();
    } else if (call.name === "show_figure" && !reply.mediaId) {
      const item = mediaById(args.id);
      if (!item) {
        evidence.push({ displayed: null, reason: "No matching image is published in the portfolio." });
        continue;
      }
      source(item.topic); cite({ href: item.href, label: item.label });
      reply.mediaId = item.id;
      image = item;
      evidence.push({ displayed: item.label, caption: item.caption });
    } else if (call.name === "guide_visit" && !reply.stops.length) {
      const wanted = /\b(?:take|tour|visit|show|guide|open|jump|bring|go|navigate|around|lead|walk|explore|yes|please do)\b/i.test(turn.question);
      if (wanted) {
        for (const id of ids) {
          const note = destinations.find(item => item.id === id);
          if (note && !reply.stops.some(stop => stop.href === note.reference.href)) { reply.stops.push(note.reference); cite(note.reference); }
        }
      }
      evidence.push({ destinations: reply.stops.map(stop => stop.label) });
    }
  }
  const answer = article && readSection
    ? finalStep + " Use the open article as the primary source for its examples. Keep illustrative numbers separate from research findings."
    : finalStep;
  const instructions = image
    ? answer + " The visitor can see this image. Give one concrete observation supported by the figure and its caption. Use the published caption for fine labels and measurements. Leave out guesses about colours, locations or clusters."
    : answer;
  const result = await generate({ instructions, input: input + "\nPublished tool results\n" + JSON.stringify(evidence).slice(0, 6600), imageId: image?.id, max_output_tokens: 420 });
  reply.text = usableAnswer(result.text);
  if (!reply.text) throw new Error("Empty model answer");
  return reply;
}
