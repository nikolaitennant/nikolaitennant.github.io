// Editorial summaries are bundled with each article so opening Pip needs no model call.
type Step = [question: string, explanation: string, link?: [label: string, href: string]];
export type Guide = { takeaway: string; summary: string; steps: Step[] };

export const guides: Record<string, Guide> = {
  bert: {
    takeaway: "BERT is a language model that uses the text on both sides of a word to work out what it means.",
    summary: "In “time flies” and “fruit flies”, BERT starts with the same set of numbers for “flies”. The surrounding words change those numbers. For question answering, BERT reads the question and passage together and learns to mark where the answer starts and ends. In this example, we know the flies were 30 days old and 50 samples were collected. How many flies were there? We can’t tell. Several samples could come from one fly.",
    steps: [
      ["How does BERT tell the two uses of “flies” apart?", "Both start with the same vocabulary entry. One appears in the question at position 5, the other in the passage at position 9. BERT adds vectors for the position and the part of the input each word belongs to. The two representations already differ before the first layer.", ["Compare the embeddings", "#bert-03"]],
      ["What does attention actually add up?", "Each token gets a weight and a vector of values. In the example, “days” gets 66.5% of the weight and “samples” gets 9%. Multiply by their first values, 1 and 10. Now “samples” contributes 0.9, more than the 0.665 from “days”. A picture of the weights alone would hide that.", ["Try the three calculations", "#bert-04"]],
      ["How does it learn to use context?", "During pre-training, BERT tries to recover selected tokens. Of every 100 eligible positions, about 15 become targets. Roughly 12 get a mask. At the others, BERT sees a random token or the original one. That gives it practice predicting words even when there’s no visible gap."],
      ["How can the model answer with nothing?", "In the SQuAD 2.0 setup, the first token, [CLS], doubles as a place to put an empty answer. Its score competes with the best span in the passage. Try switching from Samples to Flies and watch where the start and end scores move.", ["Change the question", "#bert-06"]],
    ],
  },
  "gene-order": {
    takeaway: "In an archived TimeFlies model, changing over a million weights left every tested output of the first layer unchanged.",
    summary: "The model put all 15,992 genes at one position. A filter three positions wide saw zeros on either side, so only its middle weights contributed. That explains why this layer could work with genes in alphabetical order. The five shuffled runs in the paper scored within half a percentage point of one another, but their exact saved configurations still need checking.",
    steps: [
      ["Which way does the filter move?", "Think of six numbers in a row. A filter can read three at a time and slide along the row. Stack the same six numbers at a single position and there’s nowhere to slide. The archived network used the second arrangement, with 15,992 measurements in the stack."],
      ["How was that checked?", "Eight synthetic inputs went through 32 filters. Using only the middle weights and biases reproduced all 256 results to ten decimal places. Replacing the weights on the two outer slices with random numbers made no difference."],
      ["What can the five published runs tell us?", "After retraining with shuffled columns, accuracy ranged from 94.35% to 94.83%. The archive has three convolutional layers and the selected configuration has two. To work out how gene order affected the biology, compare the genes each run ranked most highly, including runs that changed only the random seed."],
    ],
  },
  "predicting-draws": {
    takeaway: "Picking the favourite missed all 111 draws. Adding up the draw probabilities predicted 109.77.",
    summary: "A draw can be fairly likely in hundreds of fixtures without ever being the likeliest result in one. The total looks remarkably accurate, but two groups of matches missed in opposite directions. Scoring each match separately showed the odds had a small advantage even over a forecast that knew the final draw rate in advance.",
    steps: [
      ["Was this the original football model?", "There are two tests here. The model trained at Brown picked two of 30 draws in 150 games. The separate calculation used bookmaker prices across 457 fixtures and picked the shortest odds each time."],
      ["How did the model compare on the same games?", "In a later refit covering two tests of 150 games each, the model’s draw probabilities were slightly better in the first and worse in the second. The odds did better across all three outcomes in both tests.", ["Explore the 300 forecasts", "/projects/football/"]],
      ["Where does the fraction of a draw come from?", "For Brentford against Arsenal, the three prices implied probabilities adding up to 105.7%. Dividing each by that total removes the margin under a proportional assumption. The draw then contributes 0.278 to the expected total, whoever actually won."],
      ["How good was the forecast for individual games?", "In one group the odds implied about 11 draws and 15 happened. In the next they implied about 24 and 19 happened. Squaring each fixture’s probability error before averaging stops opposite errors cancelling. The odds scored 0.1820 against 0.1839 for the constant forecast. Lower is better."],
    ],
  },
  "skye-lighthouse": {
    takeaway: "An eighth of a second is enough to put the light about ten pixels away from its lighthouse.",
    summary: "In the 15-second flight over Skye the camera keeps moving even when you hold the scene at dusk. The video time tells the renderer where the tower is. The hour you choose tells it how brightly to light the lamp. The trick is knowing exactly when each of the 60 recorded positions was measured.",
    steps: [
      ["Where do those ten pixels come from?", "The tower crosses about 31% of a 3,840-pixel image in roughly 15 seconds. That’s about 80 pixels a second on average. Look up the position an eighth of a second early and the glow can float clear of the lantern."],
      ["Why subtract half a sample?", "There are four positions per second, measured at the middle of each quarter-second. At the first sample, 0.125 seconds, multiplying by four gives 0.5. Subtracting half brings you back to the first entry, index zero."],
      ["How can I see the two clocks working?", "In a browser with WebGL 2, choose Recorded video and hold the clock at 23:00. The lamp follows the tower. Then pause the flight and drag the time through sunset. The light changes while the tower stays still.", ["Try the Skye flight", "/projects/?scene=skye#living-landscapes"]],
    ],
  },
  "retrieval-ranking": {
    takeaway: "“What is the size of the dataset?” sent the search to the wrong papers. Adding the title of the open PDF put the right passage first.",
    summary: "Searching across all six papers raised complete evidence coverage from 282 to 398 of 736 questions. Matching the questions individually revealed 130 gains and 14 losses. One of those losses exposed an assumption in the test. The reader knew which paper was open. The search had to guess from six papers.",
    steps: [
      ["Why did upload order matter?", "The old search reserved space for readings as it reached them. A useful document uploaded last could lose out. Taking the eight strongest passages across all six readings let a good passage compete regardless of when it arrived."],
      ["What went wrong with the dataset question?", "“What is the size of the dataset?” made sense next to the Flickr30K paper. On its own it could apply to any of the six papers. The old search put the opening passage seventh. The new one filled all eight places with other papers."],
      ["Why not give titles more weight everywhere?", "Supplying the title of the open document identifies the intended source. Giving unusual title words extra weight across every search is a different change. In a separate test it gained three questions in one batch and lost two in the next. That change stayed out."],
    ],
  },
  "rag-scholar": {
    takeaway: "A citation can take you to the exact number on the right page and still support the wrong answer.",
    summary: "Two papers reported 359 sentence pairs in a test set. One sampled just 40 source sentences from that set for human ratings. Confusing those counts would inflate the sample almost ninefold. In another test, a second AI accepted a number from the wrong experiment. The useful check is whether a reader can reconstruct the claim from the highlighted evidence alone.",
    steps: [
      ["What did the first answer get wrong?", "The authors had counted 5,415 sentences across four election debates. The app quoted a different number that genuinely appeared in their paper. It described another system the authors were discussing."],
      ["Did a second model catch it?", "A local replay rejected a passage about memory use when the question asked about model size. It accepted the number from the wrong experiment. In the separate 359 versus 40 test, the app did correct the mistaken premise and cited the relevant pages."],
      ["How would you test the citation yourself?", "Hide the PDF and try to reproduce the calculation from the highlighted text. In one test all 23 quotations matched their pages, yet a fraction was missing its numerator. Opening the PDF made the arithmetic obvious. The excerpt alone left the reader guessing."],
    ],
  },
  senid: {
    takeaway: "A model trained on mouse cells ranked human cells correctly about 85% of the time in pairs. Its accuracy on individual cells was under 70%.",
    summary: "Ranking asks which of two cells is more likely to be senescent. Classifying one cell requires a cut-off. Obscuring the edge of the nucleus often changed the prediction. Resizing microscope images into squares could have distorted that very outline. A comparison that preserves the original proportions could help separate the two effects.",
    steps: [
      ["Which cells were in the test?", "The original comparison always tested human cells. Training on human, mixed and mouse cells gave areas under the ROC curve of 0.947, 0.919 and 0.848. The later 0.960 result came from testing on mice."],
      ["Why look at the outline?", "Covering parts of an image changed the prediction when the edge was obscured, even on some mistakes. That suggests the perimeter mattered. It doesn’t establish whether the clue came from cell biology or image preparation."],
      ["What would a fair comparison look like?", "An 80 by 40 crop stretched to a square doubles the relative height. Add 20 black rows above and below first, then resize the square. Comparing both versions of the same nucleus would isolate the change in proportions. That experiment hasn’t been run."],
    ],
  },
  timeflies: {
    takeaway: "TimeFlies picked the right age group for 94.6% of the nuclei it tested. It could never predict an age of 40 days.",
    summary: "The only choices were 5, 30, 50 and 70 days. A prediction of 50 for a 30-day-old fly can’t establish 20 extra days of ageing. The more revealing result came from following the genes the network relied on. Reducing a protein that regulates two of those genes shortened lifespan in both sexes.",
    steps: [
      ["Why are the middle ages harder to interpret?", "When a clock trained on one sex was tested on the other, most struggled to distinguish the middle ages. Comparing healthy and diseased flies means matching age, sex and cell type and looking at the whole distribution of predictions."],
      ["What did the network pick up?", "Removing 1,758 noncoding genes lowered performance. Two RNAs that repeatedly ranked highly, roX1 and roX2, help male flies increase activity on their single X chromosome. The age predictions had led to a process that differs between the sexes."],
      ["What did the lab experiment establish?", "Reducing CLAMP in adult neurons shortened lifespan in both sexes. CLAMP regulates both RNAs and other genes too. The experiment measured survival directly, but it couldn’t tell us how much of that change came from either RNA alone.", ["Read the survival results", "https://www.nature.com/articles/s41598-026-48613-0#Fig5"]],
    ],
  },
};
