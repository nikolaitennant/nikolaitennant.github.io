import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Maximize2 } from "lucide-react";
import { citation, personalInfo, publication, senidResearch } from "@/data/portfolio";
import CopyCitation from "./CopyCitation";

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
          <p className="work-description">I co-developed TimeFlies to predict a fly’s age group from gene activity in a single cell. Two RNAs that regulate the X chromosome stood out across cell types. When our collaborators disrupted that pathway, the flies lived shorter lives. The model had picked up a signal that mattered for the whole animal.</p>
          <Link href="/research/" className="work-link">TimeFlies in Scientific Reports <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <figure data-pip-view="timeflies-6">
          <Link href="/research/#model-heading"><Image src="/research/timeflies/figure-6.webp" alt="TimeFlies model comparison and convolutional architecture from the published paper" width={2008} height={902} sizes="(max-width: 700px) 100vw, 50vw" /></Link>
          <figcaption>Figure 6, Tennant, Pavuluri et al. (2026). <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a>.</figcaption>
        </figure>
        <Link data-pip-view="senid" href="/research/#senid" className="home-senid">
          <span className="home-nuclei" aria-hidden="true">
            <Image src="/research/senid/cycling.jpg" alt="" width={200} height={200} />
            <Image src="/research/senid/senescent.jpg" alt="" width={200} height={200} />
          </span>
          <span><strong>Earlier work on ageing</strong><span>SenID used images of cell nuclei to distinguish cycling and senescent cells.</span></span>
          <ArrowRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function Publications() {
  return (
    <>
    <article data-pip-view="timeflies" id="publications" className="paper-page mx-auto max-w-6xl px-5 sm:px-8">
      <header className="paper-header">
        <p className="paper-journal"><a href="https://www.nature.com/srep/"><i>Scientific Reports</i> · Nature Portfolio</a><time dateTime="2026-04-14">14 April 2026</time></p>
        <h1>TimeFlies</h1>
        <p className="paper-title">{publication.title}</p>
        <p className="paper-byline"><a href={personalInfo.scholar} aria-label="Nikolai Tennant on Google Scholar"><strong>Nikolai Tennant</strong></a> and <strong>Ananya Pavuluri</strong> contributed equally as co-first authors.</p>
        <div className="paper-links">
          <a className="hero-primary" href={publication.link}>Read the paper <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={publication.link + ".pdf"}>Manuscript PDF <Download size={14} aria-hidden="true" /></a>
          <a href="https://github.com/rsinghlab/TimeFlies">Model code <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href="#alzheimers">Ongoing Alzheimer’s research <ArrowDown size={14} aria-hidden="true" /></a>
          <a href="#senid">Related work · SenID <ArrowDown size={14} aria-hidden="true" /></a>
        </div>
      </header>
      <div className="paper-reading">
        <div className="paper-copy">
          <section aria-labelledby="abstract">
            <h2 id="abstract">Abstract in brief</h2>
            <p>Can the activity of genes in one cell reveal the age of a fly? We trained TimeFlies on single-nucleus gene expression from fruit fly heads. It classified four donor ages with 94.6% accuracy on held-out data.</p>
            <p>Two long noncoding RNAs, <i>roX1</i> and <i>roX2</i>, stood out across cell types. Both help balance gene activity on the X chromosome. Disrupting that pathway shortened lifespan in both sexes, with a larger effect in males.</p>
            <a className="work-link" href={publication.link + "#Abs1"}>Read the published abstract <ArrowUpRight size={14} aria-hidden="true" /></a>
          </section>
          <section aria-labelledby="contribution">
            <h2 id="contribution">My contribution</h2>
            <p>I developed the computational methodology, model and software, and I continue to maintain TimeFlies. Ananya and I also worked together on explaining and visualising the model’s predictions.</p>
          </section>
        </div>
        <ManuscriptFigure figure={figures.results} />
      </div>
      <section className="paper-method" aria-labelledby="model-heading">
        <h2 id="model-heading">Inside the model</h2>
        <p>A cell’s expression profile is the input. A one-dimensional convolutional network predicts the donor’s age group. The comparison below reports test F1 across five model families.</p>
        <ManuscriptFigure figure={figures.model} />
      </section>
      <footer className="paper-citation">
        <h2>Citation and figure credits</h2>
        <p>{publication.authors} (2026). {publication.title}. <i>Scientific Reports, 16</i>, Article 17434. <a href={publication.doi}>{publication.doi}</a></p>
        <CopyCitation citation={citation} />
        <p>Figures 1 and 6 reproduced in full from Tennant, Pavuluri et al. © The Author(s) 2026. <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">Creative Commons Attribution–NonCommercial–NoDerivatives 4.0</a>.</p>
      </footer>
    </article>
    <section data-pip-view="alzheimers" id="alzheimers" className="research-followup mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="alzheimers-heading">
      <header>
        <p className="work-credit">Ongoing work · Singh Lab</p>
        <h2 id="alzheimers-heading">Do cells in Alzheimer’s-model flies look their age?</h2>
      </header>
      <div>
        <p>{publication.alzheimersFinding}</p>
        <p>{publication.alzheimersQuestion}</p>
        <a href={publication.link + "/figures/4"} className="work-link">See the published comparison in Figure 4 <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </section>
    <section data-pip-view="clock-benchmark" id="benchmark" className="research-followup mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="benchmark-heading">
      <header><p className="work-credit">Benchmark invitation</p><h2 id="benchmark-heading">How do you compare clocks that tell time differently?</h2></header>
      <div><p>{publication.benchmark}</p></div>
    </section>
    <section data-pip-view="senid" id="senid" className="senid-section" aria-labelledby="senid-heading">
      <div className="mx-auto grid max-w-6xl gap-7 px-5 sm:px-8 md:grid-cols-2 md:items-center md:gap-14">
        <div>
          <p className="work-credit">MSc project at Brown · 2023 · Unpublished</p>
          <h2 id="senid-heading">SenID</h2>
          <p className="work-description">{senidResearch.motivation}</p>
          <p className="work-description">I built SenID with Anthony Agudelo and Matt Murakami during my MSc. Anthony cultured the cells and imaged their nuclei under a fluorescence microscope. Using individual nuclei segmented with Cellpose, I compared a custom convolutional network with a fine-tuned ResNet50 and tested how well each model transferred between species. Our team placed second at a hackathon with more than 225 participants.</p>
          <div className="paper-links"><a href={senidResearch.report}>Project report <ArrowUpRight size={14} aria-hidden="true" /></a><a href={senidResearch.github}>SenID code and data <ArrowUpRight size={14} aria-hidden="true" /></a></div>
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
      <div id="senid-results" data-pip-view="senid-results" className="senid-study mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <h3>Does the model transfer between species?</h3>
          <p>ResNet50 separated the two cell states well within one species. When we trained on mouse nuclei and tested on human nuclei, performance fell. LIME, a method for inspecting individual predictions, often highlighted the nuclear rim. Differences in shape and size were a possible explanation.</p>
          <table>
            <caption>ResNet50 results reported in the project write-up</caption>
            <thead><tr><th scope="col">Training images</th><th scope="col">Test images</th><th scope="col">ROC AUC</th></tr></thead>
            <tbody>
              <tr><td>Human</td><td>Human</td><td>0.947</td></tr>
              <tr><td>Mouse</td><td>Human</td><td>0.848</td></tr>
              <tr><td>Human and mouse</td><td>Mouse</td><td>0.960</td></tr>
            </tbody>
          </table>
          <p className="senid-split-note">The mouse test in the last row used a revised, stratified split. The first two rows are results from the earlier evaluation.</p>
        </div>
        <figure className="paper-figure">
          <a href="/research/senid/resnet-results.png" className="paper-figure-image" aria-label="Open full-size SenID evaluation figure">
            <Image src="/research/senid/resnet-results.png" width={1197} height={668} sizes="(max-width: 767px) 95vw, 48vw" alt="Training curves, confusion matrix and example predictions for the revised mouse evaluation, from Figure 8 of the SenID report." />
          </a>
          <figcaption><p><strong>Figure 8.</strong> The revised mouse test from our 2023 report.</p><a href="/research/senid/resnet-results.png">Full size <Maximize2 size={12} aria-hidden="true" /></a></figcaption>
        </figure>
        <div data-pip-view="senid" className="senid-bottleneck">
          <h3>What limited the experiment</h3>
          <p>Anthony’s cultures yielded roughly 40,000 cycling cells and 2,000 senescent cells. To give both groups equal weight in training, we could use only a fraction of the cycling-cell images.</p>
        </div>
        <div data-pip-view="senid-follow-up" id="senid-follow-up">
          <h3>Where Anthony took the question next</h3>
          <p>{senidResearch.followUp}</p>
          <a className="work-link" href={senidResearch.followUpUrl}>Anthony’s research at Brown <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    </>
  );
}
