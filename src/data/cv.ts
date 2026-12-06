import { education, experience, personalInfo, programmingLanguages, publication, ragScholar, senidResearch } from "./portfolio";

export const cvProfile = "I’m an AI engineer with a research background. At AlphaX, my focus is asset-location data for hedge funds and other institutional investors. I design the multi-agent system that produces it and help build the cloud services and databases it relies on. At dunnhumby, I modelled which phones Tesco Mobile should stock. At Brown, I developed the neural network behind TimeFlies and published the study in Scientific Reports as co-first author with Ananya Pavuluri.";

export const cvLinks = [
  { label: "Portfolio", address: "nikolaitennant.com", href: "https://nikolaitennant.com" },
  { label: "GitHub", address: "github.com/nikolaitennant", href: personalInfo.github },
  { label: "LinkedIn", address: "linkedin.com/in/nikolai-tennant", href: personalInfo.linkedin },
  { label: "Google Scholar", address: personalInfo.scholar.replace("https://", ""), href: personalInfo.scholar },
  { label: "ORCID", address: personalInfo.orcid.replace("https://", ""), href: personalInfo.orcid },
];

const responsibilities: Record<string, string[]> = {
  naturealpha: [
    "Write the orchestration code that assigns agents to investigate subsidiaries, directs web search, scraping and evidence extraction, and sends agents back when a coverage check identifies missing sites.",
    "Develop probabilistic matching methods to assess whether an operator found in one source belongs to the corporate group under investigation. Design geospatial checks to verify site coordinates.",
    "Help build cloud services that run investigations in parallel and databases that track each job and preserve the evidence behind each site record.",
    "Build the mapping and delivery software that prepares verified site records for publication. Funds can link those records to their portfolio holdings. Across its platform, AlphaX reports 3.2 million asset locations linked to securities.",
  ],
  dunnhumby: [
    "Promoted from Associate Research Engineer in March 2025. Designed and maintained a large language model (LLM) reporting system that explained retail performance to business users.",
    "Built modules for cost modelling, impact prediction and dynamic product ranking in Customer Decision Sciences.",
    "Trained new colleagues in Python and PySpark.",
  ],
  "dunnhumby-associate": [
    "Delivered customer profiling projects that generated over £829,000 in measured business value.",
    "Modelled which handsets Tesco Mobile should stock using autoencoders and data from five million customers.",
    "Refactored research code, added automated tests and removed external API dependencies.",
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
  affiliation: "I joined Ritambhara Singh’s lab at Brown after my MSc coursework and continued part-time alongside my role at dunnhumby. My appointment ended in 2025. I worked with the team through publication in April 2026 and still help maintain TimeFlies.",
  authors: "Tennant N, Pavuluri A, et al.",
  title: publication.title,
  reference: "Scientific Reports 16, 17434 (2026). Co-first author with Ananya Pavuluri.",
  doi: publication.doi,
  repository: publication.repository,
  bullets: [
    "Developed the computational method, convolutional neural network and software for TimeFlies. It classified four donor-age groups from single-nucleus gene expression with 94.6% test accuracy (F1 0.945) in the fruit fly head.",
    "Used SHAP with Pavuluri to identify genes that influenced age predictions. Gunjan Singh and Pavuluri showed that reducing the regulator CLAMP in adult neurons shortened fly lifespan.",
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
    description: "Source-grounded answers for students",
    credit: "Independent software project",
    bullets: [
      "Built a Python and FastAPI retrieval service to reduce hallucinations in answers about uploaded documents. A citation opens the passage and page behind a claim so the reader can check it.",
      "Wrote a React web client and a native SwiftUI prototype for iPhone and iPad, with document libraries organised by class and a shared retrieval backend.",
    ],
    href: ragScholar.github,
    linkLabel: "RAG Scholar source code",
    address: "github.com/nikolaitennant/rag_scholar",
  },
];

export const cvEducation = [
  { title: "Master of Science in Data Science", date: education[0].awarded, detail: education[0].academicRecord, coursework: education[0].coursework.slice(0, 3) },
  { title: "Bachelor of Arts in History", date: education[1].awarded, detail: "Focused on the Russian Revolution and the early Soviet Union. Earned Brown’s Undergraduate Certificate in Data Fluency, developed a computing and sustainability module with Dr Karianne Bergen as a Data Science Fellow, and led a Data Science Club team." },
];

export const cvSkills = [
  { label: "Languages", items: programmingLanguages },
  { label: "AI engineering", items: ["Multi-agent orchestration", "Tool calling", "Retrieval-augmented generation (RAG)", "LangGraph", "LangChain", "FAISS"] },
  { label: "Modelling and evaluation", items: ["Statistical modelling", "Entity resolution", "Geospatial validation", "Computer vision", "scikit-learn", "PyTorch", "TensorFlow", "SHAP"] },
  { label: "Data engineering", items: ["Database configuration", "Data lake ingestion", "Catalogue loading", "PySpark", "BigQuery", "Databricks"] },
  { label: "Software and infrastructure", items: ["FastAPI", "React", "SwiftUI", "Docker", "AWS", "Google Cloud", "Automated testing", "CI/CD"] },
];
