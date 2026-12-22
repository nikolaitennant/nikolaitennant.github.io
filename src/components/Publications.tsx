import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Maximize2 } from "lucide-react";
import { citation, clocksmithDescription, personalInfo, publication, researchProfileLinks, senidResearch } from "@/data/portfolio";
import CopyCitation from "./CopyCitation";
import ResearchSplit from "./ResearchSplit";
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
          <p className="work-description">Our ageing clock, TimeFlies, identified the fly’s age group with 94.6% accuracy on held-out nuclei. Ananya Pavuluri and I traced those predictions back to individual genes. That gave our team a lead to test in living flies.</p>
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
      <section className="research-lead" id="clocksmith" aria-labelledby="research-question" data-pip-view="clocksmith">
        <div>
          <h2 id="research-question">What can one cell tell us about <em>ageing?</em></h2>
          <p>In <a href="#senid">SenID</a>, I trained a model to spot signs of senescence in images of cell nuclei. In our published study, we developed <a href="#timeflies">TimeFlies</a>, a single-cell ageing clock that predicts a fly’s age group from gene expression in one nucleus.</p>
          <h3>Clocksmith <span>Research software in development</span></h3>
          <p>{clocksmithDescription}</p>
          <p>One question stayed with me after developing TimeFlies with the Singh Lab at Brown. How do we know whether an ageing clock has learnt the biology of ageing or simply recognised patterns specific to the samples it was trained on? A single sample can contain thousands of nuclei, so testing a clock on an entirely new sample presents a different challenge.</p>
        </div>
        <ResearchSplit />
      </section>
      <nav aria-label="Research contents">
        {[
          ["timeflies", "TimeFlies", "Single-cell ageing clock"],
          ["senid", "SenID", "MSc research"],
          ["alzheimers", "Alzheimer’s in flies", "Future research question"],
          ["benchmark", "Clock benchmark", "Proposed comparison"],
        ].map(([id, label, status]) =>
          <a href={"#" + id} key={id}><strong>{label} <ArrowDown size={13} aria-hidden="true" /></strong><span>{status}</span></a>
        )}
      </nav>
    </header>
    <article data-pip-view="timeflies" id="publications" aria-labelledby="timeflies-title" className="paper-page mx-auto max-w-6xl px-5 sm:px-8">
      <header id="timeflies" className="paper-header">
        <p className="paper-journal"><a href="https://www.nature.com/srep/about"><i>Scientific Reports</i>, a Nature Portfolio journal</a><time dateTime="2026-04-14">14 April 2026</time></p>
        <h2 id="timeflies-title">TimeFlies</h2>
        <p className="paper-title">{publication.title}</p>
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
          <section aria-labelledby="abstract">
            <h3 id="abstract">What we found</h3>
            <p>TimeFlies is a single-cell ageing clock. We trained it on gene expression from individual nuclei in fruit fly heads. The paper reports 94.6% accuracy on held-out nuclei. For each nucleus, the model chose between four donor ages of 5, 30, 50 and 70 days.</p>
            <p>Two long noncoding RNAs, <i>roX1</i> and <i>roX2</i>, helped distinguish ages across cell types. Both help balance gene activity on the X chromosome. Gunjan Singh and Ananya Pavuluri tested what happened when adult fly neurons made less CLAMP, a protein that regulates both RNAs. Lifespan fell in both sexes compared with controls, with a larger effect in males.</p>
            <a className="work-link" href={publication.link + "#Abs1"}>Read the published abstract <ArrowUpRight size={14} aria-hidden="true" /></a>
          </section>
          <section aria-labelledby="contribution">
            <h3 id="contribution">My contribution</h3>
            <p>In <a href="https://rsinghlab.org/121-2/">Ritambhara Singh’s lab</a> at Brown, I developed the computational method, neural network and software for TimeFlies. Ananya and I worked together to explain and visualise the model’s predictions. I still maintain the software.</p>
            <p>The study was part of <a href="https://www.iisage.org/publications/">IISAGE</a>, a collaboration investigating why ageing differs between the sexes.</p>
            <a className="work-link" href={publication.link + "#author-information"}>Full author contributions <ArrowUpRight size={14} aria-hidden="true" /></a>
          </section>
        </div>
        <ManuscriptFigure figure={figures.results} />
      </div>
      <section className="paper-method" aria-labelledby="model-heading">
        <h3 id="model-heading">Inside the model</h3>
        <p>Each input is the gene expression profile of one nucleus. A one-dimensional convolutional network predicts the donor’s age group. The comparison below reports test F1 across five model families.</p>
        <ManuscriptFigure figure={figures.model} />
      </section>
      <section className="paper-software" data-pip-view="timeflies-software" aria-labelledby="timeflies-software">
        <h3 id="timeflies-software">Research software and model implementation</h3>
        <p>{publication.software}</p>
        <a className="work-link" href={publication.softwareGuide}>Technical documentation <ArrowUpRight size={14} aria-hidden="true" /></a>
      </section>
      <footer className="paper-citation">
        <h3>Citation and figure credits</h3>
        <p>{publication.authors} (2026). {publication.title}. <i>Scientific Reports, 16</i>, Article 17434. <a href={publication.doi}>{publication.doi}</a></p>
        <CopyCitation citation={citation} />
        <p>An earlier version appeared on <a href={publication.preprint}>bioRxiv in 2024</a>.</p>
        <p>Figures 1 and 6 reproduced in full from Tennant, Pavuluri et al. © The Author(s) 2026. <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">Creative Commons Attribution–NonCommercial–NoDerivatives 4.0</a>.</p>
      </footer>
    </article>
    <section data-pip-view="senid" id="senid" className="senid-section" aria-labelledby="senid-heading">
      <div className="mx-auto grid max-w-6xl gap-7 px-5 sm:px-8 md:grid-cols-2 md:items-center md:gap-14">
        <div>
          <p className="work-credit">Brown University · 2023 · Unpublished research</p>
          <h2 id="senid-heading">SenID</h2>
          <p className="work-description">{senidResearch.background}</p>
          <p className="work-description">{senidResearch.motivation}</p>
          <p className="work-description">During my MSc at Brown, I developed SenID with Anthony Agudelo and Matt Murakami. Anthony cultured the cells and imaged their nuclei under a fluorescence microscope. I built the image classifiers and tested whether they could recognise senescence across species. Our team placed second at Brown’s deep learning hackathon, which drew more than 225 participants.</p>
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
    <section data-pip-view="alzheimers" id="alzheimers" className="research-followup mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="alzheimers-heading">
      <header>
        <p className="work-credit">Future research question</p>
        <h2 id="alzheimers-heading">Would neurons in Alzheimer’s fly models look older or younger to TimeFlies?</h2>
      </header>
      <div>
        <p>{publication.alzheimersFinding}</p>
        <p>{publication.alzheimersQuestion}</p>
        <a href={publication.link + "/figures/4"} className="work-link">See the gene comparison in Figure 4 <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </section>
    <section data-pip-view="clock-benchmark" id="benchmark" className="research-followup mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="benchmark-heading">
      <header><p className="work-credit">Proposed benchmark</p><h2 id="benchmark-heading">How do you compare clocks that tell time differently?</h2></header>
      <div><p>{publication.benchmark}</p></div>
    </section>
    </>
  );
}
