import { education, experience, personalInfo, programmingLanguages, publication, ragScholar, senidResearch } from "./portfolio";

export const cvProfile = "At AlphaX, I help investors identify the mines, factories and other sites that companies in their portfolios operate. Previously, I was a Research Engineer on dunnhumby’s Data Science Engineering team. At Brown, I used machine learning to study the biology of ageing. Ananya Pavuluri and I are co-first authors of the TimeFlies study in Scientific Reports.";

export const cvLinks = [
  { label: "Portfolio", address: "nikolaitennant.com", href: "https://nikolaitennant.com" },
  { label: "GitHub", address: "github.com/nikolaitennant", href: personalInfo.github },
  { label: "LinkedIn", address: "linkedin.com/in/nikolai-tennant", href: personalInfo.linkedin },
  { label: "Google Scholar", address: personalInfo.scholar.replace("https://", ""), href: personalInfo.scholar },
  { label: "ORCID", address: personalInfo.orcid.replace("https://", ""), href: personalInfo.orcid },
];

const responsibilities: Record<string, string[]> = {
  naturealpha: [
    "Designed and built the multi-agent extraction and validation system behind AlphaX’s asset-location data. Its agents work with tools I wrote for company and subsidiary profiling, web and filings research, probabilistic entity resolution and deduplication, asset classification, geocoding, and geospatial validation against satellite imagery and map data.",
    "Built the review and delivery platform with our platform engineer. It lets us run production batches at scale, compare versions of the system against benchmarks and release new ones. We have run 600 companies in a weekend, where validating that many by hand took three weeks.",
    "Help process monthly data files in BigQuery on Google Cloud, deliver data to financial institutions and run one-off client projects.",
  ],
  dunnhumby: [
    "Promoted to Research Engineer in March 2025 after rotations in applied data science and data engineering.",
    "Maintained PySpark pipelines and CI/CD jobs for retail analytics on the Data Science Engineering team within Customer Decision Sciences.",
    "Built a reusable framework to validate outputs across retail analytics modules. It combined shared checks with rules specific to each module and supported pandas and PySpark DataFrames.",
    "Developed and tested sales analysis rules for our team’s reporting system, which combined a rules engine with large language models to explain changes in retail performance.",
    "Built cost modelling and product ranking modules. Trained new colleagues in Python and PySpark.",
  ],
  "dunnhumby-associate": [
    "Focused on handset selection for Tesco Mobile during my applied data science rotation. I adapted grocery assortment models to each shop’s space constraints and the scarcity of repeat phone purchases, using autoencoder embeddings from five million customers as one input.",
    "Led customer profiling projects that generated over £829,000 in measured business value.",
    "Restructured research code and co-developed a reusable Python package to predict how adding or removing products would affect sales and profit. Contributed to data processing, impact calculations and automated testing.",
    "Moved a product ranking algorithm from an API into a Python module and became its main maintainer.",
  ],
};

export const cvExperience = experience
  .filter(role => role.id in responsibilities)
  .map(role => ({ ...role, bullets: responsibilities[role.id] }));

const labAppointment = experience.find(role => role.id === "singh-lab")!;
export const cvResearch = {
  lab: labAppointment.company,
  role: labAppointment.title,
  dates: labAppointment.period,
  affiliation: "In Ritambhara Singh’s lab at Brown University, we studied how gene expression changes with age in male and female fruit flies. I joined during my MSc and continued part-time alongside my work at dunnhumby. My appointment ended in 2025, and I still maintain the TimeFlies software.",
  authors: "Tennant N, Pavuluri A, et al.",
  title: publication.title,
  reference: "Scientific Reports 16, 17434 (2026). Co-first author with Ananya Pavuluri.",
  doi: publication.doi,
  repository: publication.repository,
  bullets: [
    "Developed the computational method, convolutional neural network and software for TimeFlies. Using gene expression from individual nuclei in fly heads, the model distinguished four age groups with 94.6% test accuracy (F1 0.945).",
    "Used SHAP with Pavuluri to identify genes that influenced age predictions. In follow-up experiments, Gunjan Singh and Pavuluri found that reducing CLAMP in adult neurons shortened lifespan in both sexes, with a larger effect in males.",
  ],
};

export const cvProjects = [
  {
    id: "senid",
    title: "SenID",
    description: "Cellular senescence from nuclear microscopy",
    credit: "MSc research with Anthony Agudelo and Matt Murakami · 2023",
    bullets: [
      "Developed image classifiers to distinguish senescent from cycling cells by nuclear shape. Anthony cultured and imaged the cells, producing a dataset of roughly 40,000 cycling and 2,000 senescent cells.",
      "Compared a custom convolutional network with ResNet50. Trained on mouse nuclei and tested on human nuclei, ResNet50 achieved a ROC AUC of 0.848. Our team placed second at a hackathon with over 225 participants.",
    ],
    href: senidResearch.github,
    linkLabel: "SenID source code",
    address: "github.com/nikolaitennant/SenID",
  }, {
    id: "rag-scholar",
    title: "RAG Scholar",
    description: "Retrieval-augmented generation for students",
    credit: "Independent software project",
    bullets: [
      "Built a RAG study app in React and SwiftUI with keyword and vector search across private class libraries in Firebase.",
      "Tested it on 12 held-out questions using MIT OpenCourseWare readings. It gave 10 correct answers with supporting pages and flagged the two questions the readings couldn’t answer.",
    ],
    href: ragScholar.reader,
    linkLabel: "Open the study workspace",
    address: "ragscholar.nikolaitennant.com",
  },
];

export const cvEducation = [
  { title: "Master of Science in Data Science", date: education[0].period.replace(" - ", " – "), detail: education[0].academicRecord, coursework: education[0].coursework.slice(0, 3) },
  { title: "Bachelor of Arts in History", date: education[1].period.replace(" - ", " – "), detail: "Focused on the Russian Revolution and the early Soviet Union. Earned the Undergraduate Certificate in Data Fluency alongside my degree and led a team in Brown’s Data Science Club." },
  { title: "Data Science Fellow", date: "2021", detail: "Selected through a separate application to Brown’s Data Science Fellows programme. Developed a module on computing and sustainability with Dr Karianne Bergen for her course Machine Learning for the Earth and Environment." },
];

export const cvSkills = [
  { label: "Languages", items: programmingLanguages },
  { label: "AI engineering", items: ["Multi-agent orchestration", "Agent evaluation", "Tool calling", "Retrieval-augmented generation (RAG)", "LangGraph", "LangChain", "FAISS"] },
  { label: "Modelling and evaluation", items: ["Statistical modelling", "Entity resolution", "Geospatial validation", "Computer vision", "scikit-learn", "PyTorch", "TensorFlow", "SHAP"] },
  { label: "Data engineering", items: ["PySpark", "pandas", "BigQuery", "Databricks", "DuckDB", "PostgreSQL", "Data validation", "Database configuration", "Data lake ingestion", "Catalogue loading"] },
  { label: "Software and infrastructure", items: ["FastAPI", "React", "Next.js", "SwiftUI", "AppKit", "Metal", "Docker", "AWS", "Google Cloud", "Automated testing", "CI/CD"] },
];
