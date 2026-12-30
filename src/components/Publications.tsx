import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Maximize2 } from "lucide-react";
import { citation, clocksmithRelease, personalInfo, publication, researchProfileLinks, senidResearch } from "@/data/portfolio";
import GeneComparison from "./GeneComparison";
import comparison from "./GeneComparison.module.css";
import CopyCitation from "./CopyCitation";
import { senidHumanResults } from "@/data/reports";
import ClocksmithShowcase from "./ClocksmithShowcase";
import ResearchDetails from "./ResearchDetails";
import { timefliesImage } from "@/lib/pageMetadata";

const figures = {
  results: {
    number: 1, height: 2008,
    alt: "Four panels compare accuracy and F1 across cell types, rank influential genes, show gene-set enrichment, and list top genes for each cell type.",
    caption: "How well the model distinguishes donor ages, and which genes carry the strongest signal.",
  },
  model: {
    number: 6, height: 902,
    alt: "Held-out F1 scores for five models beside a diagram of the TimeFlies convolutional network mapping one cell’s gene expression to donor age.",
    caption: "The convolutional model alongside four alternatives, with its architecture shown on the right.",
  },
};

function ManuscriptFigure({ figure }: { figure: typeof figures.results }) {
  const file = `/research/timeflies/figure-${figure.number}`;
  const original = file + ".png";
  return (
    <figure data-pip-view={`timeflies-${figure.number}`} className="paper-figure">
      <a href={original} className="paper-figure-image" aria-label={`Open full-size manuscript figure ${figure.number}`}>
        <Image src={file + ".webp"} alt={figure.alt} width={2008} height={figure.height} sizes="(max-width: 700px) 100vw, 60vw" />
      </a>
      <figcaption>
        <p><strong>Figure {figure.number}.</strong> {figure.caption}</p>
        <a href={original} aria-label={`View figure ${figure.number} at full size`}><Maximize2 size={13} aria-hidden="true" /> Full size</a>
      </figcaption>
    </figure>
  );
}

export function ResearchHighlight() {
  return (
    <section data-pip-view="timeflies" id="publications" className="home-research" aria-labelledby="home-research-title">
      <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 sm:px-8 md:grid-cols-2 md:gap-12">
        <div>
          <p className="work-credit">Singh Lab, Brown University</p>
          <h2 id="home-research-title">Can one cell tell us the age of a fly?</h2>
          <p className="work-description">Our ageing clock, TimeFlies, predicted the fly’s age group with 94.6% accuracy on held-out nuclei from the Aging Fly Cell Atlas. Ananya Pavuluri and I traced those predictions back to individual genes. That gave our team a lead to test in living flies.</p>
          <p className="work-description" data-pip-view="clocksmith">I released <Link href="/research/#clocksmith" className="underline underline-offset-4">Clocksmith</Link> so other researchers can build ageing clocks with their own data and test how well they work on new samples.</p>
          <Link href="/research/#timeflies" className="work-link">Explore the study and code <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <figure data-pip-view="timeflies-ages">
          <Link href="/research/#model-heading"><Image src={timefliesImage.url} alt={timefliesImage.alt} width={timefliesImage.width} height={timefliesImage.height} sizes="(max-width: 700px) 94vw, 32rem" /></Link>
          <figcaption>Four donor ages in the Aging Fly Cell Atlas. <Link href="/research/#model-heading">See the model and manuscript figures.</Link></figcaption>
        </figure>
        <Link data-pip-view="senid" href="/research/#senid" className="home-senid">
          <span className="home-nuclei" aria-hidden="true">
            <Image src="/research/senid/cycling.jpg" alt="" width={200} height={200} />
            <Image src="/research/senid/senescent.jpg" alt="" width={200} height={200} />
          </span>
          <span><strong>SenID</strong><span>During my MSc I developed image classifiers to distinguish cycling and senescent cells.</span></span>
          <ArrowRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function Publications() {
  return (
    <>
    <header className="research-mast mx-auto max-w-6xl px-5 sm:px-8">
      <div className="research-profiles flex flex-wrap items-baseline gap-x-5">
        <h1 className="mr-auto">Research</h1>
        <p className="research-fields">Biogerontology and computational biology</p>
        <ul aria-label="Research profiles" className="flex flex-wrap gap-x-4 md:gap-x-5">
          {researchProfileLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href} rel="me" className="work-link max-[379px]:underline max-[379px]:underline-offset-4">
                {label} <ArrowUpRight size={14} className="max-[379px]:hidden" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <Link href="/contact/#research-profiles" className="work-link">All profiles <ArrowRight size={14} aria-hidden="true" /></Link>
      </div>
      <div className="research-lead">
        <h2 id="research-question">What can one cell tell us about ageing?</h2>
        <p>Some of the molecular changes that happen as we age are predictable enough to tell us how old an animal is. Can they also help explain why it ages?</p>
        <p>I study that question using interpretable machine learning, single-cell transcriptomics and biological imaging. I’m especially interested in why some people remain healthy into old age while others develop disease much earlier.</p>
      </div>
      <nav aria-label="Research contents" className="page-contents research-contents">
        {[
          ["current-research", "Current research", "Comparing gene lists"],
          ["timeflies", "TimeFlies", "Single-cell ageing clock"],
          ["clocksmith", "Clocksmith", "Python toolkit · 6 clock designs"],
          ["senid", "SenID", "Cellular senescence"],
          ["questions", "Open questions", "Flies and clock design"],
          ["references", "Paper & software", "Links and citation"],
        ].map(([id, label, subject]) => (
          <a href={"#" + id} key={id}><strong>{label} <ArrowDown size={13} aria-hidden="true" /></strong><span>{subject}</span></a>
        ))}
      </nav>
    </header>
    <section id="current-research" aria-labelledby="current-heading" data-pip-view="current-research" className={comparison.section + " mx-auto max-w-6xl px-5 sm:px-8"}>
      <div>
        <p className="work-credit">Current independent research</p>
        <h2 id="current-heading">Does a better ageing clock identify more useful genes?</h2>
        <p>In <a href="#timeflies">TimeFlies</a>, Ananya Pavuluri and I traced age predictions back to individual genes. That work led Gunjan Singh and Ananya to <a href="#clamp-result">test one of our leads in living flies</a>. It made me wonder how often a different model would send us in a different direction.</p>
        <p>I’m comparing neural networks with simpler clocks using the same training data and holding out whole biological samples. I want to know how much depends on the model, how we process the RNA counts and how much RNA we measure in each cell.</p>
        <h3>What would count as a useful lead?</h3>
        <p>One test is to look in a separate group of animals. Do the same genes change with age in the same direction, within the same cell type? Would I do as well by simply comparing younger and older animals?</p>
        <p>A repeated pattern gives me a reason to investigate a gene. Establishing whether it changes the course of ageing takes a different experiment.</p>
      </div>
      <GeneComparison />
      <div className={comparison.imaging}>
        <h3>Can we see a cell’s next division coming?</h3>
        <p>My <a href="#senid">MSc work on SenID</a> used still images to classify cells. In separate exploratory work with time-lapse microscopy, I’m asking whether a cell’s appearance helps predict whether it will divide again, and how much that depends on the treatment and imaging conditions.</p>
      </div>
    </section>
    <article data-pip-view="timeflies" id="timeflies" aria-labelledby="timeflies-title" className="paper-page mx-auto max-w-6xl px-5 sm:px-8">
      <header id="publications" className="paper-header">
        <p className="paper-journal"><a href="https://www.nature.com/srep/about"><i>Scientific Reports</i>, a Nature Portfolio journal</a><time dateTime="2026-04-14">14 April 2026</time></p>
        <h2 id="timeflies-title">TimeFlies</h2>
        <p id="study-title" className="paper-title">{publication.title}</p>
        <p className="paper-byline"><a href={personalInfo.orcid} rel="me" aria-label="Nikolai Tennant’s ORCID record"><strong>Nikolai Tennant</strong></a> and <strong>Ananya Pavuluri</strong> contributed equally as co-first authors.</p>
        <div className="paper-links">
          <a className="hero-primary" href={publication.link}>Read the paper <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={publication.link + ".pdf"}>Manuscript PDF <Download size={14} aria-hidden="true" /></a>
          <a href={publication.repository}>Model code <ArrowUpRight size={14} aria-hidden="true" /></a>
          <Link href="/blog/timeflies/">How we read the predictions <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
      </header>
      <div className="paper-reading">
        <div className="paper-copy">
          <section className="paper-findings" aria-labelledby="abstract">
            <h3 id="abstract">What we found</h3>
            <p>In <a href="https://rsinghlab.org/121-2/">Ritambhara Singh’s lab</a> at Brown, I built the neural network behind TimeFlies. Using RNA from a single nucleus in a fruit fly’s head, it predicted the fly’s age group (5, 30, 50 or 70 days) with <strong>94.6% accuracy on held-out nuclei</strong> from the Aging Fly Cell Atlas.</p>
            <p>Ananya and I traced individual predictions back to the genes that influenced them. We compared the 100 highest-ranked genes in the male and female clocks. Depending on the cell type, <a href={publication.link + "/figures/3"}>43 to 58 genes appeared on both lists<ArrowUpRight size={14} aria-hidden="true" /></a>. Two long noncoding RNAs, <i>roX1</i> and <i>roX2</i>, helped distinguish ages across cell types.</p>
          </section>
          <section className="paper-findings" aria-labelledby="clamp-result">
            <h3 id="clamp-result">What happened in living flies?</h3>
            <p>The two RNAs help balance gene activity on the X chromosome. Their prominence in the clock led us to CLAMP, a protein that regulates both.</p>
            <p>Gunjan Singh and Ananya Pavuluri reduced CLAMP in the neurons of adult flies. <strong>Both males and females lived shorter lives</strong> than the controls. CLAMP regulates other genes too, so the experiment leaves open how much each RNA contributed. <a href={publication.link + "/figures/5"}>See Figure 5<ArrowUpRight size={14} aria-hidden="true" /></a></p>
          </section>
        </div>
        <ManuscriptFigure figure={figures.results} />
        <div id="genes">
          <h3 id="genes-heading">If I trained TimeFlies again on an independent group of flies, would the same genes rank highest within each cell type?</h3>
        </div>
      </div>
      <ResearchDetails label="My contribution, model architecture and code">
        <div className="paper-background paper-copy">
          <section aria-labelledby="contribution">
            <h3 id="contribution">My contribution</h3>
            <p>I developed the computational method and wrote the TimeFlies software, which I still maintain. Ananya Pavuluri and I worked together on the visualisations that explain the model’s predictions.</p>
            <p>The study was part of <a href="https://www.iisage.org/publications/">IISAGE</a>, a collaboration investigating why ageing differs between the sexes.</p>
            <a className="work-link" href={publication.link + "#author-information"}>Full author contributions <ArrowUpRight size={14} aria-hidden="true" /></a>
          </section>
          <section aria-labelledby="clock-interpretation">
            <h3 id="clock-interpretation">Which genes mattered?</h3>
            <p>We trained TimeFlies on nuclei from the Aging Fly Cell Atlas. We used SHAP to estimate how much each gene contributed to the network’s prediction for an individual nucleus, then compared those contributions within each cell type.</p>
            <a className="work-link" href={publication.link + "#Abs1"}>Published abstract <ArrowUpRight size={14} aria-hidden="true" /></a>
          </section>
        </div>
        <section className="paper-method" aria-labelledby="model-heading">
          <h3 id="model-heading">Inside the model</h3>
          <p>The one-dimensional convolutional network takes a gene expression profile as input. Figure 6 compares F1 scores across five models tested on the same held-out nuclei.</p>
          <Link href="/blog/gene-order/" className="work-link">Does the order of the genes matter? <ArrowRight size={14} aria-hidden="true" /></Link>
          <ManuscriptFigure figure={figures.model} />
        </section>
        <section className="paper-software" data-pip-view="timeflies-software" aria-labelledby="timeflies-software">
          <h3 id="timeflies-software">TimeFlies code</h3>
          <p>We used both the original TensorFlow scripts and the Python package during the study.</p>
          <a className="work-link" href={publication.softwareGuide}>Find the code for each stage <ArrowUpRight size={14} aria-hidden="true" /></a>
        </section>
        <footer className="paper-citation">
          <h3>Citation and figure credits</h3>
          <p>{publication.authors} (2026). {publication.title}. <i>Scientific Reports, 16</i>, Article 17434. <a href={publication.doi}>{publication.doi}</a></p>
          <CopyCitation citation={citation} />
          <p>An earlier version appeared on <a href={publication.preprint}>bioRxiv in 2024</a>.</p>
          <p>Figures 1 and 6 reproduced in full from Tennant, Pavuluri et al. © The Author(s) 2026. <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">Creative Commons Attribution–NonCommercial–NoDerivatives 4.0</a>.</p>
        </footer>
      </ResearchDetails>
    </article>
    <ClocksmithShowcase />
    <section data-pip-view="senid" id="senid" className="senid-section" aria-labelledby="senid-heading">
      <div className="mx-auto grid max-w-6xl gap-7 px-5 sm:px-8 md:grid-cols-2 md:items-center md:gap-14">
        <div>
          <p className="work-credit">MSc research · Brown University · 2023 · Unpublished</p>
          <h2 id="senid-heading">SenID</h2>
          <p className="work-description">For my MSc, I asked whether we could recognise a senescent cell from a single image of its nucleus.</p>
          <p className="work-description">Senescent cells have stopped dividing, but they can still release signals that promote inflammation. They accumulate in our tissues as we age.</p>
          <p className="work-description">I developed SenID with Anthony Agudelo and Matt Murakami. Anthony cultured the cells and imaged their nuclei under a fluorescence microscope. I built the image classifiers. Our team placed second at Brown’s deep learning hackathon, which drew more than 225 participants.</p>
          <p className="work-description">Could a model trained only on mouse cells recognise senescence in human cells? Given one senescent and one cycling human cell, it ranked the senescent cell higher about <strong>85% of the time</strong>. Deciding which individual cells to label was harder.</p>
          <div className="paper-links"><Link href={senidResearch.report}>Project report <ArrowRight size={14} aria-hidden="true" /></Link><a href={senidResearch.github}>SenID code and data <ArrowUpRight size={14} aria-hidden="true" /></a></div>
        </div>
        <div className="senid-samples">
          {["Cycling", "Senescent"].map(label => (
            <figure key={label}>
              <Image src={`/research/senid/${label.toLowerCase()}.jpg`} width={200} height={200} alt={`Processed image of a ${label.toLowerCase()} human cell nucleus from the SenID dataset`} />
              <figcaption>{label} cell</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ResearchDetails label="Results, limitations and follow-up">
          <div id="senid-results" data-pip-view="senid-results" className="senid-study">
            <div>
              <h3>How well did it transfer?</h3>
              <p>We tested ResNet50 on human cells after training it three ways. ROC AUC measures how well the model ranks the cells. Accuracy measures how often it assigns the correct label at a particular cut-off.</p>
              <table>
                <caption>{senidHumanResults.caption}</caption>
                <thead><tr>{senidHumanResults.headings.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
                <tbody>
                  {senidHumanResults.rows.map(([training, ...values]) => (
                    <tr key={training}><th scope="row">{training}</th>{values.map((value, i) => <td key={i}>{value}</td>)}</tr>
                  ))}
                </tbody>
              </table>
              <p className="senid-split-note">The report text and the counts in two figures give different accuracies. The final column shows the fraction of correct labels in each figure. <a className="underline underline-offset-2" href="/reports/originals/senid.pdf#page=6">See Figures 5–7.</a></p>
            </div>
            <div className="senid-errors">
              <h3>Which mistakes did it make?</h3>
              <p>With human training images, the model found 88 of 102 senescent cells and made nine false alarms. With mouse training images it found 98 of 102, but also called 59 of 104 cycling cells senescent.</p>
              <p>I used LIME to examine individual predictions. It often highlighted the rim of the nucleus, even when the model was wrong. Differences in nuclear size or shape could help explain those errors.</p>
              <Link href={senidResearch.report + "#section-4"} className="work-link">Explore the errors in the report <ArrowRight size={14} aria-hidden="true" /></Link>
            </div>
            <figure className="paper-figure">
              <a href="/research/senid/resnet-results.png" className="paper-figure-image" aria-label="Open full-size SenID evaluation figure">
                <Image src="/research/senid/resnet-results.png" width={1197} height={668} sizes="(max-width: 767px) 95vw, 48vw" alt="Training curves, confusion matrix and example predictions for the revised mouse evaluation, from Figure 8 of the SenID report." />
              </a>
              <figcaption><p><strong>Figure 8.</strong> A separate test on mouse cells using a revised data split.</p><a href="/research/senid/resnet-results.png">Full size <Maximize2 size={12} aria-hidden="true" /></a></figcaption>
            </figure>
            <div className="senid-bottleneck">
              <div data-pip-view="senid">
                <h3>What limited the experiment</h3>
                <p>Anthony’s cultures yielded roughly 40,000 cycling cells and 2,000 senescent cells. To give both groups equal weight in training, we could use only a fraction of the cycling-cell images.</p>
              </div>
              <div data-pip-view="senid-follow-up" id="senid-follow-up">
                <h3>Where Anthony took the question next</h3>
                <p>{senidResearch.followUp}</p>
                <a className="work-link" href={senidResearch.followUpUrl}>Anthony’s research at Brown <ArrowUpRight size={14} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </ResearchDetails>
      </div>
    </section>
    <section id="questions" className="research-questions mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="questions-heading">
      <h2 id="questions-heading">Open Questions</h2>
      <div className="research-pair">
        <article id="alzheimers" data-pip-view="alzheimers" aria-labelledby="alzheimers-heading">
          <h3 id="alzheimers-heading">Would neurons in Alzheimer’s fly models look older or younger to TimeFlies?</h3>
          <p>{publication.alzheimersFinding} <a href={publication.link + "/figures/4"}>See Figure 4<ArrowUpRight size={14} aria-hidden="true" /></a></p>
          <p>I’d like to compare the age groups TimeFlies predicts for the same type of neuron in those flies and in controls of the same age.</p>
        </article>
        <article id="reproduction" aria-labelledby="reproduction-heading">
          <h3 id="reproduction-heading">What might reproduction tell us about ageing?</h3>
          <p>In a <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5484032/">Swedish study</a>, life expectancy at 60 was about a year and a half longer for women with at least one child living in Sweden than for those without one. Fathers also lived longer, so the study can’t isolate the effects of giving birth.</p>
          <p>In a <a href="https://pubmed.ncbi.nlm.nih.gov/28122252/">study of female fruit flies</a>, those that reproduced more early in life tended to live shorter lives. Later in life, the association reversed.</p>
          <p>If two female flies are the same age, does the number of offspring they’ve produced so far help predict how much longer they’ll live?</p>
          <p>In a separate group of age-matched females, I’d like to see whether the clock’s predictions vary with the number of offspring.</p>
        </article>
      </div>
    </section>
    <section data-pip-view="clock-benchmark" id="benchmark" className="research-followup mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="benchmark-heading">
      <header><p className="work-credit">Proposed comparison</p><h2 id="benchmark-heading">Clock Benchmark</h2></header>
      <div>
        <h3>How do you compare an age group with an age in days?</h3>
        <p>{publication.benchmark}</p>
      </div>
    </section>
    <section id="references" className="research-followup mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="references-heading">
      <header><h2 id="references-heading">Paper &amp; software</h2></header>
      <div className="[&_a]:underline [&_a]:underline-offset-4">
        <p>{publication.authors} (2026). <a href={publication.doi}>{publication.title}</a>. <i>Scientific Reports, 16</i>, 17434.</p>
        <p><a href={publication.repository}>TimeFlies</a> · Code for the study and <a href={publication.softwareGuide}>analysis guide</a></p>
        <p><a href={clocksmithRelease.repository}>Clocksmith</a> · <a href={clocksmithRelease.pypi}>Python package</a> and <a href={clocksmithRelease.manual}>manual</a></p>
        <p><a href={senidResearch.github}>SenID</a> · <Link href={senidResearch.report}>MSc project report</Link> (2023, unpublished)</p>
      </div>
    </section>
    </>
  );
}
