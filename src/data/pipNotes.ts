import { simulatedComparisons } from "./geneComparison";
import { quotaDetails, quotaSummary } from "./quota";
import { octopusStory } from "./pipMedia";
import { landscapeFacts, landscapePage, landscapePreview } from "./landscapeFacts";
import { airbnb, alphaXResult, brownFellowship, cityStudy, clocksmithPurpose, clocksmithRelease, dataFluency, earendil, education, experience, flowStudio, handsetStudy, personalInfo, premierLeague, programmingLanguages, publication, ragScholar, senidResearch, skillAreas } from "./portfolio";
import { mineSites } from "./mineSites";
import { clocks, modelCount, modelGroups, species } from "./clocksmith";

export type PortfolioLink = { href: string; label: string };

type Note = {
  id: string;
  match: RegExp;
  reference: PortfolioLink;
  summary: string;
  details: string;
};

const roleFacts = (role: typeof experience[number]) => {
  const details = "highlights" in role && role.highlights ? role.highlights.map(item => item.text) : role.story ?? [];
  const rotations = "study" in role && role.study
    ? ["Applied data science rotation.", role.description, role.profiling, "Data engineering rotation."]
    : [role.description];
  return [role.title, role.period + ".", role.company + " " + role.companyContext, ...rotations, ...details].join(" ");
};

export const alphaMethodology = { href: "https://alphax.ai/asset-location-data.html#process", label: "AlphaX’s published methodology" };
const publicMethod = "AlphaX’s public methodology starts with the corporate group, combines sector registries with web research, adds location and asset information, checks coverage and verifies coordinates. The company describes both statistical deduplication and spatial plausibility checks.";
const currentRole: Note = {
  id: "alphax",
  match: /\b(alpha\s?x|nature\s?alpha|ald|geospatial|coverage gaps|satellite imagery|asset(?:s| intelligence)?|hedge funds?|financial institutions?|institutional investors?|current role|facilit(?:y|ies)|entity (?:resolution|matching)|(?:statistical|probabilistic) (?:record )?matching|web scraping)\b/i,
  reference: { href: "/experience/#naturealpha", label: "My role at AlphaX (NatureAlpha)" },
  summary: "Nikolai is an AI Engineer at AlphaX (NatureAlpha). His current focus is asset-location data (ALD), part of the company’s wider nature, climate and geopolitical risk work for investors. He designed and built the multi-agent orchestration software that helps AlphaX find and verify companies’ physical assets. " + alphaXResult + " He developed tools for company and subsidiary profiling, web and filings research, probabilistic entity resolution, classification, geocoding and deduplication. Validation agents check the results with geospatial tools, map data, satellite imagery and cross-source verification. Coverage tools flag gaps by region and asset type and trigger further searches for missing sites. He built scheduling and recovery logic for parallel investigations, corrections and rechecks, isolated job failures and developed workload forecasts. He co-developed the review and delivery platform with the platform engineer. They benchmark releases together. He also uses BigQuery on Google Cloud to help prepare data from several AlphaX products for monthly delivery to financial institutions.",
  details: roleFacts(experience[0]) + " " + publicMethod,
};
const tescoMobile: Note = {
  id: "tesco-mobile",
  match: /\b(tesco|handsets?|substitution score|auto[- ]?encoders?|grocery|groceries|repeat purchases?|assortment(?! impact)|in-store phones?|phone range)\b/i,
  reference: { href: "/experience/#dunnhumby-associate", label: "Tesco Mobile handset assortment at dunnhumby" },
  summary: "Nikolai rebuilt the grocery assortment logic for Tesco Mobile. Each shop had limited space, and repeat purchases were rare. He reconstructed the composite substitution score for handsets. Customer embeddings from an autoencoder trained on data from five million customers were one input to that score.",
  details: [handsetStudy.problem, handsetStudy.method].join(" "),
};
const retailRoles = experience.filter(role => role.company === "dunnhumby").map(roleFacts).join("\n");
const retailExamples = skillAreas.flatMap(area => area.work)
  .filter(item => item.place === "dunnhumby" && !retailRoles.includes(item.text));
const pastRoles: Note = {
  id: "dunnhumby",
  match: /\b(dunnhumby|829k|829,?000|5m|rotations?|promotion|promoted|reporting|customer profiling|product ranking|range planning|impact prediction|assortment impact|previous role|module outputs?|validation framework|pandas|pyspark)\b/i,
  reference: { href: "/experience/#dunnhumby", label: "The dunnhumby roles" },
  summary: "Nikolai was a Research Engineer on dunnhumby’s Data Science Engineering team within Customer Decision Sciences from March 2025 to January 2026. He joined as an Associate Research Engineer in September 2023 and was promoted in March 2025. He completed rotations in applied data science and data engineering. His main applied data science project was rebuilding the grocery assortment logic for Tesco Mobile. Separate customer profiling projects he led generated over £829,000 in measured business value. In data engineering, he restructured the original research code and co-developed a reusable Python package with a colleague. He worked on data processing, calculations of how adding or removing products affected sales and profit, and automated tests of the full workflow. As a Research Engineer, he built a reusable framework for validating module outputs, including pandas and PySpark DataFrames.",
  details: [retailRoles, ...retailExamples.map(item => item.text)].join("\n"),
};
const research: Note = {
  id: "timeflies",
  match: /\b(time\s?flies|scientific reports|fruit fl(?:y|ies)|ageing|aging|biogerontology|computational biology|singh lab|iisage|snrna-seq|roX[12]|CLAMP|Gunjan Singh|Ananya Pavuluri)\b/i,
  reference: { href: "/research/#timeflies", label: "TimeFlies ageing clock and paper" },
  summary: "Nikolai’s research interests are biogerontology and computational biology. He uses machine learning to study the biology of ageing. In Brown’s Singh Lab, he developed the neural network behind TimeFlies, a single-cell ageing clock for fruit flies. The team studied how ageing differs between the sexes. The paper reports 94.6% accuracy on held-out nuclei when classifying the donor fly into one of four age groups. Nikolai and Ananya Pavuluri are co-first authors of the paper in Scientific Reports.",
  details: ["Nikolai studies why we age. His research combines interpretable machine learning, single-cell transcriptomics and biological imaging. He asks whether molecular changes that predict age might also help explain ageing and susceptibility to disease. Identifying a predictor alone cannot establish causality.", roleFacts(experience.find(role => role.id === "singh-lab")!), publication.title, publication.status, publication.contribution, publication.software, "The study classified four donor ages with an F1 score of 0.945. For a given cell type, 43 to 58 of the 100 top-ranked genes overlapped between the male and female clocks (Figure 3C). These rankings describe model predictions. Two long noncoding RNAs, roX1 and roX2, helped distinguish ages across cell types. Both help regulate X-chromosome dosage compensation. Gunjan Singh and Ananya Pavuluri performed the survival experiment. Adult flies with reduced neuronal CLAMP, a protein regulating both RNAs, had shorter lifespans than controls. Kaitlyn Cortez, Ananya Pavuluri and Gunjan Singh analysed the experimental results."].join(" "),
};
const independentResearch: Note = {
  id: "current-research",
  match: /\b(current research|independent research|better (?:ageing |aging )?clock|gene (?:selection|lists?|rankings?|comparison)|reproducible genes|cell division|divide again|time.lapse|simulated genes)\b/i,
  reference: { href: "/research/#current-research", label: "Independent research and simulated gene comparison" },
  summary: "Nikolai independently studies whether more accurate ageing clocks identify genes whose expression changes in the same direction with age in other animals. He compares neural and simpler models, preprocessing, sequencing depth and direct age comparisons while holding out whole biological samples. The gene comparison on the page uses four invented scenarios. None of those numbers is a TimeFlies or Clocksmith result. A repeated association cannot establish causality.",
  details: "The example changes the model and RNA input, showing age-group accuracy on 20 simulated predictions and how often the top four genes show the same direction of change in two groups. Separate exploratory time-lapse microscopy work asks whether a cell’s appearance helps predict subsequent division across treatment and imaging conditions. It is distinct from the 2023 SenID MSc project. Both are open questions. Simulated examples only. " + simulatedComparisons,
};
const clocksmith: Note = {
  id: "clocksmith",
  match: /\b(clock\s?smith|latebloomer|brainwave|earlybird|hickorydickory|peterpan|hold(?:ing)? out (?:a |an )?(?:whole |entire )?sample|held[- ]out samples?|whole samples?|sample split)\b/i,
  reference: { href: "/research/#clocksmith", label: "Clocksmith · Building and testing ageing clocks" },
  summary: `Nikolai built Clocksmith, ${clocksmithPurpose}. He first released it on PyPI in ${clocksmithRelease.date}. It grew out of his work packaging the research code behind TimeFlies, the published fruit fly ageing clock. Researchers can hold out whole animals, check which genes matter across training runs and test a trained clock on a new study. The proposed clock benchmark is a separate research question. The interactive example uses synthetic nuclei and reports no model scores.`,
  details: [
    `PyPI lists the current release at ${clocksmithRelease.pypi} Manual: ${clocksmithRelease.manual} Code: ${clocksmithRelease.repository}`,
    'Install with python -m pip install clocksmith. For the seven Jupyter notebooks use python -m pip install "clocksmith[lab]" and run clocksmith launch. The quickstart uses simulated data.',
    "Six training designs, no fitted weights. The paper held out nuclei. These fly examples hold out libraries.",
    ...clocks.map(c => `${c.name} (${species[c.species].name}, ${c.tissue}): ${c.target}, ${c.model}.`),
    `${modelCount} models include ${modelGroups.flatMap(group => group.models).join(", ")}.`,
    "Gene rankings do not establish causality. The illustration holds out three nuclei per sample or all of D. Both splits use 36 training and 12 test nuclei.",
  ].join(" "),
};
const alzheimers: Note = {
  id: "alzheimers",
  match: /\b(alzheimer\w*|dementia|age gap|disease model)\b/i,
  reference: { href: "/research/#alzheimers", label: "Future research question about Alzheimer’s fly models" },
  summary: "A future research question is whether TimeFlies would predict an older or younger age group for neurons from Alzheimer’s fly models compared with age-matched controls. Figure 4 of the TimeFlies paper reports gene expression overlap. The age prediction question remains open.",
  details: [publication.alzheimersFinding, publication.alzheimersQuestion].join(" "),
};
const benchmark: Note = {
  id: "clock-benchmark",
  match: /\b(benchmark\w*|comparing clocks)\b/i,
  reference: { href: "/research/#benchmark", label: "A proposed ageing clock benchmark" },
  summary: "A proposed ageing-clock comparison raises the question of how to evaluate four age classes alongside continuous age predictions.",
  details: publication.benchmark,
};
const rag: Note = {
  id: "rag-scholar",
  match: /\b(rag\s?scholar|hallucinat\w*|document grounding|study app|course material|swiftui|ios|ipad|iphone app|app store|testflight|firestore)\b/i,
  reference: { href: "/projects/#rag-scholar", label: "Inside RAG Scholar" },
  summary: "Nikolai designed and built RAG Scholar, a retrieval-augmented generation app for students on web, iPhone and iPad. He combined keyword search with passage embeddings to retrieve evidence from a class’s uploaded documents. OpenAI supplies the models. His software checks quotations against the original pages and uses a separate model call to evaluate whether the evidence supports each paragraph.",
  details: [ragScholar.description, ragScholar.longDescription, ragScholar.rankingResult, "The QASPER comparison measures retrieval before the model answers. The following separate test used four MIT readings.", ragScholar.evaluationSummary, "The web workspace is public. The native iPhone and iPad app is in a private TestFlight beta. The desktop example uses a fictional museum survey. In the recorded iPhone demo, visitors can switch between Film Editing and Applied Statistics, revisit a conversation and open the original class handouts."].join(" "),
};
const senid: Note = {
  id: "senid",
  match: /\b(senid|senescen\w*|nuclei|nuclear morphology|hackathon|anthony|agudelo|murakami|neretti|spatial omics)\b/i,
  reference: { href: "/research/#senid", label: "The SenID research project" },
  summary: "SenID was Nikolai’s MSc project at Brown with Anthony Agudelo and Matt Murakami. Anthony did the wet-lab work. Nikolai developed image classifiers to distinguish senescent from cycling cells and tested whether they transferred from mice to humans.",
  details: [senidResearch.credits, senidResearch.background, senidResearch.motivation, "SenID tested cell classification. The team did not study Alzheimer’s disease in this project.", "Anthony’s cultures yielded roughly 40,000 cycling and 2,000 senescent cells.", senidResearch.description, senidResearch.followUp].join(" "),
};
const experiments: Note = {
  id: "football",
  match: /\b(premier league|shap|football|chelsea|liverpool|bookmaker odds)\b/i,
  reference: { href: premierLeague.explorer, label: premierLeague.title },
  summary: "Nikolai revisited his Brown football forecasting project. Compare the refitted model and bookmaker probabilities for 300 historical Premier League matches, including Chelsea’s 2–2 with Liverpool.",
  details: [premierLeague.description, premierLeague.result, "In the first test, Chelsea against Liverpool on 2 January 2022 was one of two correctly called draws. The refitted model gave the draw 35.9% and the normalised odds gave it 27.1%. Across both 150-match tests, the model’s draw Brier score was 0.1788 versus 0.1792 for the odds. All-outcome log loss was 1.0059 versus 0.9501 for the odds. Lower scores are better. These are retrospective results with LightGBM 4.6.0, not evidence of a future edge. The original report and SHAP explanations are on the report page."].join(" "),
};
const cities: Note = {
  id: "city-study",
  match: /\b(homicides?|crime|cities|city study|tableau)\b/i,
  reference: { href: cityStudy.report, label: "Homicide rates in US cities" },
  summary: cityStudy.description.replace("Our team", "Nikolai’s team"),
  details: "This was a collaborative historical data analysis using Python and Tableau. The report and notebook are public.",
};
const pricing: Note = {
  id: "airbnb",
  match: /\b(airbnb|rental pric\w*|lasso|nightly pric\w*)\b/i,
  reference: { href: "/projects/#airbnb", label: "Los Angeles Airbnb pricing study" },
  summary: "In April and May 2023, during Brown’s graduate Statistical Learning course, Nikolai prepared amenity features and compared regression models for Airbnb prices in Los Angeles. The listings date from 2022. Lasso’s mean absolute error was about $50 per night, compared with $88 for the mean-price baseline. Ordinary linear regression came within cents of lasso.",
  details: [airbnb.description, airbnb.result].join(" "),
};
const atlas: Note = {
  id: "asset-globe",
  match: /\b(globe|terrain|mines?|escondida|highland valley|fimiston|super pit|power plants?|milling capacity)\b/i,
  reference: { href: "/#asset-globe", label: "Explore the asset globe" },
  summary: "Nikolai’s portfolio globe shows open power-plant data and three real mines. Selecting a mine opens its satellite terrain, operator and dated processing-capacity figure.",
  details: mineSites.map(site => [site.name, site.region, site.commodity, site.measure, site.capacity + " " + site.unit, site.reporting, site.context].join(". ")).join("\n") + " The portfolio examples use open WRI and Copernicus data and published mine operator disclosures.",
};
const simulation: Note = {
  id: "earendil", match: /\b(e[aä]rendil|erendil|simulation|scenario)\b/i,
  reference: { href: "/projects/#earendil", label: "Earendil simulation project" },
  summary: "Nikolai and a friend are building Earendil, a work-in-progress multi-agent simulation project based on MiroFish.",
  details: earendil.description,
};
const flow: Note = {
  id: "flow-studio",
  match: /\b(flow studio|vinyasa|yoga|class planner|pose graph)\b/i,
  reference: { href: "/projects/#flow-studio", label: "Flow Studio class planner" },
  summary: "Flow Studio is Nikolai’s private, rule-based Vinyasa class-planning prototype. An instructor can lock part of a sequence and regenerate the rest.",
  details: flowStudio.description,
};
const quota: Note = {
  id: "quota",
  match: /\b(quota|(?:account )?usage (?:card|widget)|claude (?:code )?and codex|hand off a chat|chat handoffs?)\b/i,
  reference: { href: "/projects/quota/", label: "Quota" },
  summary: quotaSummary,
  details: quotaDetails,
};
const landscapes: Note = {
  id: "living-landscapes",
  match: /\b(living landscapes?|wallpapers?|menu[- ]bar app|mac app|metal shader|detr resnet-50|depth anything|pyrenees|namib dunes|a week on (?:your mac|my desktop)|neist point|isle of skye|patagonian peaks|sandstone pillars|scottish loch|moonlight on (the )?(water|waves)|play a day|snow on slopes|smart loops?|watch join|loop (?:a |my )?(?:video|film)|repair wallpaper|animated photos?|recorded videos?|landmannalaugar|acadia shoreline|tahiti (?:wave|reef)|moon and stars|living photos?|sparkle updates?|sample transfer|firebase library|(?:transfer|move|restore|sync)\b.{0,45}\b(?:new mac|second mac|another mac|photos? and logos?))\b/i,
  reference: { href: landscapePage, label: "Living Landscapes for Mac and Windows" },
  summary: "Living Landscapes is Nikolai’s wallpaper app for Mac and Windows. Each day’s landscape follows local daylight. " + landscapePreview,
  details: landscapeFacts,
};
const pip: Note = {
  id: "pip",
  match: /\b(pip|ghost|paper bird|origami|this (?:chatbot|assistant|chat)|cursor)\b/i,
  reference: { href: "/guide/", label: "How Pip works" },
  summary: "Pip is the folded-paper bird guiding visitors around this portfolio. Pip follows the pointer, flaps and hops when clicked. Ask about the current manuscript figure, mine or career stop and Pip uses that section’s facts. For broader questions a language model selects sources, answers and links to the work.",
  details: "Pip uses a language model for every chat reply. Its tools can read public portfolio and CV entries, look up the current section, inspect an original public image alongside its caption and choose stops for a tour. The paper bird looks around, stretches its wings and makes short flights. It can glide past, visit a page edge or land on a sprig, a forked twig or a willow branch. The movement runs in the browser. The conversation follows you between chapters, and returning Home starts fresh unless you select Back to chat during a tour.",
};
const background: Note = {
  id: "education",
  match: /\b(education|degrees?|gpa|school|brown|university|studied|graduate|history|msc|data fluency|certificates?|minors?|data science fellows?|fellowships?|karianne bergen)\b/i,
  reference: { href: "/experience/#education", label: "Education at Brown" },
  summary: "Nikolai earned an MSc in Data Science at Brown University (" + education[0].academicRecord + ") after a BA in History and an Undergraduate Certificate in Data Fluency. His history degree focused on the Russian Revolution and the emergence of the Soviet Union. " + brownFellowship.selection,
  details: ["Brown offers certificates in place of minors. " + dataFluency.requirements, brownFellowship.contribution, senid.summary, ...education.map(e => [e.degree, e.school, e.academicRecord, "Awarded " + e.awarded, e.period, ...e.coursework, ...e.achievements].join(", "))].join("\n"),
};
const methods: Note = {
  id: "orchestration",
  match: /\b(orchestrat\w*|agentic|agents?|rag|retrieval|langgraph|langchain)\b/i,
  reference: { href: "/experience/#naturealpha", label: "AI engineering at AlphaX" },
  summary: "Nikolai builds production multi-agent systems at AlphaX (NatureAlpha). His independent project RAG Scholar shows another side of his engineering work. It grounds answers in the reader’s documents and links each citation back to the source.",
  details: [currentRole.summary, rag.summary].join(" "),
};
const toolkit: Note = {
  id: "skills",
  match: /\b(tech|stack|skills?|python|sql|rust|typescript|swift|languages?|tools?|evaluation|aws|pytorch|machine learning|data engineer(?:ing)?|pipelines?|databases?|catalogue|data lakes?|infrastructure)\b/i,
  reference: { href: "/experience/#skills", label: "Technical toolkit" },
  summary: [
    "Nikolai’s programming languages include " + programmingLanguages.join(", ") + ".",
    "At AlphaX he wrote the multi-agent orchestration code and developed tools for discovery, validation and coverage. He co-developed the review platform with the platform engineer. He also uses BigQuery on Google Cloud for monthly data deliveries across AlphaX’s products.",
    "At dunnhumby he maintained PySpark pipelines and CI/CD jobs, built reusable data validation for retail modules and rebuilt Tesco Mobile’s handset substitution score using autoencoder embeddings as one input.",
    "At Brown he used neural networks to study ageing through gene expression and microscopy.",
  ].join(" "),
  // Keep every area in the lookup budget. The project notes hold the longer case studies.
  details: [
    ...skillAreas.map(({ area, tools }) => area + " · " + tools.join(", ")),
    "TimeFlies · Nikolai developed the convolutional network. He and Ananya Pavuluri used SHAP to interpret age predictions.",
    "SenID · He tested ResNet50 on human nuclei after training on mouse nuclei.",
    "RAG Scholar · Keyword and vector search with citation checks. The React and SwiftUI clients share data through Firebase.",
    "Living Landscapes · Swift, AppKit, SwiftUI and Metal on macOS, C# and WebGL on Windows. On macOS 14 and later the app can use Core ML to estimate depth for imported photos.",
    "Pip · Model tool calls retrieve portfolio evidence and figures.",
  ].join("\n"),
};
const about: Note = {
  id: "about",
  match: /\b(who is (?:he|nikolai)|meet nikolai|about (?:him|nikolai)$|background|his story|about me|outside (?:of )?work|lacrosse|chelsea|films?|movies?|cinema|stained glass|art|watercolou?rs?|octopus|paintings?|solder\w*|electronics|los angeles|sports?|hobb(?:y|ies)|become an? (?:ai )?engineer)\b/i,
  reference: { href: "/about/", label: "About Nikolai" },
  summary: [
    "Nikolai grew up in a family of filmmakers in Los Angeles, studied history and data science at Brown and now works as an AI engineer at AlphaX in London.",
    "As a Data Science Fellow in 2021, he helped Dr Karianne Bergen design a module on computing and sustainability.",
    "He built software for ageing research at Brown and continued the research while working in industry. He is interested in health data science and in how predictions can guide experiments into the causes of age-related disease in people.",
    "He supports Chelsea FC, played club lacrosse at Brown and enjoys drawing and painting. His About page shows his watercolour Baby Octopus and a charcoal still life.",
    octopusStory,
  ].join(" "),
  details: "His BA in History focused on the Russian Revolution and the emergence of the Soviet Union. Alongside his degree he earned Brown’s Undergraduate Certificate in Data Fluency. His lacrosse team won the D2 regionals and finished fifth at nationals. He loves film and sport, spends a lot of time in the gym, builds computers and repairs electronics. " + personalInfo.bio,
};
const career: Note = {
  id: "career",
  match: /\b(who|about nikolai|job|employer|career|experience|work|role|based|location|london)\b/i,
  reference: { href: "/experience/", label: "Full experience" },
  summary: "Nikolai is a London-based AI engineer. He joined AlphaX (NatureAlpha) in January 2026 after working as a Research Engineer on dunnhumby’s Data Science Engineering team.",
  details: "The career road has six stops. The Brown MSc stop features SenID microscopy. The Singh Lab stop shows the TimeFlies paper from his research assistant work. Its four paper illustrations mark Brown’s Van Wickle Gates, a fruit fly in Singh Lab, the dunnhumby handset study and an open-pit mine for AlphaX." + "\n" + experience.map(roleFacts).join("\n"),
};
const cv: Note = {
  id: "cv",
  match: /\b(?:cv|résumé|resume|curriculum vitae|qualifications)\b/i,
  reference: { href: "/cv/", label: "Nikolai’s CV and PDF downloads" },
  summary: "Nikolai is an AI engineer in London with an MSc in Data Science from Brown (" + education[0].academicRecord + "). His CV covers production AI at AlphaX (NatureAlpha), more than two years at dunnhumby and a co-first-author paper in Scientific Reports. The main PDF is his one-page AI engineering CV. The CV page also has two-page research engineering and academic versions.",
  details: [currentRole.summary, pastRoles.summary, research.summary, background.summary, rag.summary, senid.summary].join(" "),
};
const contact: Note = {
  id: "contact",
  match: /\b(contact|reach|email|hire|linkedin|cv|resume|résumé|research\s?gate|openalex|semantic scholar)\b/i,
  reference: { href: "/contact/", label: "Contact Nikolai" },
  summary: "You can email Nikolai at " + personalInfo.email + ". His Contact page links to his CV, GitHub, LinkedIn and research profiles.",
  details: `ORCID: ${personalInfo.orcid}. Google Scholar: ${personalInfo.scholar}. ResearchGate: ${personalInfo.researchGate}. OpenAlex: ${personalInfo.openAlex}. Semantic Scholar: ${personalInfo.semanticScholar}. LinkedIn: ${personalInfo.linkedin}.`,
};

const scholarProfile: Note = {
  id: "google-scholar",
  match: /\b(?:google scholar|scholar profile)\b/i,
  reference: { href: personalInfo.scholar, label: "Nikolai’s Google Scholar profile" },
  summary: "Nikolai Tennant’s public Google Scholar profile lists his TimeFlies research, including the co-first-author article in Scientific Reports.",
  details: publication.title + ". " + publication.doi,
};
const orcid: Note = {
  id: "orcid",
  match: /\borcid\b|\bresearcher (?:id|identifier)\b/i,
  reference: { href: personalInfo.orcid, label: "Nikolai’s ORCID record" },
  summary: "Nikolai Tennant’s ORCID iD is " + personalInfo.orcid.split("/").pop() + ".",
  details: "Nikolai and Ananya Pavuluri are co-first authors of the TimeFlies study. The 2024 bioRxiv preprint and 2026 Scientific Reports article are versions of the same study. " + publication.preprint + " " + publication.doi,
};
const namedNotes = [currentRole, tescoMobile, pastRoles, independentResearch, research, clocksmith, alzheimers, benchmark, scholarProfile, orcid, rag, senid, experiments, cities, pricing, simulation, flow, quota, landscapes, atlas, pip];
export const portfolioNotes = [...namedNotes, about, background, methods, toolkit, career, cv, contact];

const commonWords = new Set("the and with how who what which where when why his him her you your for can could would should tell take please show find from about that this work project projects portfolio nikolai tennant".split(" "));
function terms(text: string) {
  return new Set((text.toLowerCase().match(/[a-z0-9£]+/g) ?? []).filter(word => word.length > 2 && !commonWords.has(word)));
}
const index = portfolioNotes.map(note => ({ note, words: terms(note.summary + " " + note.details) }));
function searchNotes(question: string) {
  const scores = new Map<Note, number>();
  terms(question).forEach(word => {
    const hits = index.filter(entry => entry.words.has(word));
    const weight = Math.log((index.length + 1) / (hits.length + 1));
    hits.forEach(({ note }) => scores.set(note, (scores.get(note) ?? 0) + weight));
  });
  const best = Array.from(scores).sort((a, b) => b[1] - a[1])[0];
  return best && best[1] >= 1.5 ? [best[0]] : [];
}

function explicitNotes(question: string): Note[] {
  if (/\b(?:health ?tech(?:nology)?|health data science|human health|career (?:goals?|plans?)|long[- ]term (?:aim|ambition|goal)s?)\b/i.test(question)) return [about, research, clocksmith];
  const specific = namedNotes.filter(note => note.match.test(question));
  // A broad topic like "ageing" should not put the paper ahead of a named project.
  if (specific.includes(research) && !/\btime\s?flies\b/i.test(question)) {
    const focus = specific.filter(note => note !== research);
    if (focus.some(note => note === clocksmith || note === alzheimers || note === benchmark || note === senid)) return [...focus, research];
  }
  if (specific.length) return specific;
  if (cv.match.test(question)) return [cv];
  if (contact.match.test(question)) return [contact];
  if (about.match.test(question.replace(/[.?!]+$/, "").trim())) return [about];
  if (background.match.test(question)) return [background];
  if (/\bresearch(?: projects?)?\b/i.test(question)) return [research, clocksmith, senid];
  if (/\b(papers?|publications?|co-first|f1)\b/i.test(question)) return [research];
  if (/\b(projects?|side project)\b/i.test(question)) {
    const projects = [rag, landscapes, quota, simulation, flow, experiments, pricing, cities];
    const specificProject = searchNotes(question).filter(note => projects.includes(note));
    return specificProject.length ? specificProject : projects;
  }
  if (methods.match.test(question)) return [methods];
  if (toolkit.match.test(question)) return [toolkit];
  return [];
}

export type ChatMessage = { role: "ai" | "user"; text: string; references?: PortfolioLink[]; sourceIds?: string[]; viewId?: string; mediaId?: string };

export function notesForQuestion(question: string, history: ChatMessage[]): Note[] {
  const matches = explicitNotes(question);
  if (matches.length) return matches;

  const isFollowUp = /\b(it|its|that|those|there|this one|both|the (?:model|result|source|data|system))\b|^(?:and (?:then|why|how)|tell me more|go on|why)[.!?\s]*$/i.test(question);
  if (isFollowUp) {
    for (const message of history.slice(-6).reverse()) {
      if (message.role === "user") {
        const prior = explicitNotes(message.text);
        if (prior.length) return prior;
        if (career.match.test(message.text)) return [career];
        break;
      }
      const cited = portfolioNotes.filter(note => message.sourceIds ? message.sourceIds.includes(note.id) : message.references?.some(link => link.href === note.reference.href));
      if (cited.length) return cited;
    }
  }
  const found = searchNotes(question);
  return found.length ? found : career.match.test(question) ? [career] : [];
}
