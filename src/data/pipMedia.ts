export const pipMedia = [
  { id: "timeflies-6", topic: "timeflies", label: "TimeFlies · Figure 6", src: "/research/timeflies/figure-6.png", href: "/research/#model-heading",
    caption: "Panel A compares test F1 scores for five model families. The CNN has the highest bar. Panel B shows one nucleus’s expression across 15,992 genes entering a one-dimensional convolutional network and a softmax layer assigning one of four donor ages." },
  { id: "timeflies-1", topic: "timeflies", label: "TimeFlies · Figure 1", src: "/research/timeflies/figure-1.png", href: "/research/#publications",
    caption: "These panels compare performance across cell types and identify genes that contributed to the age predictions." },
  { id: "rag-answer", topic: "rag-scholar", label: "RAG Scholar · Cited answer", src: "/projects/rag-scholar/ios-answer.webp", href: "/projects/#rag-scholar",
    caption: "The iPhone app shows the passage behind its answer about cognitive biases. The citation points to page 45 of the sample psychology document." },
  { id: "rag-home", topic: "rag-scholar", label: "RAG Scholar · Class home", src: "/projects/rag-scholar/ios-home.webp", href: "/projects/#rag-scholar",
    caption: "This is the class workspace in Nikolai’s SwiftUI app, with the selected course, study progress and recent conversations." },
  { id: "senid-results", topic: "senid", label: "SenID · Cross-species results", src: "/research/senid/resnet-results.png", href: "/research/#senid-results",
    caption: "The results compare the cell classifier across training and test species. Mouse-to-human transfer reached 0.848 ROC AUC." },
  { id: "senid-cell", topic: "senid", label: "SenID · Microscopy", src: "/research/senid/senescent.jpg", href: "/research/#senid",
    caption: "This is a fluorescence microscopy image of a senescent cell nucleus from the team’s wet-lab work. Nuclear shape was the input to the image classifier." },
  { id: "art", topic: "about", label: "Nikolai’s street painting", src: "/art/orange-cityscape.webp", href: "/about/#art",
    caption: "Nikolai painted this street scene for AP Studio Art. The charcoal drawing in the same portfolio is a still life." },
  { id: "airbnb-results", topic: "airbnb", label: "Airbnb · Regression results", src: "/projects/airbnb/regression.webp", href: "/projects/#airbnb",
    caption: "This figure comes from the team’s Los Angeles Airbnb pricing poster. The Lasso model’s mean absolute error was about $50 per night." },
  { id: "football-results", topic: "football", label: "Premier League · Model results", src: "/premier-league-matrix.png", href: "/projects/#premier-league",
    caption: "The confusion matrix compares predicted and observed football match outcomes." },
] as const;
export type PipMedia = (typeof pipMedia)[number];
export const mediaById = (id: unknown) => pipMedia.find(item => item.id === id);
