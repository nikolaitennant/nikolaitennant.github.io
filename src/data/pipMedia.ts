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
    caption: "Anthony Agudelo imaged this senescent cell nucleus for SenID. Nikolai’s classifier used the shape of the nucleus to distinguish senescent from cycling cells." },
  { id: "art", topic: "about", label: "Baby Octopus · Watercolour", src: "/art/baby-octopus.webp", href: "/about/#art",
    caption: "Nikolai’s watercolour shows red octopuses, a slice of lemon and capers. It depicts a dish he liked to cook on visits to his grandmother in Australia." },
  { id: "art-charcoal", topic: "about", label: "Charcoal still life", src: "/art/charcoal-still-life.webp", href: "/about/#art",
    caption: "A charcoal study of objects on a tabletop, with a takeaway carton at the left and a mirror reflecting part of the arrangement." },
  { id: "airbnb-results", topic: "airbnb", label: "Airbnb · Regression results", src: "/projects/airbnb/regression.webp", href: "/projects/#airbnb",
    caption: "This figure comes from the team’s Los Angeles Airbnb pricing poster. The Lasso model’s mean absolute error was about $50 per night." },
  { id: "football-results", topic: "football", label: "Premier League · Model results", src: "/premier-league-matrix.png", href: "/projects/#premier-league",
    caption: "The confusion matrix compares predicted and observed football match outcomes." },
] as const;
export type PipMedia = (typeof pipMedia)[number];
export const mediaById = (id: unknown) => pipMedia.find(item => item.id === id);
