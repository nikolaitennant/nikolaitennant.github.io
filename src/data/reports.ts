import { airbnb, cityStudy, premierLeague, senidResearch } from "./portfolio";

export type ReportFigure = {
  src: string; width: number; height: number; alt: string; caption: string;
};
type Section = {
  title: string;
  paragraphs: string[];
  figure?: ReportFigure;
  table?: { caption: string; headings: string[]; rows: string[][] };
};
export type ProjectReport = {
  slug: string; href: string; view: string; title: string; subject: string; authors: string;
  intro: string; back: string; backLabel: string; pdf: string; pdfLabel: string; code: string;
  sections: Section[];
};

// SenID, Figures 5–7. Keep the reported values and the counts in the
// confusion matrices separate. The source does not establish why they differ.
const senidHumanTests = [
  { training: "Human", auc: "0.947", accuracy: "88.83%", correct: 95 + 88, total: 206 },
  { training: "Mouse and human", auc: "0.919", accuracy: "85.92%", correct: 200 + 136, total: 412 },
  { training: "Mouse", auc: "0.848", accuracy: "69.92%", correct: 45 + 98, total: 206 },
];

export const senidHumanResults = {
  caption: "ResNet50 tested on human nuclei, Figures 5–7 of the 2023 report",
  headings: ["Training images", "ROC AUC", "Accuracy in text", "Accuracy from counts"],
  rows: senidHumanTests.map(({ training, auc, accuracy, correct, total }) =>
    [training, auc, accuracy, (100 * correct / total).toFixed(2) + "%"]),
};

export const projectReports: ProjectReport[] = [
  {
    slug: "premier-league", href: premierLeague.report, view: "football",
    title: "Why are draws so hard to predict?",
    subject: "Football forecasting · Brown University, 2022", authors: "Nikolai Tennant",
    intro: "In one test, my model called 55 of 61 home wins. It recognised just two of the 30 matches that ended level. That gap tells a more interesting story than the overall accuracy.",
    back: "/projects/#premier-league", backLabel: "Football project", pdf: "/reports/originals/premier-league.pdf",
    pdfLabel: "Original report (PDF)", code: premierLeague.github,
    sections: [
      { title: "What the model knew before kick-off", paragraphs: [
        "I assembled 457 matches from the 2021/22 and 2022/23 Premier League seasons. Bookmaker odds supplied one assessment of the fixture. Fantasy Premier League supplied another through player measures of influence, creativity and threat. I aggregated those measures by team and tested how far back to look at past performance.",
        "I kept matches in date order when splitting the data. A forecast for Saturday can learn from the previous weekend. A random shuffle would let it learn from later in the season, too.",
      ] },
      { title: "Reading the scoreline", paragraphs: [
        "I compared logistic regression, support vector machines, random forests and two gradient-boosting implementations. LightGBM reached about 60% accuracy on a split where always choosing the most common outcome scored about 41%.",
        "The diagonal of the matrix counts correct calls. In the middle row, 18 actual draws became predicted home wins and 10 became away wins. A model could pick a side reasonably well and still give a poor account of an evenly matched game.",
      ], figure: { src: "/premier-league-matrix.png", width: 1864, height: 1454, alt: "Three-way confusion matrix. The draw row has 10 predicted away wins, 2 draws and 18 home wins.", caption: "Figure 30 from my report. Each row is the actual outcome, and each column is the forecast across 150 fixtures." } },
    ],
  },
  {
    slug: "senid", href: senidResearch.report, view: "senid",
    title: "Recognising senescence from the shape of a nucleus",
    subject: "SenID · Research during my MSc at Brown, 2023 · Unpublished",
    authors: "Anthony Agudelo, Matt Murakami and Nikolai Tennant",
    intro: "Our first network classified 74% of the human cells correctly. It missed 83 of the 92 senescent cells. To understand why, we had to look at which mistakes it made.",
    back: "/research/#senid", backLabel: "SenID research", pdf: "/reports/originals/senid.pdf",
    pdfLabel: "Original report (PDF)", code: senidResearch.github,
    sections: [
      { title: "The cells we missed", paragraphs: [
        "Senescent cells have stopped dividing but remain active. We wanted to know whether an image of the nucleus alone could distinguish one of these cells from a cycling cell, which can still divide.",
        "In our first test, 229 of the 321 human cells were cycling. Calling every cell cycling would have scored 71%. Our custom convolutional network did almost exactly that. It correctly identified all 229 cycling cells and just nine senescent ones.",
        "The question I cared about was how many senescent cells we could find. On that measure, called sensitivity, the network scored just under 10%.",
      ], table: { caption: "Human test images from Figure 4. Each row shows how the network classified cells with a known label.", headings: ["Cell label", "Called cycling", "Called senescent"], rows: [["Cycling", "229", "0"], ["Senescent", "83", "9"]] } },
      { title: "Inside one image", paragraphs: [
        "Anthony cultured human and mouse cells and photographed them under a fluorescence microscope. We compared cycling cells with cells treated to induce senescence. A fluorescent stain made the DNA visible, revealing the outline of each nucleus and the pattern of light inside it.",
        "A single microscope field could contain hundreds of nuclei. We used Cellpose to mark the pixels belonging to each one, then centred each nucleus on its own image. Cropping away empty space let the network see more of the structure we wanted it to learn.",
        "The cultures yielded roughly 40,000 cycling cells and 2,000 senescent cells. When we balanced the two groups for training, the smaller group determined how much of the collection we could use.",
      ], figure: { src: "/reports/figures/senid-segmentation.webp", width: 1018, height: 714, alt: "A fluorescence image of many nuclei, a coloured mask identifying each one and a close-up of a single isolated nucleus.", caption: "Figure 1. Each colour in the mask marks a different nucleus. The network saw the greyscale image of an individual nucleus. The colours show how we separated the cells." } },
      { title: "Changing the training data", paragraphs: [
        "I also tested ResNet50, an image classifier that had already learnt to recognise visual patterns. We kept some of its layers fixed and trained the others on our images. In the human-only experiment it recognised 88 of 102 senescent cells. The two networks had different test sets, so we couldn’t attribute the entire change to the choice of model.",
        "The harder question was whether a model could recognise senescence in a species it had never seen. We tested ResNet50 on human nuclei after training it on human cells, on a mixture of both species, or on mouse cells alone.",
        "Imagine picking one cycling cell and one senescent cell at random. ROC AUC measures how often the model ranks the senescent cell higher, counting a tie as half a success. Training on mouse cells alone still gave the right ordering in about 85% of pairs.",
        "The last two columns below give the accuracy written in our 2023 report and the accuracy calculated from each figure’s confusion matrix. Figure 5 shows 183 correct labels out of 206, Figure 6 shows 336 out of 412 and Figure 7 shows 143 out of 206. For the last two experiments the figures and text disagree. The report doesn’t establish why. I use the figures for the counts of individual mistakes below.",
      ], table: senidHumanResults },
      { title: "What changed across species?", paragraphs: [
        "A ranking is only part of the story. To label an individual cell, the network needs a cut-off. At the cut-off used in our tests, the model trained on mouse cells caught 98 of 102 senescent human cells. It also labelled more than half of the cycling human cells as senescent.",
        "If we used those labels to count senescent cells, we’d count 157 in a group that contained 102. That matters when the purpose of an experiment is to estimate how common senescence is in a sample.",
      ], table: { caption: "Counts from the human test images in Figures 5 and 7. Each evaluation included 102 senescent and 104 cycling cells.", headings: ["Training images", "Senescent cells found", "False alarms"], rows: [["Human", "88 of 102", "9 of 104"], ["Mouse", "98 of 102", "59 of 104"]] } },
      { title: "A separate mouse test", paragraphs: [
        "We later changed how we split the data so that each group was represented in training and testing. In the revised mouse test, ResNet50 identified 93 of 99 senescent cells and 84 of 99 cycling cells. We kept this result separate because both the test species and the way we selected the images had changed.",
      ], figure: { src: "/research/senid/resnet-results.png", width: 1197, height: 668, alt: "Training curves, a confusion matrix showing 177 correct classifications among 198 mouse cells, performance curves and example nuclei.", caption: "Figure 8. The revised mouse evaluation. In panel b, the upper right square counts 15 cycling cells classified as senescent. The lower left counts six missed senescent cells." } },
      { title: "What did the network see?", paragraphs: [
        "We used a method called LIME to ask which parts of an image influenced a prediction. It often highlighted the rim of the nucleus, including in examples where the network got the label wrong. One possibility is that the classifier was using differences in nuclear size or shape that varied between our mouse and human cultures.",
        "We also tried to train a classifier on measurements extracted from each image. We couldn’t get that step working reliably, so the experiment left open which physical features explained the predictions.",
        "One way to investigate would be to compare nuclei of similar size, then repeat the test with the outline hidden. I’d also keep every image from the same culture together when splitting the data. That would tell us whether the patterns carry over to a new culture, a harder test than recognising another cell from a familiar microscope field.",
      ] },
    ],
  },
  {
    slug: "airbnb", href: airbnb.report, view: "airbnb",
    title: "How well can a listing predict its nightly price?",
    subject: airbnb.course,
    authors: "Nikolai Tennant, Xinrui Wang, Logan Heft, Sang Park and Austin Huh",
    intro: "A single average is a poor guide to the price of a room or a whole house in Los Angeles County. We used 2022 listing data to ask how much closer we could get from property type, location and amenities.",
    back: "/projects/#airbnb", backLabel: "Airbnb pricing project", pdf: airbnb.poster,
    pdfLabel: "Original poster (PDF)", code: airbnb.github,
    sections: [
      { title: "Making listings comparable", paragraphs: [
        "I converted amenity descriptions into features, explored how many dimensions were needed to describe the listings using principal component analysis, and tested which predictors to retain with forward selection. I compared ordinary linear regression with lasso, which can shrink a predictor’s coefficient to zero.",
        "Our team used multiple imputation for missing values and cross-validation to choose the lasso penalty. We compared both models with a simple benchmark that assigned the mean nightly price to every listing.",
      ] },
      { title: "Where the estimates missed", paragraphs: [
        "Always predicting the mean nightly price missed by about $88 per listing on average. Lasso cut the mean absolute error to about $50. Ordinary linear regression finished within a few cents of it. The largest visible errors were concentrated among expensive listings.",
        "The target was an advertised nightly price. A listing with a high asking price may spend much of the year empty, so the model cannot tell a host what revenue to expect.",
      ], figure: { src: "/projects/airbnb/regression.webp", width: 988, height: 557, alt: "Two predicted-versus-observed price plots show the widening gap at the high end for both regression models.", caption: "From our team poster. A perfect prediction would lie on the diagonal in each panel." } },
    ],
  },
  {
    slug: "city-homicide-rates", href: cityStudy.report, view: "city-study",
    title: "How did homicide rates change across US cities?",
    subject: "Urban data · Collaborative analysis", authors: "Brown University project team",
    intro: "Our team compared three snapshots of major US cities. In 1995 the highest observed rate was almost 75 homicides per 100,000 residents. By 2014 the sample had its lowest average rate of the three years.",
    back: "/projects/", backLabel: "Projects", pdf: "/reports/originals/city-homicide-rates.pdf",
    pdfLabel: "Original report (PDF)", code: cityStudy.github,
    sections: [
      { title: "Three years on the map", paragraphs: [
        "We kept jurisdictions with twelve months of reporting and compared homicides per 100,000 residents. Using population-adjusted rates lets a reader compare cities of different sizes. Each map below comes from the original Tableau analysis.",
      ], table: { caption: "Range in the reporting cities · homicides per 100,000 residents", headings: ["Year", "Lowest", "Highest"], rows: [["1975", "1.64", "44.19"], ["1995", "1.66", "74.51"], ["2014", "0.57", "49.91"]] } },
      { title: "Reading a change in rank", paragraphs: [
        "We also used k-means to group cities with relatively low, middle or high rates within each year. A city's group could change because its rate changed, or because the other cities moved around it. The numerical rates give that movement context.",
        "These snapshots leave the intervening years unobserved. They also leave out jurisdictions with incomplete reporting. They show how the cities in the sample differed, but cannot establish what caused the changes.",
      ] },
    ],
  },
];
