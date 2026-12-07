import { portfolioNotes, type PortfolioLink } from "./ghostNotes";
import { mineSites } from "./mineSites";
import { pipMedia } from "./pipMedia";
import { education, experience, publication, senidResearch } from "./portfolio";
import { projectReports } from "./reports";

type View = { noteId: string; label: string; fact?: string; link?: PortfolioLink; question?: string };

// Only these published topics can become page context. The browser sends one
// ID, never the visitor's screen, form values or arbitrary page text.
const views = new Map<string, View>(portfolioNotes.map(note => [
  note.id, { noteId: note.id, label: note.reference.label, fact: note.summary, link: note.reference },
]));

function detail(id: string, noteId: string, label: string, fact: string, href: string, question?: string) {
  views.set(id, { noteId, label, fact, link: { label, href }, question });
}

export type GlobeCell = [number, number, number, string, string, number, string];
const plantCells = new Map<string, GlobeCell>();
const plantSource = "https://datasets.wri.org/datasets/global-power-plant-database";
export const plantViewId = (cell: GlobeCell) => "plant-" + cell[0] + "_" + cell[1];
export function registerGlobeCells(cells: GlobeCell[]) {
  for (const cell of cells) plantCells.set(plantViewId(cell), cell);
}
detail("globe-density", "asset-globe", "Power plant density", "The dots group power plants geographically. Larger dots represent areas with more plants in the WRI database. Select a dot to see its largest plant.", plantSource);
detail("timeflies-ages", "timeflies", "TimeFlies donor ages", "The four dots mark the donor ages of 5, 30, 50 and 70 days. Across cell types in the fly head the model classified the age group of held-out nuclei with 94.6% accuracy. Each nucleus belongs to a fly of one of those four ages.", "/research/#timeflies");
detail("globe-fuel", "asset-globe", "Primary fuel", "Each dot is coloured by the primary fuel of the largest plant in its area. Selecting it shows the plant name, fuel and installed capacity in megawatts.", plantSource);
detail("globe-capacity", "asset-globe", "Installed plant capacity", "Brighter dots indicate a larger installed capacity for the largest plant in each area. Capacity is expressed in megawatts and differs from electricity generated over a year.", plantSource);

for (const role of experience) {
  const note = role.id === "naturealpha" ? "alphax" : role.id === "singh-lab" ? "timeflies" : "dunnhumby";
  detail(role.id, note, role.title + " at " + role.company, role.period + ". " + role.company + " " + role.companyContext + " " + role.description, "/experience/#" + role.id);
}
for (const report of projectReports) {
  const facts = [report.authors, report.intro];
  for (const section of report.sections) {
    facts.push(...section.paragraphs);
    if (section.table) {
      const { caption, headings, rows } = section.table;
      facts.push(caption, ...rows.map(row => row.map((value, i) => headings[i] + ": " + value).join(", ")));
    }
  }
  detail("report-" + report.slug, report.view, report.title, facts.join(" "), report.href);
}
education.forEach((degree, i) => {
  const id = i === 0 ? "brown-masters" : "brown-history";
  const facts = [degree.period + ".", "Degree awarded in " + degree.awarded + ".", degree.academicRecord + ".", "Coursework included " + degree.coursework.join(", ") + "."];
  if (i === 0) facts.push("During his MSc at Brown, Nikolai developed the image classifiers for SenID.", senidResearch.credits);
  else facts.push("His History concentration focused on the Russian Revolution and the emergence of the Soviet Union.", "As a Brown Data Science Fellow in 2021, Nikolai developed a computing and sustainability module with Dr Karianne Bergen for Machine Learning for the Earth and Environment. He selected readings and wrote activities on the ethics of using machine learning in scientific research.");
  detail(id, "education", degree.degree + " at Brown", facts.join(" "), "/experience/#" + id);
});
for (const site of mineSites) {
  detail(site.id, "asset-globe", site.name, [
    site.name + " in " + site.region + ".",
    site.measure + ": " + site.capacity + " " + site.unit + " (" + site.reporting + ").",
    site.context, "Commodity: " + site.commodity + ". Operator: " + site.operator + ".",
    "The view is " + site.width + " across and uses satellite imagery from " + site.date + ".",
  ].join(" "), site.source, "What does that capacity measure?");
}
detail("timeflies-1", "timeflies", "Figure 1 · Age and gene importance", "Figure 1 shows accuracy and F1 across cell types, ranks influential genes, and shows gene-set enrichment and the top genes for each cell type. It connects donor-age prediction with the genes that carry that signal.", publication.link + "/figures/1", "What do the genes in this figure tell us?");
detail("timeflies-6", "timeflies", "Figure 6 · The TimeFlies model", "Figure 6 compares held-out F1 for five model families and diagrams the one-dimensional convolutional network. A single nucleus’s gene expression is the input and the output is one of four donor age groups.", publication.link + "/figures/6", "How does this model read one cell?");
detail("rag-desktop", "rag-scholar", "RAG Scholar · Desktop reader", "A student in a sample museum class asks for the survey response rate. The recorded answer uses the uploaded door register and audit sheet to explain why 84 completed forms from 120 invitations gives 70%. A follow-up asks about duplicate forms. The cited quotation from page 1 of the audit sheet is highlighted beside the conversation.", "/projects/rag-scholar/desktop-citation.webp", "How did the tutor get 70% from the class documents?");
detail("rag-answer", "rag-scholar", "RAG Scholar · Cited answer", "The iPhone example shows an answer about cognitive biases. The source row is open and shows an excerpt from page 45 of Cognitive Psychology Chapter 3.pdf. The 92% is the passage’s retrieval relevance score. Selecting the source row closes it, and selecting it again reopens the excerpt. Full size opens a larger version of the screen. Only the excerpt is available here.", "/projects/rag-scholar/ios-answer.webp", "How do I check this answer?");
detail("rag-source-closed", "rag-scholar", "RAG Scholar · Source closed", "The iPhone example shows the answer about cognitive biases with the source row closed. Select the row labelled Cognitive Psychology Chapter below the answer to reveal the excerpt from page 45. Its 92% score measures the relevance of the retrieved passage.", "/projects/rag-scholar/ios-answer.webp", "Where is the evidence for this answer?");
detail("rag-phone-demo", "rag-scholar", "RAG Scholar · iPhone demo", "Browse six fictional museum readings and four recorded questions. Open a numbered citation to read the highlighted source on its original page. The browser demo uses Swift for local passage search.", "/projects/#rag-scholar", "How can I check an answer against the reading?");
detail("rag-home", "rag-scholar", "RAG Scholar · Class home", "The iPhone class selector is set to Introduction to Psychology. The sample workspace shows learning progress and recent conversations called Understanding Cognitive Biases and Memory and Learning. The class groups documents and chats by subject.", "/projects/rag-scholar/ios-home.webp", "What’s on this iPhone screen?");
detail("senid-results", "senid", "SenID · Cross-species results", "The ResNet50 ROC AUC was 0.947 from human to human, and 0.848 from mouse to human. Training on both species and testing on mouse gave 0.960 in a later stratified split. Those evaluations used different splits.", "/research/#senid-results");
detail("senid-follow-up", "senid", "Anthony’s follow-up at Brown", senidResearch.followUp, senidResearch.followUpUrl);
detail("art", "about", "Nikolai’s artwork", "There are two works here, Baby Octopus in watercolour and a charcoal still life. Nikolai painted a dish he liked to cook on visits to his grandmother in Australia.", "/about/#art");
detail("timeflies-software", "timeflies", "The TimeFlies Python package", publication.software, "/research/#timeflies-software");
detail("outside-work", "about", "Outside work", "Nikolai grew up in Los Angeles in a family that worked in film. He follows Chelsea FC, played club lacrosse at Brown, builds computers, repairs electronics, draws and paints. He also made a three-dimensional plague doctor’s mask in stained glass.", "/about/#outside-work");
detail("cv", "cv", "Nikolai’s CV", "The web CV covers his engineering roles, TimeFlies paper and research contributions, Brown degrees, SenID and RAG Scholar. It links to his ORCID record, Google Scholar profile and downloadable PDF.", "/cv/");
for (const image of pipMedia) {
  if (!views.has(image.id)) detail(image.id, image.topic, image.label, image.caption, image.href);
}

export function pipView(id: unknown): View | undefined {
  if (typeof id !== "string") return;
  const cell = plantCells.get(id);
  if (!cell) return views.get(id);
  const [, , count, name, fuel, mw, country] = cell;
  return { noteId: "asset-globe", label: name, question: "What is this plant’s installed capacity?", link: { label: "WRI power plant data", href: plantSource },
    fact: name + " in " + country + " uses " + fuel.toLowerCase() + " as its primary fuel. WRI lists its installed capacity as " + mw.toLocaleString("en-GB") + " MW. It is the largest plant in this map cell, which contains " + count + (count === 1 ? " plant." : " plants.") };
}

export function asksAboutView(question: string) {
  return /\b(?:this|these|on (?:the |my )?(?:screen|page)|looking at|what(?:’s|'s| is) (?:its|the) capacity|what does (?:that|the) (?:capacity|figure|chart|number) (?:mean|measure|show))\b/i.test(question);
}

export function withViewSource(notes: typeof portfolioNotes, view: View | undefined, question: string) {
  if (!view || !asksAboutView(question)) return notes;
  const note = portfolioNotes.find(item => item.id === view.noteId);
  if (!note) return notes;
  const comparing = /\b(?:compare|comparison|different|differ|both|versus|similar|relate|other)\b/i.test(question);
  return comparing ? [note, ...notes.filter(item => item.id !== note.id)].slice(0, 3) : [note];
}

export function viewLine(view: View | undefined) {
  return view ? "Visible portfolio section: " + view.label + ". " + (view.fact ?? "") + "\n" : "";
}
