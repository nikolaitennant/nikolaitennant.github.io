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
    intro: "A cell that has stopped dividing can look much like one that is simply resting. We asked whether a fluorescence image of the nucleus carries enough information to recognise senescence, and whether a model trained in one species could recognise it in another.",
    back: "/research/#senid", backLabel: "SenID research", pdf: "/reports/originals/senid.pdf",
    pdfLabel: "Original report (PDF)", code: senidResearch.github,
    sections: [
      { title: "From a field of cells to one nucleus", paragraphs: [
        "Anthony carried out the wet-lab work, culturing cells and imaging their nuclei. I developed the image classifiers and evaluated their performance across species. We used Cellpose to identify individual nuclei so each example corresponded to one cell.",
        "The collection contained roughly 40,000 cycling cells and 2,000 senescent cells. Keeping the classes balanced left a much smaller training set than the total collection suggests.",
      ], figure: { src: "/reports/figures/senid-segmentation.webp", width: 1018, height: 714, alt: "Fluorescence images, segmentation masks and an isolated nucleus from the original SenID report.", caption: "Our preprocessing figure follows the image from a microscopy field to an individual nucleus." } },
      { title: "What transferred between species?", paragraphs: [
        "I compared a custom convolutional network with a fine-tuned ResNet50. Holding the human test species fixed makes the effect of the training data easier to see. The mouse-only model retained some ability to distinguish the two classes, with a clear drop compared with training on human cells.",
      ], table: { caption: "ResNet50 evaluated on human cells · original report", headings: ["Training images", "ROC AUC"], rows: [["Human", "0.947"], ["Mouse and human", "0.919"], ["Mouse", "0.848"]] } },
      { title: "Where the network looked", paragraphs: [
        "LIME explanations often highlighted the nuclear rim. That gave us a feature to investigate, although a highlighted region alone cannot establish which biological change produced a prediction. The size of the minority class and the change in performance across species also limit how broadly these results can be applied.",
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
    back: "/projects/#previous-work", backLabel: "Previous work", pdf: "/reports/originals/city-homicide-rates.pdf",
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
