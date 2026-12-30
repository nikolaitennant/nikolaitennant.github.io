import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, copyFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { clocksmithDescription, clocksmithRelease, personalInfo as me, publication as paper, ragScholar, senidResearch, education, experience } from "../../src/data/portfolio.ts";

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
const assetSystem = "Designed and built the multi-agent orchestration software behind Asset Location Data (ALD). In one internal run, the system processed 600 companies in a weekend.";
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
  intro("I build multi-agent systems for financial institutions and open-source software for research on ageing."),
  heading("Professional Experience"),
  alphaX,
  bullets(
    assetSystem,
    "Built tools to verify operators from filings and check site coordinates against maps and satellite imagery.",
    "Directed further searches when coverage checks flagged missing regions or types of facility.",
    "Scheduled parallel investigations and rechecks within service limits. Isolated job failures and automated recovery.",
    "Co-developed the review platform and cloud services with our platform engineer. We benchmark releases.",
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
    "Moved a product ranking algorithm from an API into a Python module and became its main maintainer.",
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
  bullets("Ranked passages across groups of six papers using keywords and MiniLM. On 736 QASPER questions, the share with a complete evidence set in the top eight results rose from 42.8% to 58.0%."),
  entry("Clocksmith · Open-source Python toolkit", clocksmithRelease.date, clocksmithRelease.pypi),
  bullets("Built and released a toolkit for comparing single-cell ageing clocks across 11 model families. Implemented whole-sample validation, gene attribution and automated tests on Linux, macOS and Windows."),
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
  detail("I joined during my MSc and continued part-time at Brown while working at dunnhumby. I still maintain the model code for this NSF-funded IISAGE study."),
  bullets(
    "Developed the 1D convolutional neural network behind TimeFlies, a single-cell ageing clock. It uses gene expression in one nucleus from a fruit fly’s head to predict the fly’s age group.",
    "Our paper reports 94.6% accuracy and an F1 score of 0.945 on held-out nuclei across four age groups (5, 30, 50 and 70 days).",
    "Used SHAP with Ananya Pavuluri to identify genes that influenced age predictions. Two RNAs led us to their regulator, CLAMP. Gunjan Singh and Pavuluri found that reducing CLAMP in adult neurons shortened lifespan in both sexes.",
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
    "Wrote the orchestration code and built tools to identify subsidiaries, extract locations from filings and match records that refer to the same site.",
    "Built geospatial tools to check sites against maps and satellite imagery. Coverage checks directed agents to search for missing sites by region and asset type.",
    "Built scheduling and recovery logic to run investigations alongside corrections and rechecks within service limits. Isolated failures between jobs and developed workload forecasts.",
    "Our platform engineer and I built the review platform and parallel cloud services. We benchmark releases.",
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
const clocksmith = contribution => [
  heading("Open-source Research Software"),
  entry("Clocksmith", clocksmithRelease.date, clocksmithRelease.pypi),
  detail(contribution),
  detail(`${link(clocksmithRelease.repository)} &nbsp; | &nbsp; ${link(clocksmithRelease.manual)}`),
];
const research = [
  engineeringHeader("Research Engineer"),
  intro("I develop research software for single-cell biology and build multi-agent systems at AlphaX."),
  heading("Research Experience"),
  entry("Independent research · Computational biology of ageing", "2026 – Present"),
  detail("I compare neural networks with simpler clocks to test whether better age prediction helps identify genes whose expression changes consistently with age across studies."),
  ...timeflies,
  ...microscopy,
  ...clocksmith("Released a Python toolkit for comparing single-cell ageing clocks across 11 model families. Implemented whole-sample validation, gene attribution, seven tutorials and tests on Linux, macOS and Windows."),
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
  nextPage("Research Engineering"),
  heading("Industry Experience"),
  ...engineering,
  heading("Selected Projects"),
  rag,
  bullets(
    "Built a study app in React and SwiftUI. It searches readings by keyword and embedding, checks quotations against the source text and links each answer to the relevant page.",
    "Ranked passages across all six papers instead of reserving slots in upload order. With MiniLM, the top eight results contained the full evidence for 58.0% of 736 QASPER questions, up from 42.8%.",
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
  detail("<b>Biogerontology and computational biology</b>"),
  detail("I use interpretable machine learning, single-cell transcriptomics and biological imaging to study ageing. I’m interested in whether the molecular changes that predict an organism’s age also contribute to ageing and susceptibility to disease."),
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
  heading("Current Independent Research"),
  entry("Computational biology of ageing", "2026 – Present", "https://nikolaitennant.com/research/"),
  bullets(
    "Do more accurate clocks identify more reproducible age-related changes in gene expression? I compare neural networks with simpler models on the same biological samples, examine sensitivity to preprocessing and sequencing depth, and test whether comparing younger and older animals directly would identify the same genes.",
    "In exploratory work with time-lapse microscopy, I’m investigating whether cell morphology helps predict subsequent division and how this depends on treatment and imaging conditions.",
  ),
  ...clocksmith(clocksmithDescription + " The toolkit supports 11 model families and compares gene rankings across training runs. I included six training examples across four species and seven notebooks."),
  heading("Teaching and Fellowship"),
  entry("Data Science Fellow · Brown University", "2021"),
  detail("Selected for Brown’s Data Science Fellows programme. Worked with Dr Karianne Bergen on a computing and sustainability module for <i>Machine Learning for the Earth and Environment</i>. Wrote activities on the ethics of machine learning in scientific research."),
  heading("Industry Experience"),
  alphaX,
  detail("Designed and built the multi-agent orchestration software for Asset Location Data, including geospatial checks, coverage analysis, scheduling and failure recovery. Co-developed the review platform and parallel cloud services with our platform engineer."),
  dh,
  detail("Built a validation framework for pandas and PySpark. Developed and tested rules to quantify the effect of price changes on sales for a reporting system that used large language models."),
  associate,
  detail("Rebuilt grocery assortment logic for Tesco Mobile, where repeat handset purchases were rare. I restructured data from five million customers and used an autoencoder to derive embeddings as a key input to the new composite handset substitution score."),
  heading("Methods and Software"),
  list([
    ["Methods", "Single-cell transcriptomics, statistical learning, computer vision, CNNs, SHAP, LIME"],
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
    "Clocksmith", "pypi.org/project/clocksmith",
    ...(expectedPages === 2 ? ["Open-source Research Software", "Computational biology of ageing", clocksmithRelease.date] : []),
    ...(content.includes("Living Landscapes") ? ["macOS and Windows", "Metal", "WebGL"] : []),
    ...Array.from(content.matchAll(/<a href="[^"]+">([^<]+)<\/a>/g), match => match[1]),
    ...Array.from(content.matchAll(/<h2>([^<]+)<\/h2>/g), match => match[1].replaceAll("&amp;", "&")),
  ];
  const flat = text.replace(/\s+/g, " ");
  if (/Clocksmith\s*(?:·\s*)?v?\d+\.\d+/i.test(flat)) throw new Error(`${pdf} pins a Clocksmith version`);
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
