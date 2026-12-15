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
  bio: "Nikolai is an AI engineer in London. At AlphaX he designed and built the multi-agent system that finds and validates where companies operate, and built the review and delivery platform with the company’s platform engineer. Previously, he was a Research Engineer on dunnhumby’s Data Science Engineering team. His work at dunnhumby included adapting grocery assortment models for Tesco Mobile. He uses machine learning to study the biology of ageing. At Brown he developed SenID’s image classifiers and the neural network behind TimeFlies. He still maintains the research software with the Singh Lab. His independent work includes RAG Scholar, a study app for web, iPhone and iPad.",
  citizenship: "Dual US/UK citizen",
};

export const researchProfileLinks = [
  { label: "Google Scholar", href: personalInfo.scholar },
  { label: "ORCID", href: personalInfo.orcid },
  { label: "ResearchGate", href: personalInfo.researchGate },
];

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
  problem: "Each shop had space for only a limited range. Our grocery assortment models could learn from what customers bought week after week. Phone purchases can be years apart, so we had very little repeat purchasing to learn from.",
  method: "I researched how to adapt those models to handset selection. Using an autoencoder trained on data from five million customers, I derived an embedding for each customer. I used those embeddings as one input to the model that helped Tesco Mobile choose its in-store range.",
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
      "I designed and built the multi-agent system that maps the mines, factories and other sites operated by companies in an investor’s portfolio. It verifies each location and links the site to the right company.",
    story: [
      "For instance, a fund might hold shares in a mining group while a public registry lists one of its mines under a local subsidiary’s name. The agents check the evidence connecting the subsidiary to the group, classify the mine and locate it on a map. The fund can then see whether the mine is in an area facing water stress.",
      "I wrote the orchestration code that decides how agents divide an investigation, which tools they use and when to look for missing sites. The system removes duplicate records, and a separate set of agents checks the whole file before an analyst sees it.",
      "Our platform engineer and I then built the review and delivery system. Analysts use it to check the agents’ findings before the data goes to clients. We also built the cloud services that run investigations in parallel and let us benchmark new versions before release. We processed 600 companies in a weekend. Manual validation alone had taken a team three weeks for the same number.",
      "I also help process monthly data files in BigQuery on Google Cloud and deliver the results to financial institutions.",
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
    mapSummary: "Adapted grocery assortment models to help Tesco Mobile choose its in-store handset range.",
    description:
      "My main project was helping Tesco Mobile decide which handsets to stock in each shop.",
    study: handsetStudy,
    profiling: "I also led separate customer profiling projects that generated over £829,000 in measured business value.",
    highlights: [
      { label: "Impact prediction", text: "If a shop stops selling a product, how much will shoppers spend on alternatives? I restructured the research code behind that model and then worked with a colleague to turn it into a reusable Python package. I helped develop the code that processed proposed range changes and estimated their impact on sales and profit, then wrote automated tests for the full workflow." },
      { label: "Product ranking", text: "I moved a product ranking algorithm out of an API and into a Python module. I separated data preparation from ranking, became the main maintainer and released new features." },
    ],
    technologies: ["Python", "SQL", "PySpark", "Autoencoders", "Assortment modelling", "Data pipelines"],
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
      "In Ritambhara Singh’s lab at Brown, we studied how gene expression changes with age in male and female fruit flies. I joined in summer 2023 and developed the neural network and software behind TimeFlies. I continued the research part-time when I joined dunnhumby that September. My appointment ended in 2025. I worked with the team through publication in April 2026 and still help maintain TimeFlies.",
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
export const livingLandscapes = {
  title: "Living Landscapes",
  origin: "I started building a wallpaper app for the team at AlphaX. Somewhere along the way, I realised I wanted it on my own Mac too. So I made a version without the company logo and called it Living Landscapes.",
  description: "A new landscape on your Mac each morning. The light follows the sun where you are, and small details move throughout the day. Mist drifts across a forest, or a breeze catches the grass.",
  longDescription: "I built Living Landscapes in Swift and Metal. SegFormer picks out sky, water and vegetation in a photograph. Depth Anything V2 estimates the shape of the terrain. A Metal shader uses those maps to move the shadows and change the light as the sun crosses the sky.",
  image: "/projects/living-landscapes/dunes/0500.webp",
  imageAlt: "A Namib sand dune at sunrise, its sharp crest casting a long curved shadow across orange sand",
  dayFrames: [
    { src: "/projects/living-landscapes/dunes/0330.webp", time: "03:30", label: "Night" },
    { src: "/projects/living-landscapes/dunes/0400.webp", time: "04:00", label: "First light" },
    { src: "/projects/living-landscapes/dunes/0430.webp", time: "04:30", label: "Dawn" },
    { src: "/projects/living-landscapes/dunes/0500.webp", time: "05:00", label: "Sunrise" },
    { src: "/projects/living-landscapes/dunes/0600.webp", time: "06:00", label: "Early morning" },
    { src: "/projects/living-landscapes/dunes/1200.webp", time: "12:00", label: "Midday" },
    { src: "/projects/living-landscapes/dunes/1930.webp", time: "19:30", label: "Evening" },
    { src: "/projects/living-landscapes/dunes/2030.webp", time: "20:30", label: "Golden hour" },
    { src: "/projects/living-landscapes/dunes/2100.webp", time: "21:00", label: "Sunset" },
    { src: "/projects/living-landscapes/dunes/2130.webp", time: "21:30", label: "Dusk" },
    { src: "/projects/living-landscapes/dunes/2200.webp", time: "22:00", label: "Twilight" },
    { src: "/projects/living-landscapes/dunes/2300.webp", time: "23:00", label: "Night" },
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
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I built the tools agents use to locate and verify company sites. I also wrote the orchestration code that sends agents back to investigate gaps in coverage." },
    { place: "RAG Scholar", href: "/projects/#rag-scholar", text: "I combined keyword and vector search to find relevant passages, then built checks to verify each quotation against the original text." },
    { place: "Pip", href: "/#pip", text: "The bird on this site uses model tool calls to look up evidence, choose a research figure and guide a visitor through the relevant pages." },
    { place: "dunnhumby", href: "/experience/#dunnhumby", text: "Our team combined a rules engine with large language models to explain changes in retail sales. I wrote and tested rules that identified what drove those changes." },
  ] },
  { area: "Machine learning and evaluation", tools: ["Statistical modelling", "Deep learning", "Computer vision", "Entity resolution", "Geospatial validation", "scikit-learn", "PyTorch", "TensorFlow", "SHAP"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I use probabilistic entity resolution to link local operators to corporate groups and geospatial checks to verify site locations." },
    { place: "dunnhumby", href: "/experience/#dunnhumby-associate", text: "I used customer embeddings from an autoencoder as one input to Tesco Mobile’s handset assortment model." },
    { place: "TimeFlies", href: "/research/#contribution", text: "I developed a convolutional neural network to predict a fruit fly’s age group. Ananya Pavuluri and I used SHAP to identify which genes influenced its predictions." },
    { place: "SenID", href: "/research/#senid-results", text: "I trained ResNet50 on images of mouse nuclei and tested whether it could recognise senescence in human cells." },
  ] },
  { area: "Data engineering", tools: ["PySpark", "pandas", "BigQuery", "Databricks", "PostgreSQL", "DuckDB", "Data validation", "Database configuration", "Data lake ingestion", "Catalogue loading"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "I built the databases that link each site to its operator and supporting evidence. I also help process the monthly files in BigQuery on Google Cloud." },
    { place: "dunnhumby", href: "/experience/#dunnhumby", text: "I maintained PySpark pipelines and CI/CD jobs for retail analytics. I built a shared framework so teams could reuse data quality checks across modules and add rules specific to each one." },
    { place: "Singh Lab", href: "/research/#contribution", text: "The TimeFlies pipeline prepares gene-expression data and sets aside the same nuclei for testing each model." },
  ] },
  { area: "Software and infrastructure", tools: ["FastAPI", "React", "Next.js", "SwiftUI", "AppKit", "Metal", "Firebase", "Docker", "AWS", "Google Cloud", "Git", "CI/CD", "Automated testing"], work: [
    { place: "AlphaX", href: "/experience/#naturealpha", text: "Our platform engineer and I built cloud services to run investigations in parallel and benchmark new versions before release." },
    { place: "RAG Scholar", href: "/projects/#rag-scholar", text: "I used Firebase to keep each student’s readings and conversations in sync across the React web app and the SwiftUI apps for iPhone and iPad." },
    { place: "Living Landscapes", href: "/projects/living-landscapes/", text: "I built the Mac app in Swift with AppKit. A Metal shader adjusts the light and shadows in each photograph as the sun moves." },
    { place: "dunnhumby", href: "/experience/#dunnhumby-associate", text: "I separated data preparation and product ranking into Python classes so the ranking algorithm could run independently of the API." },
  ] },
];
