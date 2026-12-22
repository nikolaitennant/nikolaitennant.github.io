import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { airbnb, earendil, flowStudio, livingLandscapes, premierLeague, ragScholar } from "@/data/portfolio";
import Orchestration from "./Orchestration";
import RagScholarFigure from "./RagScholarFigure";
import QuotaDownloads from "./QuotaDownloads";
import QuotaWidget from "@/app/projects/quota/Widget";
import { quotaRelease } from "@/data/quota";
import LandscapePreview from "./LandscapePreview";
import { landscapePage, landscapeRelease } from "@/data/landscapeFacts";

const projectIndex = [
  ["rag-scholar", ragScholar.title], ["living-landscapes", livingLandscapes.title],
  ["quota", "Quota"], ["premier-league", "Football forecasts"], ["airbnb", "Airbnb pricing"],
  ["earendil", earendil.title], ["flow-studio", flowStudio.title],
];

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="projects-page mx-auto max-w-6xl px-5 sm:px-8">
      <h1 id="projects-heading">Projects</h1>
      <p className="page-intro">Things I’ve built for fun in my spare time, plus a few favourites from university.</p>
      <nav aria-label="Jump to a project" className="project-index">
        {projectIndex.map(([id, title]) => <a key={id} href={"#" + id}>{title}</a>)}
      </nav>

      <article data-pip-view="rag-scholar" id="rag-scholar" aria-labelledby="scholar-heading" className="scholar-project">
        <div className="scholar-intro">
          <p className="work-credit">Live web app · Private iOS beta on TestFlight</p>
          <h2 id="scholar-heading">{ragScholar.title}</h2>
          <p className="work-description">{ragScholar.description}</p>
          <div className="scholar-actions">
            <a className="hero-primary" href={ragScholar.reader}>Open RAG Scholar <ArrowUpRight size={16} aria-hidden="true" /></a>
            <Link className="work-link" href={ragScholar.evaluation}>Read the evaluation <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <RagScholarFigure />
        <div className="scholar-method">
          <p className="work-description">{ragScholar.longDescription}</p>
          <Orchestration />
          <p className="work-description scholar-evaluation">{ragScholar.evaluationSummary}</p>
          <div className="paper-links">
            <Link href="/blog/rag-scholar/">When a citation gets it wrong <ArrowRight size={14} aria-hidden="true" /></Link>
            <a href={ragScholar.iosSource}>Read the iOS source <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={ragScholar.github}>Retrieval code <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </article>

      <article data-pip-view="living-landscapes" id="living-landscapes" aria-labelledby="landscapes-heading" className="football-project landscapes-project">
        <div className="landscape-intro">
          <div>
            <p className="work-credit">Live wallpaper for Mac and Windows{landscapeRelease && ` · Free · v${landscapeRelease.version}`}</p>
            <h2 id="landscapes-heading">{livingLandscapes.title}</h2>
            <p className="work-description">{livingLandscapes.origin} {livingLandscapes.preview}</p>
          </div>
          <div className="landscape-actions">
            {landscapeRelease && (
              <div className="landscape-downloads">
                <a className="hero-primary" href={landscapeRelease.url} aria-label="Download for Mac">
                  <Download size={16} aria-hidden="true" /><span>Download <span className="download-for">for </span>Mac</span>
                </a>
                {landscapeRelease.windows && (
                  <a className="hero-primary" href={landscapeRelease.windows.url} aria-label="Download for Windows">
                    <Download size={16} aria-hidden="true" /><span>Download <span className="download-for">for </span>Windows</span>
                  </a>
                )}
              </div>
            )}
            <div className="landscape-links">
              <Link className="work-link" href={landscapePage} aria-describedby="landscapes-heading">
                Learn more <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <LandscapePreview />
      </article>
      <article data-pip-view="quota" id="quota" aria-labelledby="quota-heading" className="quota-project">
        <div>
          <p className="work-credit">Desktop widget for Mac and Windows · Free preview · v{quotaRelease.version}</p>
          <h2 id="quota-heading">Quota</h2>
          <p className="work-description">I built Quota for our AI team. We use Claude Code and Codex to assist with development, and keeping track of usage across multiple accounts was unnecessarily time-consuming. Quota brings usage limits and reset times together in a single desktop widget.</p>
          <div className="landscape-actions">
            <QuotaDownloads />
            <div className="landscape-links">
              <Link className="work-link" href="/projects/quota/">Explore Quota <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link className="work-link" href="/projects/quota/#install">Install guide <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <QuotaWidget compact />
      </article>
      <article data-pip-view="football" id="premier-league" aria-labelledby="football-heading" className="football-project">
        <div>
          <p className="work-credit">Sports modelling</p>
          <h2 id="football-heading">{premierLeague.title}</h2>
          <p className="work-description">{premierLeague.description}</p>
          <p className="work-description">{premierLeague.result}</p>
          <div className="paper-links">
            <Link href={premierLeague.report}>Read my report <ArrowRight size={14} aria-hidden="true" /></Link>
            <a href={premierLeague.github}>Forecasting code <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <figure>
          <a href="/premier-league-matrix.png" aria-label="Open the full-size match prediction matrix">
            <Image src="/premier-league-matrix.png" width={1864} height={1454} sizes="(max-width: 767px) 80vw, 25vw" alt="LightGBM confusion matrix. Of 30 draws, 10 were predicted as away wins, 2 as draws and 18 as home wins." className="h-auto w-full" />
          </a>
          <figcaption>Predicted and actual outcomes for 150 matches.</figcaption>
        </figure>
      </article>
      <article data-pip-view="airbnb" id="airbnb" aria-labelledby="airbnb-heading" className="football-project">
        <div><p className="work-credit">{airbnb.course}</p><h2 id="airbnb-heading">{airbnb.title}</h2>
          <p className="work-description">{airbnb.description}</p><p className="work-description">{airbnb.result}</p>
          <div className="paper-links"><Link href={airbnb.report}>Read the study <ArrowRight size={14} aria-hidden="true" /></Link><a href={airbnb.github}>Analysis in R <ArrowUpRight size={14} aria-hidden="true" /></a></div>
        </div>
        <figure><Link href={airbnb.report}><Image src="/projects/airbnb/regression.webp" width={988} height={557} alt="Predicted versus observed nightly prices for linear and lasso regression, from the team poster" sizes="(max-width: 767px) 85vw, 24rem" /></Link><figcaption>Each dot is one listing. On the red line, the predicted price matches the advertised price.</figcaption></figure>
      </article>
      <article data-pip-view="earendil" id="earendil" aria-labelledby="earendil-heading" className="city-project">
        <div><p className="work-credit">Work in progress · Built with a friend</p><h2 id="earendil-heading">{earendil.title}</h2></div>
        <div><p className="work-description">{earendil.description}</p><p className="work-description">{earendil.foundation}</p></div>
      </article>
      <article data-pip-view="flow-studio" id="flow-studio" aria-labelledby="flow-heading" className="city-project">
        <div><p className="work-credit">Private prototype · Class planning</p><h2 id="flow-heading">{flowStudio.title}</h2></div>
        <p className="work-description">{flowStudio.description}</p>
      </article>
    </section>
  );
}
