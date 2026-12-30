export const personalInfo = {
  name: "Nikolai Tennant",
  title: "AI Engineer",
  subtitle: "I build things that think.",
  location: "London, UK",
  email: "nikolaitennant@gmail.com",
  linkedin: "https://www.linkedin.com/in/nikolai-tennant/",
  github: "https://github.com/nikolaitennant",
  scholar: "https://scholar.google.com/citations?user=ZuRMLPEAAAAJ",
  researchGate: "https://www.researchgate.net/profile/Nikolai-Tennant",
  orcid: "https://orcid.org/0009-0006-0563-2105",
  openAlex: "https://openalex.org/A5114821001",
  semanticScholar: "https://www.semanticscholar.org/author/Nikolai-Tennant/2332751490",
  bio: "Nikolai is an AI engineer in London and independently studies the biology of ageing. At AlphaX he designed and built the software that coordinates AI agents to find and verify companies’ physical assets. He and the platform engineer built the infrastructure for running investigations in parallel and benchmarking releases. Previously, he was a Research Engineer on dunnhumby’s Data Science Engineering team. At dunnhumby he rebuilt the grocery assortment logic for Tesco Mobile’s handset range. His current research asks whether a more accurate ageing clock identifies genes whose behaviour is more likely to recur in an independent study. He is also exploring whether cell images can help predict subsequent division. At Brown he developed SenID’s image classifiers and the neural network behind TimeFlies, a single-cell ageing clock. He turned the TimeFlies analysis scripts into a Python package. That work led him to build and release Clocksmith, an open-source toolkit for researchers studying ageing. He continued working with the Singh Lab part-time while employed at dunnhumby and still maintains the model code. In TimeFlies, Nikolai and Ananya Pavuluri traced predictions back to genes. Their findings led Gunjan Singh and Pavuluri to test the role of CLAMP in adult flies. He is interested in pursuing similar questions in human health, including whether changes in gene activity that help predict an age-related disease can also point to its causes. This is an open research question. He and Ananya Pavuluri are co-first authors of the TimeFlies study in Scientific Reports. He also built RAG Scholar, a study app for web, iPhone and iPad, and Living Landscapes, a wallpaper app for macOS and Windows.",
  citizenship: "Dual US/UK citizen",
};

export const researchProfileLinks = [
  { label: "Google Scholar", href: personalInfo.scholar },
  { label: "ORCID", href: personalInfo.orcid },
  { label: "ResearchGate", href: personalInfo.researchGate },
];

export const dataFluency = {
  programme: "https://dsi.brown.edu/academics/undergraduate-programs/certificate-data-fluency",
  certificates: "https://admission.brown.edu/ask/about-brown",
  requirements: "The Data Fluency programme combines computing, data science and data ethics with an advanced elective. Students also apply those skills through research, teaching, an internship or work in their main field.",
};

export const brownFellowship = {
  programme: "https://dsi.brown.edu/academics/undergraduate-programs/data-science-fellows",
  selection: "Nikolai applied separately to Brown’s Data Science Fellows programme and was selected for the 2021 cohort. Selection as a Fellow was independent of his Undergraduate Certificate in Data Fluency. He held the fellowship as an undergraduate.",
  contribution: "He developed a computing and sustainability module with Dr Karianne Bergen for Machine Learning for the Earth and Environment. He selected readings and wrote activities on the ethics of using machine learning in scientific research.",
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

export const handsetStudy = {
  problem: "Each shop had limited space. In grocery, repeat purchases give us clues about which products shoppers would buy in place of one another. Customers can go years between phones, so the inputs we used for groceries told us very little about which handsets were substitutes.",
  method: "I rebuilt the assortment logic for handsets. That meant redesigning the inputs to the composite substitution score, which estimates how readily a shopper would choose one phone in place of another. Using an autoencoder trained on data from five million customers, I derived an embedding for each customer. These embeddings were one of the main inputs.",
};

export const alphaXResult = "In one internal run, the system processed 600 companies in a single weekend.";

export const experience = [
  {
    id: "naturealpha",
    title: "AI Engineer",
    company: "AlphaX (NatureAlpha)",
    companyUrl: "https://alphax.ai/about.html",
    companyContext: "provides asset-level intelligence to institutional investors, helping them assess nature, climate and geopolitical risks across their portfolios. Its platform covers more than 12,000 companies and over eight million geolocated facilities, including 3.2 million locations linked to securities.",
    period: "Jan 2026 – Present",
    mapSummary: "Finding missing sites and keeping many AI investigations running in parallel.",
    description:
      "For AlphaX’s Asset Location Data (ALD) product, I designed and built the software that coordinates AI agents as they find and verify the sites a company operates.",
    story: [
      "A fund might hold shares in a mining group while a public registry lists one of its mines under a local subsidiary’s name. Linking the two lets the fund assess its exposure to water stress at that mine.",
      "I wrote the orchestration code that divides up an investigation and decides which tools to use. I developed tools for company and subsidiary profiling, web and filings research, probabilistic entity resolution, asset classification, geocoding and deduplication.",
      "Validation agents use geospatial tools to check locations against map data and satellite imagery. They cross-check sources to verify who operates each site and whether it is still active.",
      "Every site we find could be correct and we could still miss an entire region. Coverage tools flag gaps by region and asset type and direct further searches for missing sites.",
      alphaXResult,
      "I built scheduling and recovery logic so new investigations can run alongside corrections and rechecks within external service limits. If one job fails, unrelated investigations can continue and eligible jobs can resume. I also developed tools to forecast the workload.",
      "Our platform engineer and I co-developed the review and delivery platform and the cloud services that run investigations in parallel. We benchmark new versions before release.",
      "I also use BigQuery on Google Cloud to help prepare data from several AlphaX products for monthly delivery to financial institutions.",
    ],
    product: { name: "Read AlphaX’s published methodology", href: "https://alphax.ai/asset-location-data.html#process" },
    technologies: ["Python", "Multi-agent orchestration", "Statistical modelling", "Geospatial validation", "BigQuery", "Google Cloud"],
  },
  {
    id: "dunnhumby",
    title: "Research Engineer",
    ...dunnhumby,
    period: "Mar 2025 – Jan 2026",
    mapSummary: "Promoted from Associate Research Engineer. Built retail planning software and maintained PySpark pipelines.",
    description:
      "In March 2025, I was promoted to Research Engineer on dunnhumby’s Data Science Engineering team within Customer Decision Sciences. I maintained PySpark pipelines and CI/CD jobs for retail analytics and built software for cost modelling, impact prediction and product ranking.",
    highlights: [
      { label: "Retail reporting", text: "Our team combined a rules engine with large language models to explain changes in retail performance. I developed and tested reporting rules that could show, for example, how much of a sales decline came from a lower average price per item." },
      { label: "Data quality", text: "I built a reusable framework to validate outputs across retail analytics modules. Each module could combine its own rules with standard checks for missing values, duplicate records and row counts. The framework supported both pandas and PySpark DataFrames." },
      { label: "Engineering practice", text: "I updated CI/CD templates across several modules and trained new colleagues in Python and PySpark." },
    ],
    technologies: ["Python", "SQL", "pandas", "PySpark", "Data validation", "CI/CD"],
  },
  {
    id: "dunnhumby-associate",
    title: "Associate Research Engineer",
    ...dunnhumby,
    period: "Sep 2023 – Mar 2025",
    mapSummary: "Rebuilt the assortment logic behind Tesco Mobile’s in-store handset selection.",
    description:
      "My main project was helping Tesco Mobile decide which handsets to stock in each shop.",
    study: handsetStudy,
    profiling: "I also led separate customer profiling projects that generated over £829,000 in measured business value.",
    highlights: [
      { label: "Impact prediction", text: "If a shop stops selling a product, how much will shoppers spend on alternatives? I restructured the research code behind that model and then worked with a colleague to turn it into a reusable Python package. I helped develop the code that processed proposed range changes and estimated their impact on sales and profit, then wrote automated tests for the full workflow." },
      { label: "Product ranking", text: "I moved a product ranking algorithm out of an API and into a Python module. I separated data preparation from ranking, became the main maintainer and released new features." },
    ],
    technologies: ["Python", "SQL", "PySpark", "Autoencoders", "Assortment logic", "Data pipelines"],
  },
  {
    id: "singh-lab",
    title: "Postgraduate Research Assistant",
    company: "Singh Lab",
    companyUrl: "https://rsinghlab.org/121-2/#:~:text=TimeFlies",
    companyContext: "develops machine-learning methods to combine biological datasets and interpret a model’s predictions.",
    period: "2023 – 2025",
    mapSummary: "Built the neural network behind TimeFlies, an ageing clock for fruit flies.",
    description:
      "In Ritambhara Singh’s lab at Brown, we studied how gene expression changes with age in male and female fruit flies. I joined in summer 2023 and developed the neural network behind TimeFlies, our single-cell ageing clock. I continued the research part-time when I joined dunnhumby that September. My appointment ended in 2025. I worked with the team through publication in April 2026 and still help maintain the model code.",
    highlights: [
      { label: "TimeFlies", text: "Our model predicted a fly’s age group from gene expression in a single nucleus with 94.6% accuracy on held-out nuclei." },
      { label: "Interpreting the model", text: "Ananya Pavuluri and I used SHAP to identify which genes contributed to an age prediction. She and Gunjan Singh then tested one of those leads in living flies." },
      { label: "Published work", text: "Ananya Pavuluri and I share first authorship of the TimeFlies paper in Scientific Reports." },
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
  rankingResult: "The order students uploaded their readings used to affect which passages came back. I changed the search to rank passages across all six papers together. On 736 QASPER questions, the first eight results contained a complete set of supporting passages 58.0% of the time, up from 42.8% with the same MiniLM model.",
  evaluationSummary: "I tested the tutor on four MIT OpenCourseWare readings. Of the 12 questions I held back, it answered ten correctly and identified the two the readings couldn’t answer.",
  evaluation: "/reports/rag-scholar/",
  reader: "https://ragscholar.nikolaitennant.com/",
  iosSource: "https://github.com/nikolaitennant/rag_scholar/tree/main/ios-native/RAGScholar",
  github: "https://github.com/nikolaitennant/rag_scholar/tree/main/services/study-answers",
};

export const premierLeague = {
  title: "Premier League forecasts",
  explorer: "/projects/football/",
  description: "I combined player performance and bookmaker odds to forecast the outcome of Premier League matches. I compared models on data from 457 games across the 2021/22 and 2022/23 seasons.",
  result: "Draws were the hardest call. In this LightGBM evaluation, the model picked 55 of 61 home wins and only 2 of 30 draws.",
  github: "https://github.com/nikolaitennant/Premier-League-Result-Projections",
  report: "/reports/premier-league/",
};

export const flowStudio = {
  title: "Flow Studio",
  description: "A prototype for planning a timed Vinyasa class. An instructor can lock a sequence they like, change the time available and regenerate the other sections. The planner uses a graph of poses and transitions and keeps a history of edits.",
};
const firstLight = [
  { time: "03:30", label: "Night" },
  { time: "04:00", label: "First light" },
  { time: "04:30", label: "Dawn" },
  { time: "05:00", label: "Sunrise" },
];
const lastLight = [
  { time: "21:30", label: "Dusk" },
  { time: "22:00", label: "Twilight" },
  { time: "23:00", label: "Night" },
];

export const livingLandscapes = {
  title: "Living Landscapes",
  origin: "I built this wallpaper app for the team at AlphaX and brought it to both Mac and Windows.",
  description: "Watch the daylight change across 109 landscapes or use your own photo or film. Free for macOS 13 and later and 64-bit Windows 10 and 11.",
  preview: "Drag the clock to change the light or tap either image to play the video.",
  image: "/projects/living-landscapes/dunes/0500.webp",
  imageAlt: "A Namib sand dune at sunrise, its sharp crest casting a long curved shadow across orange sand",
  dayFrames: [
    ...firstLight,
    { time: "06:00", label: "Early morning" },
    { time: "12:00", label: "Midday" },
    { time: "19:30", label: "Evening" },
    { time: "20:30", label: "Golden hour" },
    { time: "21:00", label: "Sunset" },
    ...lastLight,
  ],
  // The low sun accentuates noise in this photograph’s estimated terrain.
  // Use the released renderer’s actual frames on either side of that interval.
  namibFrames: [
    ...firstLight,
    { time: "09:00", label: "Morning" },
    { time: "12:00", label: "Midday" },
    { time: "15:00", label: "Afternoon" },
    { time: "21:05", label: "Golden hour" },
    { time: "21:15", label: "Sunset" },
    ...lastLight,
  ],
  dayStart: 3,
  dayLabel: "A Namib sand dune as Living Landscapes lights it through a day, from night through dawn, sunrise, midday, golden hour and dusk",
  photoTitle: "Sculpted dunes",
  photoCredit: "Andrew Svk",
  photoSource: "https://unsplash.com/photos/0s9oD70F-l4",
  photoLicense: "Unsplash License",
  photoLicenseUrl: "https://unsplash.com/license",
};

export const earendil = {
  title: "Earendil",
  description: "A friend and I are building a tool for exploring how a real-world event might unfold. It brings news and source material into a multi-agent simulation, then lets you inspect the run and question the agents about their responses.",
  foundation: "Our prototype builds on the open-source MiroFish simulation engine.",
};

export const senidResearch = {
  background: "One of the hallmarks of ageing is the gradual build-up of senescent cells in our tissues. Although these cells have stopped dividing, they can still release signals that promote inflammation. Researchers are investigating whether this inflammation contributes to age-related diseases such as Alzheimer’s.",
  motivation: "To study that link, researchers first need to identify senescent cells, usually by looking for a combination of molecular markers. We asked whether a neural network could recognise a senescent cell from a single image of its nucleus.",
  credits: "Nikolai developed the image classifiers and evaluated how well they worked across species. Anthony Agudelo carried out the wet-lab work, culturing the cells and imaging their nuclei. Matt Murakami was the third member of the MSc project team.",
  description: "During his MSc at Brown, Nikolai developed SenID’s image classifiers. The team used Cellpose to isolate individual nuclei and compared a custom CNN with a fine-tuned ResNet50. On human nuclei, ResNet50 achieved a ROC AUC of 0.947 after training on human cells, 0.919 after training on both species and 0.848 after training on mouse cells. A separate mouse evaluation with a revised split gave 0.960. LIME frequently highlighted the nuclear rim. The team placed second at a hackathon with over 225 participants. The study is unpublished.",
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

export const clocksmithRelease = {
  date: "Dec 2026",
  pypi: "https://pypi.org/project/clocksmith/",
  manual: "https://nikolaitennant.com/clocksmith/",
  repository: "https://github.com/nikolaitennant/clocksmith",
};
export const clocksmithPurpose = "an open-source Python toolkit for building, interpreting and testing ageing clocks from single-cell and single-nucleus RNA sequencing data";
export const clocksmithDescription = "I built and released Clocksmith, " + clocksmithPurpose + ". Researchers can trace predictions to genes, hold out entire animals for testing and apply a trained clock to data from another study.";

export const publication = {
  title: "An snRNA-seq aging clock for the fruit fly head sheds light on sex-biased aging",
  authors: "Tennant, N., Pavuluri, A., Singh, G., Cortez, K., O’Connor-Giles, K., Larschan, E., & Singh, R.",
  doi: "https://doi.org/10.1038/s41598-026-48613-0",
  preprint: "https://doi.org/10.1101/2024.11.25.625273",
  repository: "https://github.com/rsinghlab/TimeFlies",
  journal: "Scientific Reports",
  status: "Published · 2026",
  contribution: "I developed the computational methods, model and software for TimeFlies. Ananya Pavuluri and I worked together on explaining and visualising its predictions.",
  software: "I wrote the Python code that trains and evaluates the TimeFlies ageing clock. The code lets researchers compare five models on the same held-out nuclei and use SHAP to see which genes influenced a particular prediction.",
  softwareGuide: "https://rsinghlab.github.io/TimeFlies/",
  alzheimersFinding: "In our TimeFlies study, some genes that influenced the clock’s predictions also differed in expression between neurons from Alzheimer’s fly models and age-matched controls.",
  alzheimersQuestion: "I’d like to test whether TimeFlies assigns those neurons an older or younger age group than it assigns the same type of neuron in control flies of the same age.",
  benchmark: "Imagine a 40-day-old fly. TimeFlies has to choose between 5, 30, 50 and 70 days. Another clock might predict 41 days. A fair comparison needs to account for what each clock can predict and which samples it has already seen.",
  link: "https://www.nature.com/articles/s41598-026-48613-0",
  description:
    "Developed the neural network behind TimeFlies, a single-cell ageing clock that predicts a fruit fly’s age group from gene expression in one nucleus. The paper reports 94.6% accuracy and an F1 score of 0.945 on held-out nuclei from fruit fly heads.",
  keyFindings: [
    "1D CNN with 94.6% accuracy and 0.945 F1",
    "Model generalises across cell types in the fly head",
    "Identified sex-biased ageing signatures",
    "Validated with in vivo survival studies",
  ],
  collaboration: "NSF-funded IISAGE initiative across 11 research institutions",
};

export const citation = `${publication.authors} (2026). ${publication.title}. ${publication.journal}, 16, Article 17434. ${publication.doi}`;

export const programmingLanguages = ["Python", "SQL", "TypeScript", "Swift", "R", "Rust"];

export const skillAreas = [
  { area: "AI systems and retrieval", tools: ["Multi-agent orchestration", "Tool calling", "Agent evaluation", "Retrieval-augmented generation (RAG)", "Model Context Protocol (MCP)", "LangGraph", "LangChain", "FAISS"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I wrote the orchestration code that assigns tasks to extraction and validation agents and sends them back to investigate gaps in coverage." },
    { place: "RAG Scholar", href: "/projects/#rag-scholar", text: "I combined keyword and vector search to find relevant passages, then built checks to verify each quotation against the original text." },
    { place: "Pip", href: "/#pip", text: "The bird on this site uses model tool calls to look up evidence, choose a research figure and guide a visitor through the relevant pages." },
    { place: "dunnhumby", href: "/experience/#dunnhumby", text: "Our team combined a rules engine with large language models to explain changes in retail sales. I wrote and tested rules that identified what drove those changes." },
  ] },
  { area: "Machine learning and evaluation", tools: ["Statistical modelling", "Deep learning", "Computer vision", "Entity resolution", "Geospatial validation", "scikit-learn", "PyTorch", "TensorFlow", "SHAP"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I use probabilistic entity resolution to link local operators to corporate groups and geospatial checks to verify site locations." },
    { place: "dunnhumby", href: "/experience/#dunnhumby-associate", text: "For Tesco Mobile, I rebuilt the composite score for handset substitution. Customer embeddings from an autoencoder were one input to that score." },
    { place: "TimeFlies", href: "/research/#contribution", text: "I developed a convolutional neural network to predict a fruit fly’s age group. Ananya Pavuluri and I used SHAP to identify which genes influenced its predictions." },
    { place: "SenID", href: "/research/#senid-results", text: "I trained ResNet50 on images of mouse nuclei and tested whether it could recognise senescence in human cells." },
  ] },
  { area: "Data engineering", tools: ["PySpark", "pandas", "BigQuery", "Databricks", "PostgreSQL", "DuckDB", "Data validation", "Database configuration", "Data lake ingestion", "Catalogue loading"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I use BigQuery on Google Cloud to help prepare data from several AlphaX products for monthly delivery to financial institutions." },
    { place: "dunnhumby", href: "/experience/#dunnhumby", text: "I maintained PySpark pipelines and CI/CD jobs for retail analytics. I built a shared framework so teams could reuse data quality checks across modules and add rules specific to each one." },
    { place: "Singh Lab", href: "/research/#contribution", text: "The TimeFlies pipeline prepares gene-expression data and sets aside the same nuclei for testing each model." },
  ] },
  { area: "Software and infrastructure", tools: ["FastAPI", "React", "Next.js", "SwiftUI", "AppKit", "Metal", "Firebase", "Docker", "AWS", "Google Cloud", "Git", "CI/CD", "Automated testing"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "Our platform engineer and I built cloud services to run investigations in parallel and benchmark new versions before release." },
    { place: "RAG Scholar", href: "/projects/#rag-scholar", text: "I used Firebase to keep each student’s readings and conversations in sync across the React web app and the SwiftUI apps for iPhone and iPad." },
    { place: "Living Landscapes", href: "/projects/living-landscapes/", text: "I built the Mac app in Swift and Metal and the Windows app in C# and WebGL. Both use the estimated depth of a photograph to cast shadows as the sun moves." },
    { place: "dunnhumby", href: "/experience/#dunnhumby-associate", text: "I separated data preparation and product ranking into Python classes so the ranking algorithm could run independently of the API." },
  ] },
];
