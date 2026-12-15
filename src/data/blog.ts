import { publication, ragScholar } from "@/data/portfolio";
import { ragScholarImage, siteOrigin, timefliesImage } from "@/lib/pageMetadata";

export const feedPath = "/blog/feed.xml";
export const blogDescription = "Notes on machine learning from my research on ageing and the software I build.";

// Author these posts locally. Their Markdown is rendered on the server at build time.
export const posts = [
  {
    slug: "timeflies",
    project: "TimeFlies",
    title: "How a neural network reads a fly’s age from one nucleus",
    description: "How we used gene expression from a single nucleus to predict a fly’s age group, and why two RNAs on the X chromosome caught our attention.",
    date: "2026-12-15",
    image: timefliesImage,
    caption: "The four ages in the Aging Fly Cell Atlas. Each prediction gets one of these four labels.",
    intro: `Imagine giving our neural network a sample from a 40-day-old fruit fly. Even before I see the data, I can tell you one age the model won’t predict. Forty.

In the [study we published in Scientific Reports](${publication.link}), the flies were 5, 30, 50 or 70 days old. Those four ages were the only answers available to our model, TimeFlies. That detail matters when you hear that the clock got the age group right 94.6% of the time.`,
    body: `## What the clock could see

I developed the neural network and software for TimeFlies in Ritambhara Singh’s lab at Brown University. We worked with data from the Aging Fly Cell Atlas. For each prediction, the network saw a snapshot of gene activity from a single nucleus in a fly’s head.

The fly head data covered 16 broad cell types. Think about how much a cell that detects light can differ from one that supports a neuron. You’d expect different sets of genes to be active in each. Yet if both cells came from the same fly, the network had to give the same answer for both.

Across the nuclei we held back for testing, the model picked the correct age group 94.6% of the time. A prediction of 50 days for a 30-day-old fly counted as a mistake. So did a prediction of 70. The accuracy figure treats those two errors equally.

## Why two RNAs stood out

Ananya Pavuluri, my co-first author, and I wanted to understand how the network made those choices. We used a method called SHAP to estimate how much each gene’s activity pushed a prediction towards or away from a particular age group.

Two names kept coming up across cell types. Both *roX1* and *roX2* sit on the X chromosome. They produce long stretches of RNA that do a job of their own in the cell without being translated into proteins.

Male fruit flies typically have one X chromosome and females have two. One way males compensate is by turning up the activity of many genes on their single X. The two RNAs help make that happen. That gave us a link between the model’s predictions and a process that works differently in males and females.

A gene can be a very good clue to a fly’s age simply because its activity changes as the fly gets older. To find out whether the biology behind that clue could also affect how long a fly lives, we needed evidence beyond the model.

Gunjan Singh and Ananya investigated CLAMP, a protein that regulates both RNAs. In our study, flies with less CLAMP in adult neurons had shorter lifespans than controls. The effect was larger in males. CLAMP has other roles too, so the experiment leaves open how much of that effect came through the two RNAs.

## When a wrong prediction gets interesting

Suppose a nucleus from a 30-day-old fly gets a prediction of 50 days. On its own, that tells me very little. I’d want to know how often the clock makes that particular mistake in other 30-day-old flies of the same sex and in the same type of cell.

That’s the question behind our [ongoing work with fly models of Alzheimer’s disease](${new URL("/research/#alzheimers", siteOrigin)}). We’re asking whether the predictions shift consistently towards older or younger groups compared with flies of the same age. Even if we see a shift, calling it “20 extra days of ageing” would give the clock more precision than those four labels allow.

You can explore the [published figures](${publication.link}#Fig1) and the [TimeFlies software](${publication.repository}) I continue to maintain with the Singh Lab.`,
  },
  {
    slug: "rag-scholar",
    project: "RAG Scholar",
    title: "How RAG Scholar quoted the right paper and got the answer wrong",
    description: "A dataset had 5,415 sentences. My study app found a different number in the same paper. Here’s how I check whether a citation supports an answer.",
    date: "2026-12-15",
    image: ragScholarImage,
    caption: "In this example from the iPhone app, you can follow the answer about a station bell straight to page two of the reading.",
    intro: `The dataset contained 5,415 sentences. When I tested an early version of [RAG Scholar](${ragScholar.reader}), it gave me a different figure. I could find that figure in the paper, word for word. It belonged to another system the authors were discussing.

That’s a particularly convincing way for a study app to get something wrong. You click the citation, see the number highlighted and move on. To catch the mistake you have to read far enough back to work out whose experiment you’re looking at.`,
    body: `## What a matching quote can tell you

I built RAG Scholar so students can ask questions about their own lecture notes and readings. It uses retrieval-augmented generation, or RAG. The app searches the material for relevant passages and gives the model a chance to read them before answering.

One of the easiest things to check in code is whether a quotation actually appears on the cited page. In the film example above, the quote contains both the 18 frames and the playback speed of 24 frames per second. You can divide one by the other to check the answer. A rule that just looks for matching words would accept that quote and the one about the wrong dataset equally happily.

The example came from an early check on five questions from [QASPER](https://aclanthology.org/2021.naacl-main.365/), a collection of questions about research papers. Another question asked how the size of a model compared with that of a conventional translation model. The app quoted a passage about memory use. A reader could learn something from that passage and still have no idea which model was bigger.

## A second reader can make the same mistake

I added a separate review. For each proposed answer, the reviewer gets the question, the document it came from and the passage around the quote. It has to judge whether the passage supports that claim about that particular subject.

I replayed the early answers through a small local model. It rejected the passage about memory use. It also accepted the number from the wrong experiment.

That result is why I keep the original source within reach in the app. I want a reader to be able to check the surrounding paragraph, the heading above a table or the sentence that introduces an example. A second model can miss the same detail as the first.

## What I check now

For a separate test, I used four PDFs from two MIT OpenCourseWare courses, one in probability and statistics and one in microeconomics. I wrote the questions and marked the supporting pages in advance. I kept 12 questions aside while working on the tutor.

On those 12, the tutor gave the correct result with supporting pages for all ten questions the readings could answer. It declined the other two. These were simulated study sessions on a small set of readings. How well this works over a semester of messy notes is still an open question.

One of the successful answers pointed to a fraction in a PDF. The excerpt showed the denominator and the result. The numerator was missing. You could verify the calculation by opening the page, but the highlighted text alone was almost useless.

That’s a test I’d add to any evaluation of a study app. Give someone the answer and the citation. Can they work out where the number came from, whose number it is and how to check it for themselves?

The [evaluation notes](${new URL(ragScholar.evaluation, siteOrigin)}) include the early failures, the tests on course material and the cases where the reader declined to answer. The [retrieval and review code](${ragScholar.github}) is on GitHub.`,
  },
].map(post => ({
  ...post,
  path: `/blog/${post.slug}/`,
  dateLabel: new Date(post.date).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" }),
  minutes: Math.ceil((post.intro + " " + post.body).split(/\s+/).length / 220),
}));
