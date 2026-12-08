export const personalInfo = {
  name: "Nikolai Tennant",
  title: "AI Engineer",
  subtitle: "I build things that think.",
  location: "London, UK",
  email: "nikolaitennant@gmail.com",
  linkedin: "https://www.linkedin.com/in/nikolai-tennant/",
  github: "https://github.com/nikolaitennant",
  scholar: "https://scholar.google.com/citations?user=ZuRMLPEAAAAJ",
  orcid: "https://orcid.org/0009-0006-0563-2105",
  openAlex: "https://openalex.org/A5114821001",
  semanticScholar: "https://www.semanticscholar.org/author/Nikolai-Tennant/2332751490",
  bio: "Nikolai is an AI engineer in London. At AlphaX he designed and built the multi-agent system that finds and validates where companies operate, and built the review and delivery platform with the company’s platform engineer. At dunnhumby he modelled retail decisions, and at Brown he developed the neural network behind TimeFlies. He still maintains the research software with the Singh Lab. His independent work includes RAG Scholar, a study app for web, iPhone and iPad.",
  citizenship: "Dual US/UK citizen",
};

export const brownFellowship = {
  creditedName: "Nikolai Stambler",
  facultyProfile: "https://vivo.brown.edu/display/kbergen",
  facultyCv: "https://vivo.brown.edu/source-documents/docs/k/kbergen_cv.pdf#page=7",
  course: "https://www.kariannebergen.com/teaching/brown-university/eeps-1340",
};

const dunnhumby = {
  company: "dunnhumby",
  companyUrl: "https://www.dunnhumby.com/who-we-are/",
  companyContext: "helps retailers and brands use shopper data to decide what to stock and how to promote it.",
};

export const experience = [
  {
    id: "naturealpha",
    title: "AI Engineer",
    company: "AlphaX (NatureAlpha)",
    companyUrl: "https://alphax.ai/about.html",
    companyContext: "provides nature, climate and geopolitical risk data for investment portfolios through its platform, API and data feeds. The company reports 3.2 million asset locations linked to securities across its platform.",
    period: "Jan 2026 – Present",
    mapSummary: "Multi-agent orchestration and the infrastructure behind AlphaX’s asset-location data.",
    description:
      "My current focus at AlphaX is its asset-location data. I design and run the multi-agent system that produces it for large financial institutions. I write the orchestration code that decides how agents divide a company investigation, which tools they use to search and scrape public sources, and what evidence they need to link an operating site to a company.",
    story: [
      "My current focus at AlphaX is its asset-location data. I designed and built the multi-agent system that extracts and validates it for large financial institutions. I write the orchestration code that decides how agents divide a company investigation, which tools they use, and what evidence they need to link an operating site to a company.",
      "The agents work with tools I wrote for each stage. They profile the company and its subsidiaries, research its websites and filings, and match what they find against registries and map databases. A fund might hold shares in a mining group while a registry lists a mine under its local operator’s name, so the matching is probabilistic and weighs the evidence linking that operator to the group. Other tools classify each asset, place it on the map, remove duplicates, and send agents back when part of the group’s operations is unaccounted for.",
      "A second set of agents then validates every file before an analyst sees it, checking each record’s logic as well as its location against satellite imagery and map data. I also built, with our platform engineer, the review and delivery platform and cloud services that run many companies in parallel, compare versions of the system against benchmarks and release new ones. We have run 600 companies in a weekend, where validating that many by hand took three weeks. A fund can join the delivered records to its holdings to see which companies depend on mines in water-stressed regions.",
    ],
    product: { name: "Read AlphaX’s published methodology", href: "https://alphax.ai/asset-location-data.html#process" },
    technologies: ["Python", "Multi-agent orchestration", "Statistical modelling", "Geospatial validation"],
  },
  {
    id: "dunnhumby",
    title: "Research Engineer",
    ...dunnhumby,
    period: "Mar 2025 – Jan 2026",
    mapSummary: "Promoted within Customer Decision Sciences. Built automated retail reporting.",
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
    ...dunnhumby,
    period: "Sep 2023 – Mar 2025",
    mapSummary: "Customer profiling and Tesco Mobile’s handset range.",
    description:
      "I modelled which phones Tesco Mobile should stock and built customer profiles that retailers used to understand their shoppers.",
    highlights: [
      { label: "Tesco Mobile", text: "Used autoencoders and data from five million customers to identify handsets for Tesco Mobile’s range." },
      { label: "Customer profiling", text: "Generated £829K+ in measured business value through customer profiling projects." },
      { label: "Engineering", text: "Refactored code, introduced tests and removed external API dependencies." },
    ],
    technologies: ["Python", "SQL", "PySpark", "AWS", "GCP", "Data Pipelines"],
  },
  {
    id: "singh-lab",
    title: "Postgraduate Research Assistant",
    company: "Singh Lab",
    companyUrl: "https://rsinghlab.org/#lab-members:~:text=Nikolai",
    companyContext: "develops machine-learning methods to combine biological datasets and interpret a model’s predictions.",
    period: "2023 – 2025",
    mapSummary: "Developed TimeFlies’ neural network. Co-first author in Scientific Reports.",
    description:
      "I joined Ritambhara Singh’s lab at Brown in summer 2023 and developed the neural network and research software behind TimeFlies. When I started full-time at dunnhumby that September, I continued the research part-time. My appointment ended in 2025. I worked with the team through publication in April 2026 and still help maintain TimeFlies.",
    highlights: [
      { label: "TimeFlies", text: "From gene expression in a single nucleus, our model identified the donor fly’s age group with 94.6% test accuracy. Ananya Pavuluri and I published the work as co-first authors in Scientific Reports in 2026." },
      { label: "Interpreting the model", text: "Ananya and I used SHAP to identify which genes contributed to an age prediction. She and Gunjan Singh then tested one of those leads in living flies." },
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
    academicRecord: "4.0/4.0",
    awarded: "October 2023",
    period: "2022 - 2023",
    achievements: [
      "SenID, a cross-species study of cellular senescence",
      "Sustainable Food Initiative",
      "Brown Club Lacrosse: Won D2 regionals, placed 5th nationals",
    ],
    coursework: [
      "Statistical Learning",
      "Deep Learning",
      "Data Engineering",
      "Machine Learning",
      "Computational Probability & Statistics",
    ],
  },
  {
    degree: "BA in History · Undergraduate Certificate in Data Fluency",
    school: "Brown University",
    location: "Providence, RI",
    academicRecord: "Undergraduate Certificate in Data Fluency",
    awarded: "May 2023",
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
  description: "I built RAG Scholar, a retrieval-augmented generation (RAG) app for students. Upload the lecture notes, handouts and readings for a class, ask a question in your own words, and open the page behind the answer.",
  longDescription: "A student can remember an idea and forget the words their lecturer used. I combined keyword search with embeddings so the app can find the passage either way. It checks each quotation against the original and tests whether the evidence supports the explanation. I built the web app in React and the iPhone and iPad app in SwiftUI. They share private class libraries and conversations through Firebase.",
  evaluationSummary: "I tested the tutor on four MIT OpenCourseWare readings. Of the 12 questions I held back, it answered ten correctly and identified the two the readings couldn’t answer.",
  evaluation: "/reports/rag-scholar/",
  reader: "https://ragscholar.nikolaitennant.com/",
  iosSource: "https://github.com/nikolaitennant/rag_scholar/tree/main/ios-native/RAGScholar",
  github: "https://github.com/nikolaitennant/rag_scholar/tree/main/services/study-answers",
};

export const premierLeague = {
  title: "Premier League projections",
  description: "I combined player performance and bookmaker odds to forecast the outcome of Premier League matches. I compared models on data from 457 games across the 2021/22 and 2022/23 seasons.",
  result: "Draws were the hardest call. In this LightGBM evaluation, the model picked 55 of 61 home wins and only 2 of 30 draws.",
  github: "https://github.com/nikolaitennant/Premier-League-Result-Projections",
  report: "/reports/premier-league/",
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
  credits: "Nikolai developed the image classifiers and evaluated how well they worked across species. Anthony Agudelo carried out the wet-lab work, culturing the cells and imaging their nuclei. Matt Murakami was the third member of the MSc project team.",
  description: "During his MSc at Brown, Nikolai developed SenID’s image classifiers. The team used Cellpose to isolate individual nuclei and compared a custom CNN with a fine-tuned ResNet50. In the revised evaluation, training on both species and testing on mouse nuclei gave a ROC AUC of 0.960. The earlier mouse-to-human evaluation gave 0.848. LIME frequently highlighted the nuclear rim. The team placed second at a hackathon with over 225 participants. The study is unpublished.",
  followUp: "After we built SenID, Anthony Agudelo continued investigating how to recognise a senescent cell. At Brown, he and Nicola Neretti studied hundreds of molecular markers in human cells. Anthony built a classifier using those measurements, taking the question we first explored through nuclear shape into spatial omics.",
  followUpUrl: "https://aging.brown.edu/news/2026-10-15/students-identifying-senescent-cells",
  github: "https://github.com/nikolaitennant/SenID",
  report: "/reports/senid/",
};

export const airbnb = {
  title: "Predicting Airbnb prices in Los Angeles",
  course: "Brown MSc in Data Science · Statistical Learning · April–May 2023",
  description: "In Brown’s graduate Statistical Learning course, our team tested how well a listing’s location, property type and amenities predicted its nightly price. I turned amenity descriptions into model inputs and compared linear regression with lasso on 2022 listings across Los Angeles County.",
  result: "Predicting the same average price for every listing gave an error of about $88 per night. Lasso brought that down to $50. Ordinary linear regression came within cents of lasso, and both underestimated the most expensive listings.",
  poster: "/projects/airbnb/poster.pdf",
  report: "/reports/airbnb/",
  github: "https://github.com/xinrui-wang1/AirbnbPrice",
};

export const cityStudy = {
  title: "Homicide rates in US cities",
  description: "Our team compared homicide rates per 100,000 residents in 1975, 1995 and 2014. We kept cities with a full year of reporting and used k-means and Tableau maps to explore which cities changed groups over time.",
  github: "https://github.com/nikolaitennant/homiciderates",
  report: "/reports/city-homicide-rates/",
};

export const publication = {
  title: "An snRNA-seq aging clock for the fruit fly head sheds light on sex-biased aging",
  authors: "Tennant, N., Pavuluri, A., Singh, G., Cortez, K., O’Connor-Giles, K., Larschan, E., & Singh, R.",
  doi: "https://doi.org/10.1038/s41598-026-48613-0",
  preprint: "https://doi.org/10.1101/2024.11.25.625273",
  repository: "https://github.com/rsinghlab/TimeFlies",
  journal: "Scientific Reports",
  status: "Published · 2026",
  contribution: "I developed the computational methods, model and software for TimeFlies. Ananya Pavuluri and I worked together on explaining and visualising its predictions.",
  software: "TimeFlies is an installable Python package for classifying single-cell data. Researchers can choose a label from their own dataset, compare models on the same held-out cells and use SHAP to see which genes influenced a prediction. The same workflow runs from Python or the command line.",
  softwareGuide: "https://rsinghlab.github.io/TimeFlies/",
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

export const citation = `${publication.authors} (2026). ${publication.title}. ${publication.journal}, 16, Article 17434. ${publication.doi}`;

export const programmingLanguages = ["Python", "SQL", "R", "Rust", "TypeScript", "Swift"];

export const skillAreas = [
  { area: "Multi-agent orchestration and retrieval", tools: ["Model Context Protocol (MCP)", "LangGraph", "LangChain", "FAISS"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I build tools for web discovery and extraction, and write the logic that decides when agents use them or revisit an incomplete investigation." },
    { place: "RAG Scholar", href: "/projects/#rag-scholar", text: "The retrieval-augmented generation (RAG) service I built links an answer to its source passage and page." },
    { place: "Pip", href: "/#pip", text: "The bird on this site uses model tool calls to look up evidence, choose a research figure and guide a visitor through the relevant pages." },
    { place: "dunnhumby", href: "/experience/#dunnhumby", text: "Built a natural language generation system that explains retail performance in writing." },
  ] },
  { area: "Modelling and evaluation", tools: ["scikit-learn", "PyTorch", "TensorFlow", "SHAP"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I use probabilistic record matching to link operators to corporate groups, and geospatial checks to assess whether coordinates fit the site they describe." },
    { place: "dunnhumby", href: "/experience/#dunnhumby-associate", text: "Used autoencoders and data from five million customers to model which phones Tesco Mobile should stock." },
    { place: "SenID", href: "/research/#senid-results", text: "Tested how well a computer vision model trained on images of mouse nuclei recognised senescence in human cells." },
  ] },
  { area: "Data engineering", detail: "I configure databases and build pipelines for data lake ingestion and catalogue loading.", tools: ["PySpark", "BigQuery", "Databricks", "DuckDB", "PostgreSQL"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I built the databases that keep each site record linked to its operator and to the evidence collected during an investigation." },
    { place: "Singh Lab", href: "/research/#contribution", text: "The TimeFlies pipeline prepares gene-expression data and compares classifiers on held-out nuclei. Ananya Pavuluri and I used SHAP to trace predictions back to individual genes." },
    { place: "dunnhumby", href: "/experience/#dunnhumby", text: "Taught new colleagues to process retail data in Python and PySpark." },
  ] },
  { area: "Software and infrastructure", tools: ["FastAPI", "React", "Next.js", "HTML", "CSS", "SwiftUI", "Docker", "AWS", "Google Cloud", "Git", "CI/CD"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I built, with our platform engineer, the review and delivery platform and the cloud services that queue and run company investigations in parallel." },
    { place: "RAG Scholar", href: "/projects/#rag-scholar", text: "Built the React web and SwiftUI clients around a shared Firebase account and a server-side OpenAI service." },
    { place: "dunnhumby", href: "/experience/#dunnhumby-associate", text: "Refactored research code, added automated tests and removed dependencies on external APIs." },
  ] },
];
