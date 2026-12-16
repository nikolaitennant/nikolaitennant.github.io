import { landscapePage } from "./landscapeFacts";
import { education, experience, livingLandscapes, personalInfo, programmingLanguages, publication, ragScholar, researchProfileLinks, senidResearch, skillAreas } from "./portfolio";

export const cvProfile = "I build AI agents at AlphaX to help investors find the mines, factories and other sites that companies operate. At Brown, I developed the neural network behind TimeFlies. Ananya Pavuluri and I are co-first authors of the study, published in Scientific Reports.";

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

const responsibilities: Record<string, string[]> = {
  naturealpha: [
    "Designed and built the multi-agent system that maps where companies operate. I wrote the code that divides the work among agents and sends them back to look for sites they may have missed.",
    "Built tools to search company filings, link local subsidiaries to parent companies using probabilistic entity resolution and check site locations against satellite imagery.",
    "Our platform engineer and I built the cloud services that run investigations in parallel. Analysts use the review platform to check the evidence, and we use it to benchmark new versions before release.",
    "We processed 600 companies in a weekend. Manual validation alone had taken a team three weeks for the same number.",
    "Help process monthly files in BigQuery on Google Cloud, deliver data to financial institutions and work on individual client requests.",
  ],
  dunnhumby: [
    "Promoted to Research Engineer in March 2025 after rotations in applied data science and data engineering.",
    "Maintained PySpark pipelines and CI/CD jobs for retail analytics on the Data Science Engineering team within Customer Decision Sciences.",
    "Built a reusable framework to validate outputs across retail analytics modules. It combined shared checks with rules specific to each module and supported pandas and PySpark DataFrames.",
    "Wrote and tested rules for a reporting system that uses large language models (LLMs) to explain changes in sales. One rule measured how much of a decline came from a fall in the average price per item.",
    "Built modules for cost modelling and product ranking. Trained new colleagues in Python and PySpark.",
  ],
  "dunnhumby-associate": [
    "Adapted grocery assortment models to help Tesco Mobile decide which handsets to stock in each shop. Space was limited and few customers bought a second phone. I used embeddings from an autoencoder trained on data from five million customers.",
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
  authors: publication.authors,
  title: publication.title,
  reference: "Scientific Reports 16, 17434 (2026).",
  doi: publication.doi,
  repository: publication.repository,
  bullets: [
    "Developed the convolutional neural network and Python package for TimeFlies. From gene expression in a single nucleus, the model predicted a fruit fly’s age group with 94.6% test accuracy across four age groups (F1 0.945).",
    "Used SHAP with Pavuluri to identify genes that influenced age predictions. In follow-up experiments, Gunjan Singh and Pavuluri found that reducing CLAMP in adult neurons shortened lifespan in both sexes, with a larger effect in males.",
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
    id: "living-landscapes",
    title: livingLandscapes.title,
    description: "macOS wallpaper app",
    credit: "December 2026 – Present",
    bullets: [
      "Built and released a Swift app that adjusts wallpaper lighting to local daylight. Users can choose from 109 landscapes or import their own photos and films.",
      "Wrote a Metal renderer that uses depth maps generated by Core ML to cast moving shadows across a single photograph as the sun changes position.",
    ],
    href: landscapePage,
    linkLabel: "Explore Living Landscapes",
    address: "nikolaitennant.com/projects/living-landscapes/",
  },
  {
    id: "rag-scholar",
    title: "RAG Scholar",
    description: "Retrieval-augmented generation for students",
    credit: "June 2025 – Present",
    bullets: [
      "Built a study app in React and SwiftUI. It combines keyword and vector search, checks each quotation against the original reading and links the answer to the page it came from. Firebase keeps class libraries in sync across devices.",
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
  ...skillAreas.map(({ area, tools }) => ({ label: area, items: tools })),
];
