import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, copyFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { personalInfo as me, publication as paper, ragScholar, senidResearch, education, experience, programmingLanguages } from "../../src/data/portfolio.ts";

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
const role = id => row(`<i>${job(id).title}, Customer Decision Sciences</i>`, job(id).period, id.endsWith("associate") ? "entry" : "");
const alphaX = entry("AlphaX (NatureAlpha) · AI Engineer", job("naturealpha").period);
const dh = entry("dunnhumby", "London, UK") + role("dunnhumby");
const associate = role("dunnhumby-associate");
const lab = entry("Singh Lab, Brown University · Postgraduate Research Assistant", job("singh-lab").period);
const senid = entry("SenID · MSc research on cellular senescence", "Jan 2023 – May 2023", senidResearch.github);
const landscape = entry("Living Landscapes · macOS", "Dec 2026 – Present", "https://nikolaitennant.com/projects/living-landscapes/");
const rag = entry("RAG Scholar · Web and iOS", "Jun 2025 – Present", ragScholar.reader);
const impact = "Led customer profiling projects that generated over £829,000 in measured business value.";
const scale = "We processed 600 companies in one weekend. Manual validation alone had taken three weeks for the same volume.";
const hackathon = "Our team placed second at Brown’s deep learning hackathon, which drew over 225 participants.";
const ragResult = "I tested the app on 12 held-out questions about MIT course readings. It gave 10 correct, cited answers and flagged both unanswerable questions.";
const course = education[0].coursework.join(", ");
const skills = [
  ["Languages", programmingLanguages.join(", ")],
  ["AI", "Agent orchestration, evaluation, tool calling, LangGraph, retrieval-augmented generation (RAG)"],
  ["Machine learning", "PyTorch, TensorFlow, scikit-learn, deep learning, computer vision, SHAP"],
  ["Data engineering", "PySpark, pandas, BigQuery, Databricks, PostgreSQL, DuckDB"],
  ["Software", "FastAPI, React, Next.js, SwiftUI, Docker, AWS, Google Cloud, CI/CD, automated testing"],
];
const list = entries => entries.map(([label, text]) => detail(`<b>${label}</b> &nbsp; ${text}`)).join("");
const fullPaper = detail(`${paper.authors.replace("Tennant, N.", "<b>Tennant, N.</b>")} (2026). ${paper.title}. <i>Scientific Reports</i>, 16, 17434.`) +
  detail(`<b>Co-first author with Ananya Pavuluri.</b> &nbsp; ${link(paper.doi)}`);
const brown = entry("Brown University", "Providence, RI");
const degree = (i, label) => row(`<i>${label}</i>`, education[i].period.replace(" - ", " – "));
const masters = degree(0, "MSc Data Science · GPA 4.0/4.0");
const ba = degree(1, "BA History · Undergraduate Certificate in Data Fluency");
const fellowship = "<b>Data Science Fellow (2021)</b> &nbsp; Developed a computing and sustainability module with Dr Karianne Bergen.";

const ai = [
  header,
  intro("At AlphaX, I build AI agents that map mines and factories for investors. At Brown, I developed TimeFlies, a neural network that predicts a fruit fly’s age group from gene expression in a single nucleus."),
  heading("Work Experience"),
  alphaX,
  bullets(
    "Designed and built a production multi-agent system that reads company filings, links subsidiaries to parent companies through probabilistic entity resolution and verifies site locations against satellite imagery.",
    "Built cloud services with our platform engineer to run investigations in parallel. Analysts use the review platform to check the evidence, and we use it to benchmark new versions before release.",
    scale,
    "Help process monthly files in BigQuery on Google Cloud and deliver the data to financial institutions.",
  ),
  dh,
  bullets(
    "Maintained PySpark pipelines and CI/CD jobs. Built reusable validation checks for pandas and PySpark.",
    "Wrote and tested rules that helped large language models (LLMs) explain changes in retail sales.",
  ),
  associate,
  bullets(
    "Adapted grocery assortment models to help Tesco Mobile choose which handsets to stock in each shop. Used embeddings from an autoencoder trained on data from five million customers.",
    impact,
    "Co-wrote and tested a Python package to predict how changes to a product range affect sales and profit.",
  ),
  heading("Publications &amp; Research"),
  lab,
  detail(`${paper.title}. <i>Scientific Reports</i> (2026).`),
  detail(`<b>Co-first author with Ananya Pavuluri.</b> &nbsp; ${link(paper.doi)}`),
  bullets(
    "Developed the TimeFlies Python package. The convolutional neural network classified four age groups with 94.6% test accuracy (F1 0.945). Pavuluri and I used SHAP to identify genes that influenced predictions.",
  ),
  detail(`${link(paper.repository)} &nbsp; ${link(me.orcid)}`),
  senid,
  bullets("Trained ResNet50 on mouse cells to recognise senescence in human cells (ROC AUC 0.848). Our team placed second at Brown’s deep learning hackathon, which drew over 225 participants."),
  heading("Education"),
  brown, masters, ba, detail(fellowship),
  heading("Projects"),
  landscape,
  bullets("Released a Swift app that follows local daylight across 109 landscapes. Its Metal renderer uses Core ML depth maps to cast moving shadows across a single photograph."),
  rag,
  bullets("Built a React and SwiftUI app with keyword and vector search and automated quotation checks. On 12 held-out questions about MIT readings, it gave 10 correct, cited answers and flagged both unanswerable questions."),
  heading("Technical Skills"),
  list(skills),
];

const timeflies = [
  lab,
  detail("I joined Ritambhara Singh’s lab during my MSc and continued part-time alongside my work at dunnhumby. The research was part of the NSF-funded IISAGE initiative."),
  bullets(
    "Developed the 1D convolutional neural network and Python package for TimeFlies. The model uses gene expression from a single nucleus in a fruit fly’s head to predict the fly’s age group.",
    "Classified four age groups (5, 30, 50 and 70 days) with 94.6% test accuracy and an F1 score of 0.945. The software compares models on the same held-out nuclei.",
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
    "Designed and built a production system of AI agents that find mines, factories and other sites operated by companies in investment portfolios. Wrote the orchestration code that assigns tasks and sends agents back to investigate gaps in coverage.",
    "Developed tools to search filings, link subsidiaries to parent companies through probabilistic entity resolution and verify locations against satellite imagery.",
    "Our platform engineer and I built cloud services to run investigations in parallel, review evidence and benchmark releases. " + scale,
    "Help process monthly files in BigQuery on Google Cloud and deliver the data to financial institutions.",
  ),
  dh,
  bullets(
    "Promoted after rotations in applied data science and data engineering. Maintained PySpark pipelines and CI/CD jobs on the Data Science Engineering team and trained colleagues in Python and PySpark.",
    "Built a validation framework for pandas and PySpark. Each module could add its own rules to standard checks for missing values, duplicates and row counts.",
    "Wrote and tested rules for a reporting tool that uses large language models (LLMs) to explain changes in sales. One rule measured how much of a decline came from a lower average price per item.",
  ),
  associate,
  bullets(
    "Adapted grocery assortment models to help Tesco Mobile decide which handsets to stock in each shop. Repeat purchases were rare, so I used customer embeddings from an autoencoder trained on data from five million customers.",
    impact,
    "Restructured research code and co-developed a Python package to estimate how changes in a product range affect sales and profit. Worked on data processing, impact calculations and automated testing.",
    "Moved a product ranking algorithm out of an API into a Python module and became its main maintainer.",
  ),
];
const ongoing = "Several genes that helped TimeFlies predict age also showed altered activity in neurons from fly models of Alzheimer’s disease. We are testing whether the model assigns these cells to an older or younger age group than the fly’s actual age.";
const research = [
  header,
  intro("I build and evaluate AI agents at AlphaX. At Brown, I developed TimeFlies to study how ageing differs between male and female fruit flies. I still maintain the Python package."),
  heading("Research Experience"),
  ...timeflies,
  ...microscopy,
  heading("Publication"),
  fullPaper,
  detail(link(me.orcid)),
  heading("Ongoing Research"),
  detail(ongoing),
  heading("Education"),
  brown, masters, detail("Selected coursework in " + course + "."), ba, detail(fellowship),
  nextPage("Research Engineering"),
  heading("Industry Experience"),
  ...engineering,
  heading("Independent Projects"),
  rag,
  bullets(
    "Built a study app in React and SwiftUI that searches course readings by keyword and embedding. It checks quotations against the original text and links each answer to the relevant page.",
    ragResult,
  ),
  landscape,
  bullets("Released a Swift app that follows local daylight across 109 landscapes. The Metal renderer uses Core ML depth maps to cast moving shadows on photos."),
  heading("Technical Skills"),
  list(skills),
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
  heading("Ongoing Research"),
  entry("TimeFlies · Ageing in fly models of Alzheimer’s disease", "Brown University"),
  detail(ongoing),
  heading("Teaching and Fellowship"),
  entry("Data Science Fellow · Brown University", "2021"),
  detail("Selected for Brown’s Data Science Fellows programme. Worked with Dr Karianne Bergen on a computing and sustainability module for <i>Machine Learning for the Earth and Environment</i>. Selected readings and wrote activities on the ethics of using machine learning in scientific research."),
  heading("Selected Research Software and Projects"),
  entry("TimeFlies · Python package", "Singh Lab"),
  detail("Researchers can train the classifier on a label from their own single-cell dataset, compare models and use SHAP to examine individual predictions. I maintain the package, which runs from Python or the command line."),
  rag,
  detail("Developed a retrieval-augmented generation (RAG) study app with keyword and vector search. It checks quotations against the source readings. " + ragResult),
  entry("Estimating nightly prices for Los Angeles Airbnb listings", "Brown University, 2023"),
  detail("Turned descriptions of amenities into model inputs and compared linear regression with lasso. Lasso reduced the average absolute error from about $88 per night for the mean-price baseline to $50."),
  detail(link("https://nikolaitennant.com/reports/airbnb/")),
  heading("Industry Experience"),
  alphaX,
  detail("Built a multi-agent system to identify operating sites from company filings and verify their locations against satellite imagery. Our platform engineer and I developed tools for analysts to review evidence and benchmark new versions."),
  dh,
  detail("Developed data quality checks for retail analytics and tested rules for explaining sales changes with large language models. Trained colleagues in Python and PySpark."),
  associate,
  detail("Adapted grocery assortment models for Tesco Mobile. Used embeddings from an autoencoder trained on data from five million customers to help select handsets for each shop."),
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
    me.name, "AI Engineer", "Research Engineer", "Brown University", "Co-first author",
    ...Array.from(content.matchAll(/<a href="[^"]+">([^<]+)<\/a>/g), match => match[1]),
    ...Array.from(content.matchAll(/<h2>([^<]+)<\/h2>/g), match => match[1].replaceAll("&amp;", "&")),
  ];
  const missing = required.filter(value => !text.includes(value));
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
    const content = blocks.join("\n");
    writeFileSync(html, template.replace("{{title}}", title)
      .replace("{{edition}}", short ? "short" : "long")
      .replace("{{paper}}", short ? "letter" : "A4")
      .replace("{{margin}}", short ? "0.5in 0.6in" : "0.65in 0.7in")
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
