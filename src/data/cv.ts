import { landscapePage } from "./landscapeFacts";
import { education, experience, livingLandscapes, personalInfo, programmingLanguages, publication, ragScholar, researchProfileLinks, senidResearch, skillAreas } from "./portfolio";

export const cvProfile = "I build multi-agent systems at AlphaX and study the biology of ageing independently. At Brown I developed the neural network behind TimeFlies, a single-cell ageing clock. I built and released Clocksmith to help researchers compare ageing clocks and investigate which genes drive their predictions.";

export const cvLinkGroups = [
  {
    label: "Professional profiles",
    links: [
      { label: "GitHub", href: personalInfo.github },
      { label: "LinkedIn", href: personalInfo.linkedin },
    ],
  },
  { label: "Research profiles", links: researchProfileLinks },
];

export type CVBullet = string | {
  text: string;
  stages: { name: string; description: string }[];
};

const responsibilities: Record<string, { lead: string; bullets: CVBullet[] }> = {
  naturealpha: {
    lead: "I designed and built the multi-agent orchestration software behind AlphaX’s Asset Location Data (ALD) product. In one internal run, the system processed 600 companies in a weekend.",
    bullets: [
      {
        text: "Wrote the orchestration code and built tools for three stages of each investigation.",
        stages: [
          { name: "Discovery and extraction", description: "Company and subsidiary profiling, web and filings research, probabilistic entity resolution, asset classification, geocoding and deduplication." },
          { name: "Validation", description: "Check coordinates against maps and satellite imagery, then verify the operator and activity status across sources." },
          { name: "Coverage", description: "Identifying gaps by region and asset type and directing further searches for missing sites." },
        ],
      },
      "Built scheduling and recovery logic to run new investigations, corrections and rechecks concurrently within external service limits. Isolated failures between jobs and developed workload forecasts.",
      "Co-developed the review and delivery platform and parallel cloud services with our platform engineer. We benchmark releases before deployment.",
      "Use BigQuery on Google Cloud to help prepare data from several AlphaX products for monthly delivery to financial institutions.",
    ],
  },
  dunnhumby: {
    lead: "After rotations in applied data science and data engineering, I was promoted to Research Engineer. In Customer Decision Sciences, I built software for cost modelling, product ranking and sales analysis.",
    bullets: [
      "Built a validation framework for pandas and PySpark DataFrames. Teams could add their own rules alongside shared checks for missing values, duplicate records and row counts.",
      "Developed and tested sales analysis rules for our team’s reporting system, which combined a rules engine with large language models (LLMs). One rule quantified how much of a sales decline came from a lower average price per item.",
      "Maintained PySpark pipelines, updated CI/CD templates across retail analytics modules and trained new colleagues in Python and PySpark.",
    ],
  },
  "dunnhumby-associate": {
    lead: "I rebuilt dunnhumby’s grocery assortment logic to help Tesco Mobile choose which phones to stock in each shop. Customers can go years between phones, so we had few repeat purchases to work from.",
    bullets: [
      "Restructured data from five million customers and used an autoencoder to derive customer embeddings.",
      "Redesigned the composite handset substitution score with these embeddings as a key new input. We could then use broader patterns in customer behaviour to estimate which phones shoppers might buy in place of one another.",
      "Led separate customer profiling projects that generated over £829,000 in measured business value.",
      "Co-developed a Python package to predict how adding or removing products affects sales and profit. I restructured the research code, contributed to the impact calculations and wrote automated tests for the full workflow.",
      "Moved the product ranking algorithm out of an API into a standalone Python module and became its main maintainer.",
    ],
  },
};

export const cvExperience = experience
  .filter(role => role.id in responsibilities)
  .map(role => ({ ...role, ...responsibilities[role.id] }));

const labAppointment = experience.find(role => role.id === "singh-lab")!;
export const cvResearch = {
  lab: labAppointment.company,
  role: labAppointment.title,
  dates: labAppointment.period,
  affiliation: "In Ritambhara Singh’s lab at Brown University, we studied how gene expression changes with age in male and female fruit flies. I joined during my MSc and continued part-time alongside my work at dunnhumby. My appointment ended in 2025, and I still maintain the TimeFlies software.",
  authors: publication.authors,
  title: publication.title,
  reference: "Scientific Reports 16, 17434 (2026).",
  doi: publication.doi,
  repository: publication.repository,
  bullets: [
    "Developed the convolutional neural network behind TimeFlies, a single-cell ageing clock. The model predicts a fruit fly’s age group from gene expression in one nucleus. Our paper reports 94.6% accuracy on held-out nuclei across four age groups (F1 0.945).",
    "Used SHAP with Ananya Pavuluri to identify genes that influenced age predictions. Two RNAs stood out across cell types. Gunjan Singh and Pavuluri reduced CLAMP, a protein that regulates both RNAs, in the neurons of adult flies. Both males and females lived shorter lives than the controls.",
  ],
};

export const cvSenID = {
  id: "senid",
  title: "SenID",
  description: "Cellular senescence from nuclear microscopy",
  credit: "MSc research with Anthony Agudelo and Matt Murakami · 2023",
  bullets: [
    "Developed image classifiers to distinguish senescent from cycling cells by nuclear shape. Anthony cultured and imaged the cells, producing a dataset of roughly 40,000 cycling and 2,000 senescent cells.",
    "Compared a custom convolutional network with ResNet50. On human cells, ResNet50 achieved a ROC AUC of 0.848 when trained on mouse nuclei and 0.947 when trained on human nuclei.",
    "Our team placed second at Brown’s deep learning hackathon, which drew over 225 participants.",
  ],
  href: senidResearch.github,
  linkLabel: "SenID source code",
  address: "github.com/nikolaitennant/SenID",
};

export const cvProjects = [
  {
    id: "rag-scholar",
    title: "RAG Scholar",
    description: "Retrieval-augmented generation for students",
    credit: "June 2025 – Present",
    bullets: [
      "Built a study app in React and SwiftUI. It combines keyword and vector search, checks each quotation against the original reading and links the answer to the page it came from. Firebase keeps class libraries in sync across devices.",
      "Ranked passages across all six papers instead of reserving slots in upload order. With MiniLM, the top eight results contained the full evidence for 58.0% of 736 QASPER questions, up from 42.8%.",
    ],
    href: ragScholar.reader,
    linkLabel: "Open the study workspace",
    address: "ragscholar.nikolaitennant.com",
  },
  {
    id: "living-landscapes",
    title: livingLandscapes.title,
    description: "Live wallpaper for macOS and Windows",
    credit: "December 2026 – Present",
    bullets: [
      "I released a live wallpaper app that changes the light across 109 landscapes and people’s own photos and films. I wrote the Mac renderer in Metal and the Windows renderer in WebGL.",
      "To cast shadows across a photograph of the Namib dunes, I used SegFormer to separate sky from sand and Depth Anything V2 to estimate the terrain. I calculated horizon angles in 12 directions at each point so the app can tell when the sun reaches it.",
    ],
    href: landscapePage,
    linkLabel: "Compare the photo with my wallpaper",
    address: "nikolaitennant.com/projects/living-landscapes/",
  },
];

export const cvEducation = [
  { title: "Master of Science in Data Science", date: education[0].period.replace(" - ", " – "), detail: education[0].academicRecord, coursework: education[0].coursework.slice(0, 3) },
  { title: "Bachelor of Arts in History", date: education[1].period.replace(" - ", " – "), detail: "Focused on the Russian Revolution and the early Soviet Union. Earned the Undergraduate Certificate in Data Fluency alongside my degree and led a team in Brown’s Data Science Club." },
  { title: "Data Science Fellow", date: "2021", detail: "Selected through a separate application to Brown’s Data Science Fellows programme. Developed a module on computing and sustainability with Dr Karianne Bergen for her course Machine Learning for the Earth and Environment." },
];

export const cvSkills = [
  { label: "Languages", items: programmingLanguages },
  ...skillAreas.map(({ area, tools }) => ({ label: area, items: tools })),
];
