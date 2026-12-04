import { airbnb, education, experience, personalInfo, publication, ragScholar, senidResearch, skills } from "./portfolio";

export const cvProfile = "I build production AI systems that map where companies operate. At dunnhumby I developed models for retail decisions. I’m a co-first author of the TimeFlies paper in Scientific Reports, where we showed that a single cell’s gene expression can predict a fly’s age group.";

export const cvLinks = [
  { label: "Portfolio", address: "nikolaitennant.com", href: "https://nikolaitennant.com" },
  { label: "GitHub", address: "github.com/nikolaitennant", href: personalInfo.github },
  { label: "LinkedIn", address: "linkedin.com/in/nikolai-tennant", href: personalInfo.linkedin },
  { label: "Google Scholar", address: personalInfo.scholar.replace("https://", ""), href: personalInfo.scholar },
];

const responsibilities: Record<string, string[]> = {
  naturealpha: [
    "Design and run the multi-agent system behind AlphaX’s asset-location data. It traces a company’s subsidiaries, discovers the sites they operate, gathers evidence for each location and sends agents to investigate gaps in coverage.",
    "Develop statistical entity-matching models to reconcile company and facility records across sources. Build geospatial checks to assess whether coordinates fit the site and its operating context.",
    "Build the mapping and data-delivery software analysts use to study nature and climate risk at individual sites. AlphaX reports 3.2 million asset locations linked to securities across its platform.",
  ],
  dunnhumby: [
    "Designed and maintained a large language model (LLM) reporting system that turned retail performance data into written explanations for business users.",
    "Built modules for cost modelling, impact prediction and dynamic product ranking in Customer Decision Sciences.",
    "Trained new colleagues in Python and PySpark.",
  ],
  "dunnhumby-associate": [
    "Delivered customer profiling projects that generated over £829,000 in measured business value.",
    "Used autoencoders on a dataset of five million customers to optimise Tesco Mobile’s handset assortment.",
    "Refactored research code, added automated tests and removed external API dependencies.",
  ],
};

export const cvExperience = experience
  .filter(role => role.id in responsibilities)
  .map(role => ({ ...role, bullets: responsibilities[role.id] }));

export const cvResearch = {
  lab: "Singh Lab",
  role: "TimeFlies research collaboration",
  dates: experience.find(role => role.id === "singh-lab")!.period,
  affiliation: "Joined as a Research Assistant at Brown University. Continue to maintain the research software.",
  authors: "Tennant N, Pavuluri A, et al.",
  title: publication.title,
  reference: "Scientific Reports 16, 17434 (2026). Co-first author with Ananya Pavuluri.",
  doi: publication.doi,
  bullets: [
    "Developed the computational method, convolutional neural network and software for TimeFlies. It classified four donor-age groups from single-nucleus gene expression with 94.6% test accuracy (F1 0.945) in the fruit fly head.",
    "Used SHAP with Pavuluri to identify genes that influenced age predictions. Collaborators found that disrupting the implicated X-chromosome dosage compensation pathway shortened fly lifespan.",
  ],
};

export const cvProjects = [
  {
    id: "senid",
    title: "SenID",
    description: "Cellular senescence from nuclear microscopy",
    credit: "Unpublished team research with Anthony Agudelo and Matt Murakami",
    bullets: [
      "Carried out wet-lab work to prepare and image roughly 40,000 cycling and 2,000 senescent cells. We segmented individual nuclei with Cellpose and tested whether their shape could distinguish the two groups.",
      "Compared a custom convolutional network with ResNet50. Trained on mouse nuclei and tested on human nuclei, ResNet50 achieved a ROC AUC of 0.848. Our team placed second at a hackathon with over 225 participants.",
    ],
    href: senidResearch.github,
    linkLabel: "SenID source code",
    address: "github.com/nikolaitennant/SenID",
  }, {
    id: "rag-scholar",
    title: "RAG Scholar",
    description: "Source-grounded answers for students",
    credit: "Independent software project",
    bullets: [
      "Built a Python and FastAPI retrieval service to reduce hallucinations in answers about uploaded documents. A citation opens the passage and page behind a claim so the reader can check it.",
      "Wrote a React web client and a native SwiftUI prototype for iPhone and iPad, with document libraries organised by class and a shared retrieval backend.",
    ],
    href: ragScholar.github,
    linkLabel: "RAG Scholar source code",
    address: "github.com/nikolaitennant/rag_scholar",
  }, {
    id: "airbnb",
    title: "Los Angeles Airbnb pricing",
    description: "Statistical learning",
    credit: "Brown University team project",
    bullets: [
      "Modelled nightly rates using Los Angeles County listings. Worked on amenity features, principal component analysis, forward selection, and linear and lasso regression. Lasso’s mean absolute error was about $50 per night, compared with $88 for the mean-price baseline.",
    ],
    href: "https://nikolaitennant.com" + airbnb.poster,
    linkLabel: "Read the statistical learning poster",
    address: "nikolaitennant.com" + airbnb.poster,
  },
];

export const cvEducation = [
  { title: "Master of Science in Data Science", date: education[0].awarded, detail: "Earned an A in every letter-graded master’s course." },
  { title: "Bachelor of Arts in History", date: education[1].awarded, detail: "Undergraduate Certificate in Data Fluency. Data Science Fellow, Data Science Club team lead and Research Assistant in machine learning for the Earth and environment." },
];

export const cvSkills = [
  { label: "Languages", items: skills.Languages },
  { label: "AI engineering", items: ["Multi-agent orchestration", "Tool calling", "Retrieval-augmented generation (RAG)", "LangGraph", "LangChain", "FAISS"] },
  { label: "Modelling and evaluation", items: ["Statistical modelling", "Entity resolution", "Geospatial validation", "Computer vision", "scikit-learn", "PyTorch", "TensorFlow", "SHAP"] },
  { label: "Data engineering", items: ["Database configuration", "Data lake ingestion", "Catalogue loading", "PySpark", "BigQuery", "Databricks"] },
  { label: "Software and infrastructure", items: ["FastAPI", "React", "SwiftUI", "Docker", "AWS", "Google Cloud", "Automated testing", "CI/CD"] },
];
