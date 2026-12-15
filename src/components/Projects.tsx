import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { airbnb, cityStudy, earendil, flowStudio, livingLandscapes, premierLeague, ragScholar } from "@/data/portfolio";
import Orchestration from "./Orchestration";
import RagScholarFigure from "./RagScholarFigure";
import DaySlider from "./DaySlider";
import { landscapePage, landscapeRelease } from "@/data/landscapeFacts";

const projectIndex = [
  ["rag-scholar", ragScholar.title], ["premier-league", "Football forecasts"],
  ["airbnb", "Airbnb pricing"], ["living-landscapes", livingLandscapes.title],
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
      <article data-pip-view="living-landscapes" id="living-landscapes" aria-labelledby="landscapes-heading" className="football-project landscapes-project">
        <div>
          <p className="work-credit">{landscapeRelease ? `Free · macOS 13+ · Version ${landscapeRelease.version} · ${landscapeRelease.size}` : "Mac app · Preview"}</p>
          <h2 id="landscapes-heading">{livingLandscapes.title}</h2>
          <p className="work-description">{livingLandscapes.description}</p>
          <p className="work-description">{livingLandscapes.origin}</p>
          <div className="hero-actions">
            {landscapeRelease && (
              <a className="hero-primary" href={landscapeRelease.url}>
                <Download size={16} aria-hidden="true" /> Download for Mac
              </a>
            )}
            <Link className="work-link" href={landscapePage} aria-describedby="landscapes-heading">
              Learn more <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <figure>
          <DaySlider frames={livingLandscapes.dayFrames.map(frame => ({
            ...frame, src: landscapePage + "week/forest/" + frame.time.replace(":", "") + ".jpg",
          }))} start={livingLandscapes.dayStart} label="Morning light, midday and night on forested slopes in the French Pyrenees" />
          <figcaption>The Pyrenees, lit for 21 June in London. Photograph by <a href="https://unsplash.com/photos/2GeemxzkzY8">Damien Dufour</a>, cropped and relit under the <a href={livingLandscapes.photoLicenseUrl}>Unsplash License</a>.</figcaption>
        </figure>
      </article>
      <article data-pip-view="earendil" id="earendil" aria-labelledby="earendil-heading" className="city-project">
        <div><p className="work-credit">Work in progress · Built with a friend</p><h2 id="earendil-heading">{earendil.title}</h2></div>
        <div><p className="work-description">{earendil.description}</p><p className="work-description">{earendil.foundation}</p></div>
      </article>
      <article data-pip-view="flow-studio" id="flow-studio" aria-labelledby="flow-heading" className="city-project">
        <div><p className="work-credit">Private prototype · Class planning</p><h2 id="flow-heading">{flowStudio.title}</h2></div>
        <p className="work-description">{flowStudio.description}</p>
      </article>
      <details className="previous-projects">
        <summary>Previous work</summary>
        <p id="previous-work" data-pip-view="city-study">
          <Link id="city-study" href={cityStudy.report}>{cityStudy.title} <ArrowRight size={14} aria-hidden="true" /></Link>
          <span>Three snapshots of reported rates, mapped in Tableau.</span>
        </p>
      </details>
    </section>
  );
}
