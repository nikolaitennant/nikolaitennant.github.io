import { quotaDetails, quotaSummary } from "./quota";
import { landscapeFacts, landscapePage, landscapePreview } from "./landscapeFacts";
import { portfolioNotes, type PortfolioLink } from "./ghostNotes";
import { mineSites } from "./mineSites";
import { pipMedia } from "./pipMedia";
import { brownFellowship, dataFluency, education, experience, publication, senidResearch } from "./portfolio";
import { projectReports, senidHumanResults } from "./reports";
import { demoClasses, demoImage, demoScreenInfo, demoScreens, demoViewId, type DemoClass } from "./ragScholarDemo";

type View = { noteId: string; label: string; fact?: string; link?: PortfolioLink; question?: string };

// Only these published topics can become page context. The browser sends one
// ID, never the visitor's screen, form values or arbitrary page text.
const views = new Map<string, View>(portfolioNotes.map(note => [
  note.id, { noteId: note.id, label: note.reference.label, fact: note.id === "skills" ? note.summary + "\n" + note.details : note.summary, link: note.reference },
]));

function detail(id: string, noteId: string, label: string, fact: string, href: string, question?: string) {
  views.set(id, { noteId, label, fact, link: { label, href }, question });
}

const appDetails = landscapeFacts + " " + landscapePreview;
detail("living-landscapes", "living-landscapes", "Living Landscapes for Mac and Windows",
  "A wallpaper that follows the local sun and changes landscape daily. " + appDetails, landscapePage,
  "How does the light change through the day?");
detail("quota", "quota", "Quota · Claude Code and Codex",
  quotaSummary + " " + quotaDetails, "/projects/quota/", "Why did Nikolai build Quota for his team?");
detail("landscapes-library", "living-landscapes", "Living Landscapes · Personal library",
  appDetails, landscapePage + "#sync", "What can I take to a new Mac?");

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
  const description = "study" in role && role.study
    ? ["Applied data science rotation.", role.description, role.study.problem, role.study.method, role.profiling, "Data engineering rotation.", ...role.highlights.map(item => item.text)].join(" ")
    : role.story ? [role.description, ...role.story].join(" ") : role.description;
  detail(role.id, note, role.title + " at " + role.company, role.period + ". " + role.company + " " + role.companyContext + " " + description, "/experience/#" + role.id);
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
  else facts.push("His History concentration focused on the Russian Revolution and the emergence of the Soviet Union.", "Brown offers certificates in place of minors.", dataFluency.requirements, brownFellowship.selection, brownFellowship.contribution);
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
detail("timeflies-4", "alzheimers", "TimeFlies · Figure 4", [
  publication.alzheimersFinding,
  "Whether the clock would predict an older or younger age group for those neurons remains an open question.",
].join(" "), publication.link + "/figures/4");
detail("timeflies-6", "timeflies", "Figure 6 · The TimeFlies model", "Figure 6 compares held-out F1 for five model families and diagrams the one-dimensional convolutional network. A single nucleus’s gene expression is the input and the output is one of four donor age groups.", publication.link + "/figures/6", "How does this model read one cell?");
detail("rag-desktop", "rag-scholar", "RAG Scholar · Desktop reader", "A student in a sample museum class asks for the survey response rate. The recorded answer uses the uploaded door register and audit sheet to explain why 84 completed forms from 120 invitations gives 70%. A follow-up asks about duplicate forms. The cited quotation from page 1 of the audit sheet is highlighted beside the conversation.", "/projects/rag-scholar/desktop-citation.webp", "How did the tutor get 70% from the class documents?");
for (const course of Object.keys(demoClasses) as DemoClass[]) {
  for (const screen of demoScreens) {
    const info = demoScreenInfo(course, screen);
    detail(demoViewId(course, screen), "rag-scholar", "RAG Scholar · " + info.title, info.fact, demoImage(course, screen),
      screen === "excerpt" ? "How can I check this passage?" : "What can I do on this screen?");
  }
}
detail("senid-results", "senid", "SenID · Cross-species results", [
  senidResearch.description, senidHumanResults.caption,
  ...senidHumanResults.rows.map(row => row.map((value, i) => senidHumanResults.headings[i] + ": " + value).join(", ")),
  "The report text and the figure counts disagree for two accuracies. The cause is unknown. The figures show that mouse training detected 98 of 102 senescent human cells and gave 59 false alarms. Human training detected 88 of 102 with nine false alarms.",
  "In Figure 8, the revised mouse test, the model identified 93 of 99 senescent cells and 84 of 99 cycling cells.",
].join(" "), "/research/#senid-results");
detail("senid-follow-up", "senid", "Anthony’s follow-up at Brown", senidResearch.followUp, senidResearch.followUpUrl);
detail("art", "about", "Nikolai’s artwork", "There are two works here, Baby Octopus in watercolour and a charcoal still life. Nikolai painted a dish he liked to cook on visits to his grandmother in Australia.", "/about/#art");
detail("timeflies-software", "timeflies", "TimeFlies model implementation", publication.software, "/research/#timeflies-software");
detail("outside-work", "about", "Outside work", "Nikolai grew up in Los Angeles in a family that worked in film. He follows Chelsea FC, loves sport, played club lacrosse at Brown and spends a lot of time in the gym. He also builds computers, repairs electronics, draws and paints.", "/about/#outside-work");
detail("cv", "cv", "Nikolai’s CV", "The web CV covers his engineering roles, TimeFlies paper and research contributions, Brown degrees, SenID and RAG Scholar. It links to Google Scholar, ORCID, ResearchGate and the downloadable PDF.", "/cv/");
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
