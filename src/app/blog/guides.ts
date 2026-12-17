// Precomputed reading guides. Render only the current article's guide in the page.
export type Guide = { summary: string; steps: [string, string][] };

export const guides: Record<string, Guide> = {
  "bert": {
    summary: "BERT reads the question and passage together. Two learned scores tell it where an answer might start and end, including where to point when the answer is missing.",
    steps: [
      ["Find the two flies", "Look for “flies” in the question and again in the passage. Both use the same vocabulary entry. Their positions and segment labels differ."],
      ["Follow the number 30", "One attention head assigns “samples” only 9% of the weight. Multiply that by its value of 10. It contributes more to this component than “days” does."],
      ["Cover a word", "Out of 100 eligible positions, roughly 15 become prediction targets. About 12 of those actually get a mask."],
      ["Count the flies", "We know there were 50 samples. We have no count of flies. In the SQuAD 2.0 setup, BERT can mark an empty answer at the beginning of the input."],
    ],
  },
  "gene-order": {
    summary: "In one saved TimeFlies model, every gene sits at the same sequence position. That changes what the first filter can learn and how to interpret the shuffling experiment.",
    steps: [
      ["Read the picture sideways", "On the left the filter can move over neighbouring genes. On the right all six genes occupy the middle column. The outer columns contain zeros."],
      ["Drop the outside weights", "Multiplying by those zeros removes two whole slices of the filter. The middle slice and the biases reproduced all 256 test outputs."],
      ["Check which model was saved", "The archive has three convolutional layers. The selected configuration in the supplement has two. The five accuracies alone can’t tell us the shape of those inputs."],
    ],
  },
  "predicting-draws": {
    summary: "A draw can have a decent chance in every fixture without ever being the favourite. The odds implied about 110 draws in 457 matches. There were 111.",
    steps: [
      ["Separate the two tests", "The student model picked two of 30 draws. A separate rule using the shortest odds missed all 111 in the larger dataset."],
      ["Keep the 27.8%", "Arsenal were favourites against Brentford. A draw still contributes 0.278 to the expected total."],
      ["Look in the middle", "Two groups miss in opposite directions. The errors nearly cancel in the total. Scoring the probabilities match by match exposes them."],
    ],
  },
  "skye-lighthouse": {
    summary: "A flight over Skye lasts 15 seconds. Holding the light at dusk while the tower moves means tracking the camera and the time of day separately.",
    steps: [
      ["Hold the hour", "On the Projects page, try the Skye video at half speed. Set the clock to 23:00 and watch the lantern follow the tower."],
      ["Find the first sample", "The first coordinate belongs at 0.125 seconds. Multiplying by four gives half a sample, so subtract half to get index zero."],
      ["Reverse the test", "Pause the camera and move the clock through sunset. The brightness should change while the tower stays put."],
    ],
  },
  "retrieval-ranking": {
    summary: "Searching across six papers gained complete evidence on 130 questions and lost it on 14. One loss makes sense once you see what the reader had open.",
    steps: [
      ["Read the graph separately", "The graph tests a title weighting change. The 14 losses come from an earlier experiment about how passages compete for space."],
      ["Try the question alone", "“What is the size of the dataset?” could refer to any of six readings. The new search missed the intended paper entirely."],
      ["Add the open paper’s title", "The relevant passage moved to first place. The reader had already supplied some context simply by opening a document."],
    ],
  },
  "rag-scholar": {
    summary: "A number can appear verbatim in the right paper and still belong to a different experiment. One way to test a citation is to reconstruct the claim using only its highlighted text.",
    steps: [
      ["Identify the count", "The 359 pairs describe a benchmark. Only 40 source sentences per test set were sampled for human evaluation."],
      ["Try a second reader", "Another model rejected a passage about memory use but accepted a number from the wrong experiment. Checking the quote alone missed the error."],
      ["Rebuild the fraction", "Can you recover the calculation from the excerpt? The correct answer and a genuine quotation can still leave the numerator out."],
    ],
  },
  "senid": {
    summary: "A model trained on mouse nuclei could rank human nuclei surprisingly well. The way the images were cropped complicates the interpretation.",
    steps: [
      ["Keep track of the species", "The original comparison tested human cells throughout. The later 0.960 result used a mouse test set."],
      ["Stretch the picture", "A box twice as wide as it is tall becomes a square. That changes the outline the model sees."],
      ["Try preserving the shape", "Padding the short side first would keep the proportions. Comparing predictions on both crops is a proposed experiment."],
    ],
  },
  "timeflies": {
    summary: "The clock had four ages to choose from. An older prediction can be interesting even though you can’t read the difference as extra days of ageing.",
    steps: [
      ["Find the missing age", "The training labels were 5, 30, 50 and 70 days. A 40-day-old fly could never receive its exact age."],
      ["Change the test group", "Training on one sex and testing on the other made the two middle ages especially difficult to distinguish."],
      ["Follow the laboratory result", "Reducing CLAMP in adult neurons shortened lifespan. CLAMP has several functions, so the experiment leaves open how much of the effect involved the two RNAs."],
    ],
  },
};
