import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { airbnb, cityStudy, earendil, flowStudio, premierLeague, ragScholar } from "@/data/portfolio";
import Orchestration from "./Orchestration";
import RagScholarFigure from "./RagScholarFigure";

const projectIndex = [
  ["rag-scholar", ragScholar.title], ["premier-league", "Football forecasts"],
  ["airbnb", "Airbnb pricing"], ["city-study", "City homicide rates"],
  ["earendil", earendil.title], ["flow-studio", flowStudio.title],
];

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="projects-page mx-auto max-w-6xl px-5 sm:px-8">
      <h1 id="projects-heading">Projects</h1>
      <nav aria-label="Jump to a project" className="project-index">
        {projectIndex.map(([id, title]) => <a key={id} href={"#" + id}>{title}</a>)}
      </nav>

      <article data-pip-view="rag-scholar" id="rag-scholar" aria-labelledby="scholar-heading" className="scholar-project">
        <div className="scholar-intro">
          <p className="work-credit">Independent iOS app · 2025</p>
          <h2 id="scholar-heading">{ragScholar.title}</h2>
          <p className="work-description">{ragScholar.description}</p>
        </div>
        <RagScholarFigure />
        <div className="scholar-method">
          <p className="work-description">I wrote the retrieval service in Python and FastAPI and built the iPhone and iPad app in SwiftUI. In document mode, the model is instructed to cite its claims and say when the supplied documents don’t answer the question.</p>
          <Orchestration />
          <div className="paper-links">
            <a href={ragScholar.iosSource}>Read the iOS source <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={ragScholar.github}>Retrieval code <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={ragScholar.demo}>Web demo (sign-in) <ArrowUpRight size={14} aria-hidden="true" /></a>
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
            <a href={premierLeague.report}>Read my report <ArrowUpRight size={14} aria-hidden="true" /></a>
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
        <div><p className="work-credit">Statistical learning · Brown University, 2023</p><h2 id="airbnb-heading">{airbnb.title}</h2>
          <p className="work-description">{airbnb.description}</p><p className="work-description">{airbnb.result}</p>
          <div className="paper-links"><a href={airbnb.poster}>View our poster (PDF) <ArrowUpRight size={14} aria-hidden="true" /></a><a href={airbnb.github}>Analysis in R <ArrowUpRight size={14} aria-hidden="true" /></a></div>
        </div>
        <figure><a href={airbnb.poster}><Image src="/projects/airbnb/regression.webp" width={988} height={557} alt="Predicted versus observed nightly prices for linear and lasso regression, from the team poster" sizes="(max-width: 767px) 85vw, 24rem" /></a><figcaption>Both models tended to underestimate the most expensive listings.</figcaption></figure>
      </article>
      <article data-pip-view="city-study" id="city-study" aria-labelledby="city-heading" className="city-project">
        <div><p className="work-credit">Collaborative data analysis</p><h2 id="city-heading">{cityStudy.title}</h2></div>
        <div>
          <p className="work-description">{cityStudy.description}</p>
          <div className="paper-links">
            <a href={cityStudy.report}>Report and maps <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={cityStudy.github}>Data and notebook <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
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
