// Clocksmith 0.1.0, cs.catalog() and guide/collection.html. These are study
// designs. Keep them separate from the results of the published fly study.
export const species = {
  fly: { name: "Fruit fly", scientific: "Drosophila melanogaster" },
  worm: { name: "Roundworm", scientific: "Caenorhabditis elegans" },
  mouse: { name: "Mouse", scientific: "Mus musculus" },
  "mole-rat": { name: "Naked mole-rat", scientific: "Heterocephalus glaber" },
};

const flyHead = {
  species: "fly",
  tissue: "Head nuclei",
  dataset: "Aging Fly Cell Atlas",
  source: "https://hongjielilab.org/afca/",
  model: "Convolutional neural network",
  heldOut: "Sequencing libraries",
  script: "timeflies_libraries.py",
} as const;
const geo = "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=";

export const clocks = [
  {
    ...flyHead,
    name: "TimeFlies",
    question: "Can we predict a fly’s age group from a nucleus in an unseen library?",
    explanation: "In our paper, we held out individual nuclei. Here I hold out whole sequencing libraries to test whether the clock works on a new library. Different libraries can come from the same group of flies.",
    target: "5, 30, 50 or 70 days",
  },
  {
    ...flyHead,
    name: "LateBloomer",
    question: "Can the clock distinguish the three older age groups?",
    explanation: "I leave out the 5-day-old flies. For each older age group, I keep the same split between training, validation and test libraries as in TimeFlies.",
    target: "30, 50 or 70 days",
  },
  {
    species: "fly",
    name: "BrainWave",
    question: "Can a single brain cell distinguish the first few days of adult life?",
    explanation: "Four of the five ages fall within the first nine days. I use a separate fly brain atlas and rotate which libraries the model sees during training.",
    tissue: "Brain cells",
    dataset: "Davie et al. · GSE107451",
    source: geo + "GSE107451",
    target: "0, 3, 6, 9 or 30 days",
    model: "Random forest",
    heldOut: "Sequencing libraries",
    script: "clock_collection.py",
  },
  {
    species: "worm",
    name: "EarlyBird",
    question: "Does a worm clock work when the experiment is repeated?",
    explanation: "I use the five ages shared by both time courses. I train on one time course, test on the other, then swap them.",
    tissue: "Adult worm cells",
    dataset: "GSE208154",
    source: geo + "GSE208154",
    target: "1, 3, 5, 8 or 11 days",
    model: "Random forest",
    heldOut: "One complete time course",
    script: "clock_collection.py",
  },
  {
    species: "mouse",
    name: "HickoryDickory",
    question: "How closely can brain cells predict a mouse’s age in months?",
    explanation: "The network predicts a number for each cell. I average the predictions for each mouse before measuring the error in months, so every mouse counts equally.",
    tissue: "Brain cells",
    dataset: "Tabula Muris Senis",
    source: "https://doi.org/10.1038/s41586-020-2496-1",
    target: "Age in months",
    model: "Multilayer perceptron",
    heldOut: "Whole mice across four folds",
    script: "clock_collection.py",
  },
  {
    species: "mole-rat",
    name: "PeterPan",
    question: "Can skin cells distinguish young from older naked mole-rats?",
    explanation: "I keep each animal’s cells together. In each age group, one animal supplies the training cells, one the validation cells and one the test cells. With six animals, this is exploratory.",
    tissue: "Epidermal cells",
    dataset: "GSE152886",
    source: geo + "GSE152886",
    target: "Young or aged",
    model: "Random forest",
    heldOut: "Whole animals",
    script: "clock_collection.py",
  },
] as const;
export type Clock = (typeof clocks)[number];

export const modelGroups = [
  { label: "Linear and ordinal models", models: ["Ridge", "lasso", "elastic net", "logistic regression", "ordinal regression"] },
  { label: "Trees", models: ["Random forest", "XGBoost (optional)"] },
  { label: "Neural networks", models: ["Multilayer perceptron (MLP)", "gated MLP", "TimeFlies CNN", "gene-axis CNN"] },
];
export const modelCount = modelGroups.reduce((total, group) => total + group.models.length, 0);
