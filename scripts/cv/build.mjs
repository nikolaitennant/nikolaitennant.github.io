import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, copyFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { personalInfo as me, publication as paper, ragScholar, senidResearch, education, experience } from "../../src/data/portfolio.ts";

const link = url => `<a href="${url}">${url.replace(/^(https:\/\/(www\.)?|mailto:)/, "").replace(/\/$/, "")}</a>`;
const heading = title => `<h2>${title}</h2>`;
const row = (left, right, style = "") => `<p class="row ${style}"><span>${left}</span><span class="date">${right}</span></p>`;
const entry = (title, date, url) => row(`<b>${title}</b>${url ? ` <span class="link">${link(url)}</span>` : ""}`, date, "entry");
const detail = text => `<p class="detail">${text}</p>`;
const bullets = (...items) => `<ul>${items.map(text => `<li>${text}</li>`).join("")}</ul>`;
const nextPage = title => row(me.name, `${title} · 2`, "continuation");
const header = `<header>
  <h1>${me.name}</h1>
  <p>${me.location} <span>|</span> ${link("mailto:" + me.email)} <span>|</span> ${link("https://nikolaitennant.com")}</p>
  <p>${[me.github, me.linkedin, me.scholar].map(link).join(" <span>|</span> ")}</p>
</header>`;
const intro = text => `<p class="profile">${text}</p>`;
const job = id => experience.find(role => role.id === id);
const role = id => row(`<i>${job(id).title}, Customer Decision Sciences</i>`, job(id).period, id.endsWith("associate") ? "role entry" : "role");
const alphaX = entry("AlphaX (NatureAlpha) · AI Engineer", job("naturealpha").period);
const dh = entry("dunnhumby", "London, UK") + role("dunnhumby");
const associate = role("dunnhumby-associate");
const lab = entry("Singh Lab, Brown University · Postgraduate Research Assistant", job("singh-lab").period);
const senid = entry("SenID · MSc research on cellular senescence", "Jan 2023 – May 2023", senidResearch.github);
const landscape = entry("Living Landscapes · macOS and Windows", "Dec 2026 – Present", "https://nikolaitennant.com/projects/living-landscapes/");
const rag = entry("RAG Scholar · Web and iOS", "Jun 2025 – Present", ragScholar.reader);
const impact = "Led customer profiling projects that generated over £829,000 in measured business value.";
const assetSystem = "Built the system that maps where companies operate. It processed 600 companies in one weekend. Manual validation alone had previously taken three weeks for the same number.";
const hackathon = "Our team placed second at Brown’s deep learning hackathon, which drew over 225 participants.";
const ragResult = "I tested the app on 12 held-out questions about MIT course readings. It gave 10 correct, cited answers and flagged both unanswerable questions.";
const course = education[0].coursework.join(", ");
const list = entries => entries.map(([label, text]) => detail(`<b>${label}</b> &nbsp; ${text}`)).join("");
const fullPaper = detail(`${paper.authors.replace("Tennant, N.", "<b>Tennant, N.</b>")} (2026). ${paper.title}. <i>Scientific Reports</i>, 16, 17434.`) +
  detail(`<b>Co-first author with Ananya Pavuluri.</b> &nbsp; ${link(paper.doi)}`);
const brown = entry("Brown University", "Providence, RI");
const degree = (i, label) => row(`<i>${label}</i>`, education[i].period.replace(" - ", " – "));
const masters = degree(0, "MSc Data Science · GPA 4.0/4.0");
const ba = degree(1, "BA History · Undergraduate Certificate in Data Fluency");
const fellowship = "<b>Data Science Fellow (2021)</b> &nbsp; Developed a computing and sustainability module with Dr Karianne Bergen.";

const engineeringHeader = role => `<header>
  <h1>${me.name}</h1>
  <p><b>${role}</b> <span>|</span> ${me.location} <span>|</span> ${link("mailto:" + me.email)} <span>|</span> ${link("https://nikolaitennant.com")}</p>
  <p>${link(me.github)} <span>|</span> ${link(me.linkedin)}</p>
</header>`;
const ai = [
  engineeringHeader("AI Engineer"),
  intro("At AlphaX, I build AI agents that trace companies’ operations through filings, maps and satellite images. At Brown, I developed a neural network to study how ageing differs between male and female fruit flies."),
  heading("Professional Experience"),
  alphaX,
  bullets(
    assetSystem,
    "Wrote the orchestration logic that sends agents back to investigate missing sites by region or asset type.",
    "Built tools to match company records, geocode sites and verify locations against satellite imagery.",
    "Co-developed the review platform and cloud services for parallel investigations with our platform engineer.",
  ),
  dh,
  bullets(
    "Built a framework for validating pandas and PySpark data. Teams could add their own checks to shared rules.",
    "Wrote and tested rules for an LLM reporting system to measure how much of a sales decline came from lower prices.",
  ),
  associate,
  bullets(
    "Redesigned how Tesco Mobile estimates which handsets shoppers would buy in place of one another. Added customer embeddings from an autoencoder trained on data from five million customers.",
    impact,
    "Co-developed and tested a Python package to predict how changes to a product range affect sales and profit.",
  ),
  heading("Technical Skills"),
  list([
    ["Languages", "Python, SQL, TypeScript, Swift, R"],
    ["AI systems", "Multi-agent orchestration, tool calling, LangGraph, retrieval-augmented generation, evaluation"],
    ["Modelling and data", "PyTorch, scikit-learn, SHAP, pandas, PySpark, BigQuery, PostgreSQL"],
    ["Software", "FastAPI, React, SwiftUI, Docker, Google Cloud, CI/CD"],
  ]),
  heading("Selected Projects"),
  rag,
  bullets("Combined keyword and vector search with automatic quotation checks. On 12 held-out questions about MIT readings, it gave 10 correct, cited answers and flagged both unanswerable questions."),
  landscape,
  bullets("Released a wallpaper app that relights 109 landscapes and users’ own photos and films. Wrote renderers in Metal for macOS and WebGL for Windows that cast moving shadows across a single photo."),
  heading("Research and Publications"),
  lab,
  bullets("Developed the neural network behind TimeFlies, a single-cell ageing clock for fruit flies. It classified four age groups with 94.6% accuracy on held-out nuclei (F1 0.945)."),
  detail(`${paper.title}. <i>Scientific Reports</i> (2026).`),
  detail(`<b>Co-first author with Ananya Pavuluri.</b> &nbsp; ${link(paper.doi)}`),
  detail(`<b>Code</b> &nbsp; ${link(paper.repository)} &nbsp; <b>ORCID</b> &nbsp; ${link(me.orcid)}`),
  senid,
  bullets("Trained ResNet50 on mouse cells to recognise senescence in human cells (ROC AUC 0.848). Our team placed second at Brown’s deep learning hackathon, which drew over 225 participants."),
  heading("Education"),
  brown, masters, ba, detail(fellowship),
];

const timeflies = [
  lab,
  detail("I joined Ritambhara Singh’s lab during my MSc and continued part-time alongside my work at dunnhumby. The research was part of the NSF-funded IISAGE initiative."),
  bullets(
    "Developed the 1D convolutional neural network behind TimeFlies, a single-cell ageing clock. It uses gene expression in one nucleus from a fruit fly’s head to predict the fly’s age group.",
    "Our paper reports 94.6% accuracy and an F1 score of 0.945 on held-out nuclei across four age groups (5, 30, 50 and 70 days).",
    "Used SHAP with Ananya Pavuluri to identify genes that influenced age predictions. In follow-up experiments, Gunjan Singh and Pavuluri found that reducing CLAMP in adult neurons shortened lifespan in both sexes, with a larger effect in males.",
  ),
  detail(`<b>Code</b> &nbsp; ${link(paper.repository)} &nbsp; <b>Documentation</b> &nbsp; ${link(paper.softwareGuide)}`),
];
const microscopy = [
  senid,
  detail("MSc project with Anthony Agudelo and Matt Murakami. Agudelo produced the fluorescence micrographs. I developed the image classifiers and tested how well they transferred between species."),
  bullets(
    "Compared a custom convolutional network with a fine-tuned ResNet50. On human cells, ResNet50 achieved a ROC AUC of 0.848 after training on mouse nuclei and 0.947 after training on human nuclei.",
    "Used LIME to examine which parts of the image influenced predictions. The explanations often highlighted the rim of the nucleus.",
    hackathon,
  ),
];
const engineering = [
  alphaX,
  bullets(
    assetSystem,
    "Wrote the orchestration code that assigns work to agents. Built tools to identify subsidiaries, extract locations from filings and match records that refer to the same site.",
    "Built geospatial tools to check sites against maps and satellite imagery. Coverage checks directed agents to search for missing sites by region and asset type.",
    "Our platform engineer and I built the review platform and the cloud services that run investigations in parallel.",
    "Use BigQuery to help prepare monthly data deliveries to financial institutions.",
  ),
  dh,
  bullets(
    "Maintained PySpark pipelines and CI/CD jobs on the Data Science Engineering team. Trained colleagues in Python and PySpark.",
    "Built a validation framework for pandas and PySpark. Each module could add its own rules to standard checks for missing values, duplicates and row counts.",
    "Wrote and tested rules for a reporting system that uses large language models. One rule measured how much of a sales decline came from a lower average price per item.",
  ),
  associate,
  bullets(
    "Adapted grocery assortment models to help Tesco Mobile choose handsets for each store. Customers can go years between phones, which gave us few repeat purchases to learn from.",
    "Redesigned the handset substitution score using customer embeddings from an autoencoder trained on data from five million customers.",
    impact,
    "Co-developed a Python package to estimate how changes to a product range affect sales and profit. Wrote automated tests for the full workflow.",
    "Moved a product ranking algorithm out of an API into a Python module and became its main maintainer.",
  ),
];
const clocksmith = [
  heading("Research in Progress"),
  detail("<b>Clocksmith</b> · Research software in development"),
  detail("I’m building a Python package to compare ageing clocks. It will let researchers test how well a clock predicts age in new samples by holding out entire samples during training."),
  detail(link("https://nikolaitennant.com/research/#clocksmith")),
];
const research = [
  engineeringHeader("Research Engineer"),
  intro("I build multi-agent systems at AlphaX and study the biology of ageing. At Brown, I developed the neural network behind TimeFlies to study how ageing differs between male and female fruit flies."),
  heading("Research Experience"),
  ...timeflies,
  ...microscopy,
  heading("Technical Skills"),
  list([
    ["Languages", "Python, R, SQL, TypeScript, Swift"],
    ["Machine learning", "PyTorch, TensorFlow, scikit-learn, computer vision, SHAP, LIME"],
    ["Data engineering", "pandas, PySpark, BigQuery, PostgreSQL, DuckDB"],
    ["Software", "Git, Docker, Google Cloud, automated testing, CI/CD"],
  ]),
  heading("Peer-reviewed Publication"),
  fullPaper,
  detail(`${link(me.orcid)} &nbsp; | &nbsp; ${link(me.scholar)}`),
  ...clocksmith,
  nextPage("Research Engineering"),
  heading("Industry Experience"),
  ...engineering,
  heading("Selected Projects"),
  rag,
  bullets(
    "Built a study app in React and SwiftUI. It searches readings by keyword and embedding, checks quotations against the source text and links each answer to the relevant page.",
    "On 12 held-out questions about MIT readings, the app gave 10 correct, cited answers and flagged both unanswerable questions.",
  ),
  landscape,
  bullets(
    "Released a wallpaper app that relights 109 landscapes and users’ own photos and films. Wrote the renderers in Metal for macOS and WebGL for Windows.",
    "Used SegFormer to separate sky from sand in a photo of the Namib dunes. Estimated terrain with Depth Anything V2 and calculated horizon angles in 12 directions to determine where shadows fall.",
  ),
  heading("Education"),
  brown, masters, ba, detail(fellowship),
];

const academic = [
  header,
  `<p class="identifiers">${link(me.orcid)} &nbsp; | &nbsp; ${link("https://nikolaitennant.com/research/")}</p>`,
  heading("Research Interests"),
  detail("I study how gene expression changes with age in male and female fruit flies. During my MSc, I used computer vision to identify senescent cells from images of their nuclei."),
  heading("Education"),
  brown, masters,
  detail("Selected coursework in " + course + "."),
  ba,
  detail("Studied the Russian Revolution and the early Soviet Union. Led a team in Brown’s Data Science Club."),
  heading("Peer-reviewed Publication"),
  fullPaper,
  heading("Research Experience"),
  ...timeflies,
  ...microscopy,
  nextPage("Academic CV"),
  ...clocksmith,
  heading("Teaching and Fellowship"),
  entry("Data Science Fellow · Brown University", "2021"),
  detail("Selected for Brown’s Data Science Fellows programme. Worked with Dr Karianne Bergen on a computing and sustainability module for <i>Machine Learning for the Earth and Environment</i>. Selected readings and wrote activities on the ethics of using machine learning in scientific research."),
  heading("Selected Research Software and Projects"),
  entry("TimeFlies · Single-cell ageing clock", "Singh Lab"),
  detail("I wrote and maintain the Python code for training and evaluating the clock. It compares five model families on the same held-out nuclei and uses SHAP to identify genes that influence individual predictions."),
  rag,
  detail("Developed a retrieval-augmented generation (RAG) study app with keyword and vector search. It checks quotations against the source readings. " + ragResult),
  entry("Estimating nightly prices for Los Angeles Airbnb listings", "Brown University, 2023"),
  detail("Turned descriptions of amenities into model inputs and compared linear regression with lasso. Lasso reduced the average absolute error from about $88 per night for the mean-price baseline to $50."),
  detail(link("https://nikolaitennant.com/reports/airbnb/")),
  heading("Industry Experience"),
  alphaX,
  detail("Built AlphaX’s asset-location system to map companies’ physical operations. Developed the multi-agent orchestration layer and tools for probabilistic entity resolution, classification, geocoding and deduplication. My geospatial tools verify sites against satellite imagery. Coverage checks guide further searches."),
  dh,
  detail("Built a validation framework for pandas and PySpark. Developed and tested rules to quantify the effect of price changes on sales for a reporting system that used large language models."),
  associate,
  detail("Rebuilt grocery assortment logic for Tesco Mobile, where repeat handset purchases were rare. I restructured data from five million customers and used an autoencoder to derive embeddings as a key input to the new composite handset substitution score."),
  heading("Methods and Software"),
  list([
    ["Methods", "Statistical learning, computer vision, convolutional neural networks, SHAP, LIME"],
    ["Tools", "Python, R, SQL, PyTorch, TensorFlow, scikit-learn, pandas, PySpark, BigQuery, Git"],
  ]),
];

const editions = [
  { title: "AI Engineer", name: "resume", pages: 1, blocks: ai },
  { title: "Research Engineering", name: "research-engineer", pages: 2, blocks: research },
  { title: "Academic CV", name: "academic-cv", pages: 2, blocks: academic },
];
// Validate the text available to a reader without access to the PDF link annotations.
function checkPdf(pdf, expectedPages, content) {
  const text = execFileSync("pdftotext", [pdf, "-"], { encoding: "utf8" });
  const pages = text.split("\f").filter(page => page.trim());
  if (pages.length !== expectedPages) throw new Error(`${pdf} has ${pages.length} pages, expected ${expectedPages}`);
  const required = [
    me.name, "AI Engineer", "Research Engineer", "Brown University", "Co-first author with Ananya Pavuluri",
    "held-out nuclei", "Scientific Reports", "TimeFlies, a single-cell ageing clock",
    ...(expectedPages === 2 ? ["Clocksmith", "Research software in development", "Python package to compare ageing clocks"] : []),
    ...(content.includes("Living Landscapes") ? ["macOS and Windows", "Metal", "WebGL"] : []),
    ...Array.from(content.matchAll(/<a href="[^"]+">([^<]+)<\/a>/g), match => match[1]),
    ...Array.from(content.matchAll(/<h2>([^<]+)<\/h2>/g), match => match[1].replaceAll("&amp;", "&")),
  ];
  const flat = text.replace(/\s+/g, " ");
  const missing = required.filter(value => !flat.includes(value));
  if (missing.length) throw new Error(`${pdf} is missing text: ${missing.join(", ")}`);
}

const template = readFileSync(new URL("resume.html", import.meta.url), "utf8");
const temp = mkdtempSync(join(tmpdir(), "cv-"));
const chrome = process.env.CHROME_PATH || (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");
try {
  for (const { title, name, pages, blocks } of editions) {
    const html = join(temp, name + ".html");
    const pdf = join(temp, name + ".pdf");
    const short = pages === 1;
    const engineeringCV = name !== "academic-cv";
    const content = blocks.join("\n");
    writeFileSync(html, template.replace("{{title}}", title)
      .replace("{{edition}}", (short ? "short" : "long") + (engineeringCV ? " engineering" : ""))
      .replace("{{paper}}", short ? "letter" : "A4")
      .replace("{{margin}}", short ? "0.5in 0.6in" : engineeringCV ? "0.6in 0.64in" : "0.65in 0.7in")
      .replace("{{content}}", content));
    execFileSync(chrome, ["--headless", "--no-pdf-header-footer", "--disable-background-networking",
      "--user-data-dir=" + join(temp, "chrome"), "--print-to-pdf=" + pdf, pathToFileURL(html).href], {stdio: "pipe"});
    checkPdf(pdf, pages, content);
    console.log(`${name}.pdf · ${pages} page(s) · text and links checked`);
  }
  for (const { name } of editions) copyFileSync(join(temp, name + ".pdf"), join("public", name + ".pdf"));
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 3 });
}
