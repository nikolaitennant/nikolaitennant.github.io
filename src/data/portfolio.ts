export const personalInfo = {
  name: "Nikolai Tennant",
  title: "AI Engineer",
  subtitle: "I build things that think.",
  location: "London, UK",
  email: "nikolaitennant@gmail.com",
  linkedin: "https://www.linkedin.com/in/nikolai-tennant/",
  github: "https://github.com/nikolaitennant",
  bio: "Nikolai is an AI engineer in London. He studied history and data science at Brown, built machine-learning and business reporting systems at dunnhumby, and now develops AI at NatureAlpha. He also studies ageing with Brown’s Singh Lab and builds independent software projects.",
  citizenship: "Dual US/UK citizen",
};

export const experience = [
  {
    id: "naturealpha",
    title: "AI Engineer",
    company: "NatureAlpha",
    companyUrl: "https://www.naturealpha.ai/about",
    period: "Jan 2026 – Present",
    description:
      "Give the system a company and it works out where that business operates. I build the agents, tools and software that run that investigation for AlphaX. A mine can operate under a local subsidiary’s name, appear twice in industry data and still be missing from the parent company’s map. Finding it, placing it accurately and knowing what else to look for are all part of the job.",
    product: { name: "AlphaX’s published methodology", href: "https://alphax.ai/asset-location-data.html" },
    highlights: [
      { label: "Directing the investigation", text: "I build the orchestration that lets a lead agent profile a company and its subsidiaries, divide the search between agents and bring their findings back together. The plan changes as they learn which businesses, countries and types of site the company actually operates." },
      { label: "Finding and placing sites", text: "I develop the tools agents use to match operators across industry datasets, discover facilities on the web and establish their coordinates. A match on a company name and a pin at its head office can both look convincing. The system checks the operating site, its evidence and how precisely it has been located." },
      { label: "Knowing what’s missing", text: "I build checks for duplicate sites, implausible coordinates and gaps in a company’s footprint. If a business operates in a country where the agents found nothing, the system can send them back to investigate before it delivers the data." },
      { label: "Running and delivering the work", text: "I build the software that queues companies, runs and resumes investigations, tracks their cost and delivers the resulting datasets. Each site carries its operating context and sources into AlphaX, where investors can assess exposure to nature, climate and geopolitical risk. AlphaX reports 3.2 million locations linked to securities across the platform." },
    ],
    technologies: ["Python", "Agentic Orchestration", "MCP", "Entity Resolution", "Model Evaluation"],
  },
  {
    id: "dunnhumby",
    title: "Research Engineer",
    company: "dunnhumby",
    period: "Mar 2025 – Jan 2026",
    description:
      "After my promotion in Customer Decision Sciences, I designed and maintained a language-model system for automated business reporting and analysis.",
    highlights: [
      { label: "Decision modelling", text: "Built modules for cost modelling, impact prediction and dynamic product ranking." },
      { label: "Teaching", text: "Trained new hires in Python and PySpark." },
    ],
    technologies: ["Python", "SQL", "PySpark", "AWS", "GCP", "Machine Learning"],
    promotion: true,
  },
  {
    id: "dunnhumby-associate",
    title: "Associate Research Engineer",
    company: "dunnhumby",
    period: "Sep 2023 – Mar 2025",
    description:
      "I worked on customer decision science in retail, from choosing a handset assortment to understanding customer groups.",
    highlights: [
      { label: "Tesco Mobile", text: "Used autoencoders to optimise handset assortment on a dataset of five million customers." },
      { label: "Customer profiling", text: "Generated £829K+ in measured business value through customer profiling projects." },
      { label: "Engineering", text: "Refactored code, introduced tests and removed external API dependencies." },
    ],
    technologies: ["Python", "SQL", "PySpark", "AWS", "GCP", "Data Pipelines"],
  },
  {
    id: "singh-lab",
    title: "Research Assistant",
    company: "Singh Lab, Brown University",
    period: "May 2023 – Present",
    description:
      "Developed deep-learning and computational genomics pipelines for ageing research as part of IISAGE, an NSF-funded collaboration across 11 laboratories.",
    highlights: [
      { label: "TimeFlies", text: "Co-first author of a Scientific Reports paper on predicting a fruit fly’s age from gene expression." },
      { label: "My contribution", text: "Developed the computational methods, model and software, and worked on explaining the model’s predictions." },
      { label: "Ongoing research", text: "Testing whether TimeFlies assigns cells from Alzheimer’s-model flies an older or younger age than the fly’s known age." },
    ],
    technologies: ["Python", "Deep Learning", "CNN", "Genomics", "Single-cell Analysis"],
  },
];

export const education = [
  {
    degree: "MSc Data Science",
    school: "Brown University",
    location: "Providence, RI",
    gpa: "4.0/4.0",
    period: "2022 - 2023",
    achievements: [
      "Singh Lab Research Assistant",
      "Sustainable Food Initiative",
      "Brown Club Lacrosse: Won D2 regionals, placed 5th nationals",
    ],
    coursework: [
      "Statistical Learning",
      "Machine Learning",
      "Deep Learning",
      "Data Engineering",
      "Computational Probability & Statistics",
    ],
  },
  {
    degree: "BA History (Data Science minor)",
    school: "Brown University",
    location: "Providence, RI",
    gpa: "3.6/4.0",
    period: "2018 - 2022",
    achievements: [
      "Data Science Club Team Lead",
      "Data Science Fellow",
      "Research Assistant, ML for Earth & Environment",
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Applied Statistics",
      "Linear Algebra",
      "Intro to Econometrics",
      "Cybersecurity Ethics",
    ],
  },
];

export const ragScholar = {
  title: "RAG Scholar",
  description: "I built RAG Scholar to reduce hallucinations in AI answers. Designed for students, it uses retrieval-augmented generation (RAG) to find relevant passages in the documents they upload. A citation opens the passage and page, so the reader can check whether the evidence supports the answer.",
  longDescription: "I wrote the retrieval service in Python and FastAPI and built the iPhone and iPad app in SwiftUI. In document mode the model is instructed to cite factual claims and say when the documents lack an answer. People can organise sources by subject. The native app has no public App Store release. The source code is public and the separate web demo requires sign-in.",
  iosSource: "https://github.com/nikolaitennant/rag_scholar/tree/feature/sidebar-navigation/ios-native/RAGScholar",
  github: "https://github.com/nikolaitennant/rag_scholar",
  demo: "https://ragscholarai.web.app",
};

export const premierLeague = {
  title: "Premier League projections",
  description: "I combined player performance and bookmaker odds to forecast the outcome of Premier League matches. I compared models on data from 457 games across the 2021/22 and 2022/23 seasons.",
  result: "Draws were the hardest call. In this LightGBM evaluation, the model picked 55 of 61 home wins and only 2 of 30 draws.",
  github: "https://github.com/nikolaitennant/Premier-League-Result-Projections",
  report: "https://github.com/nikolaitennant/Premier-League-Result-Projections/blob/main/report/final%20report.pdf",
};

export const flowStudio = {
  title: "Flow Studio",
  description: "A prototype for planning a timed Vinyasa class. An instructor can lock a sequence they like, change the time available and regenerate the other sections. The planner uses a graph of poses and transitions and keeps a history of edits.",
};
export const earendil = {
  title: "Earendil",
  description: "A friend and I are building a tool for exploring how a real-world event might unfold. It brings news and source material into a multi-agent simulation, then lets you inspect the run and question the agents about their responses.",
  foundation: "Our prototype builds on the open-source MiroFish simulation engine.",
};

export const senidResearch = {
  motivation: "Senescent cells have stopped dividing, but cells can stop dividing for other reasons. Researchers usually look for several molecular signs together. We asked how much of that distinction a model could recover from one image of the nucleus, and whether what it learned in mice would hold up in humans.",
  description: "In this unpublished team project, we used Cellpose to isolate individual nuclei and compared a custom CNN with a fine-tuned ResNet50. With the revised split, training on human and mouse images and testing on mouse images gave a ROC AUC of 0.96. The earlier mouse-to-human evaluation gave 0.848. LIME frequently highlighted the nuclear rim. We placed second at a hackathon with over 225 participants.",
  followUp: "After we built SenID, Anthony Agudelo continued investigating how to recognise a senescent cell. At Brown, he and Nicola Neretti studied hundreds of molecular markers in human cells. Anthony built a classifier using those measurements, taking the question we first explored through nuclear shape into spatial omics.",
  followUpUrl: "https://aging.brown.edu/news/2026-10-15/students-identifying-senescent-cells",
  github: "https://github.com/nikolaitennant/SenID",
  report: "https://github.com/nikolaitennant/SenID/blob/main/Report/SenID%20-%20Write%20up.pdf",
};

export const airbnb = {
  title: "What sets the nightly price of an LA Airbnb?",
  description: "For a team project at Brown, we studied 2022 listings across Los Angeles County. I worked on amenity data, principal component analysis, forward selection, and the linear and lasso regression models.",
  result: "Lasso missed the nightly price by about $50 on average. Predicting the same mean price for every listing missed by $88. Ordinary linear regression finished within a few cents of lasso.",
  poster: "/projects/airbnb/poster.pdf",
  github: "https://github.com/xinrui-wang1/AirbnbPrice",
};

export const cityStudy = {
  title: "Homicide rates in US cities",
  description: "Our team compared homicide rates per 100,000 residents in 1975, 1995 and 2014. We kept cities with a full year of reporting and used k-means and Tableau maps to explore which cities changed groups over time.",
  github: "https://github.com/nikolaitennant/homiciderates",
  report: "https://github.com/nikolaitennant/homiciderates/blob/main/report/Report.pdf",
};

export const publication = {
  title: "An snRNA-seq aging clock for the fruit fly head sheds light on sex-biased aging",
  authors: "Tennant, N.*, Pavuluri, A.*, Singh, G., Cortez, K., O’Connor-Giles, K., Larschan, E. & Singh, R. (*Equal contribution)",
  journal: "Scientific Reports",
  status: "Published · 2026",
  contribution: "I worked on the computational methodology, model development, and software, and contributed to model explanation and visualisation.",
  alzheimersFinding: "In the published study, several genes that helped TimeFlies recognise ageing also showed altered activity in neurons from fly models of Alzheimer’s disease compared with flies of the same age.",
  alzheimersQuestion: "We’re now testing whether the clock assigns those cells to an older or younger age group than we’d expect from the fly’s actual age. A consistent gap could show us which cell types change most in ways that resemble ageing.",
  benchmark: "A team at the University of Washington has invited us to include TimeFlies in a proposed comparison of transcriptomic ageing clocks. Our clock predicts four age groups. Many others give an age in days or years. With few independent fly datasets available, we’re discussing how to make that comparison fair.",
  link: "https://www.nature.com/articles/s41598-026-48613-0",
  description:
    "Co-developed TimeFlies, a deep-learning model that estimates donor age from single-nucleus RNA sequencing data. It achieved 94.6% accuracy and a 0.945 F1 score in the fruit fly head.",
  longDescription:
    "As part of the NSF-funded IISAGE initiative, developed TimeFlies as a single-cell transcriptomic ageing clock that classifies donor age based on genome-wide gene expression. Used explainability methods to identify key biomarker genes including lncRNA:roX1, validated experimentally with in vivo survival studies. Sex-specific clocks revealed significant differences in ageing pathways between males and females.",
  keyFindings: [
    "1D CNN with 94.6% accuracy and 0.945 F1",
    "Model generalises across cell types in the fly head",
    "Identified sex-biased ageing signatures",
    "Validated with in vivo survival studies",
  ],
  collaboration: "NSF-funded IISAGE initiative across 11 research institutions",
};

export const skills = {
  "Agentic AI": ["Orchestration", "RAG", "Entity Resolution", "LangGraph", "LangChain", "FAISS"],
  "Model development": ["Evaluation", "PyTorch", "TensorFlow", "NLP", "Computer Vision", "Statistical Modelling"],
  "Data & infrastructure": ["Geospatial Validation", "PySpark", "BigQuery", "Databricks", "Docker", "AWS", "Google Cloud", "CI/CD"],
  "Languages": ["Python", "SQL", "R", "Rust", "TypeScript", "Swift"],
};
