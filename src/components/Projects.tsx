import { chelsea } from "@/app/projects/football/forecasts";
import MatchGraphic from "@/app/projects/football/MatchGraphic";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { airbnb, earendil, flowStudio, livingLandscapes, premierLeague, ragScholar } from "@/data/portfolio";
import Orchestration from "./Orchestration";
import RagScholarFigure from "./RagScholarFigure";
import QuotaDownloads from "./QuotaDownloads";
import QuotaWidget from "@/app/projects/quota/Widget";
import { quotaRelease } from "@/data/quota";
import LandscapePreview from "./LandscapePreview";
import { landscapePage, landscapeRelease, landscapeStore, landscapeWindowsDownload } from "@/data/landscapeFacts";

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

      <h2 className="project-group">Tools and apps</h2>
      <article data-pip-view="rag-scholar" id="rag-scholar" aria-labelledby="scholar-heading" className="scholar-project">
        <div className="scholar-intro">
          <p className="work-credit">Live web app · Private iOS beta on TestFlight</p>
          <h3 id="scholar-heading">{ragScholar.title}</h3>
          <p className="work-description">I built RAG Scholar for students. Ask a question about your course readings, then open the exact passage behind the answer.</p>
          <div className="scholar-actions">
            <a className="hero-primary" href={ragScholar.reader}>Open RAG Scholar <ArrowUpRight size={16} aria-hidden="true" /></a>
            <Link className="work-link" href={ragScholar.evaluation}>Read the evaluation <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <RagScholarFigure />
        <div className="scholar-method">
          <p className="work-description">{ragScholar.longDescription}</p>
          <Orchestration />
          <p className="work-description scholar-evaluation">{ragScholar.rankingResult}</p>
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
            <h3 id="landscapes-heading">{livingLandscapes.title}</h3>
            <p className="work-description">I wanted a photograph on my desktop to change with the light outside. Drag the clock to change the light, or tap either image to play the video.</p>
          </div>
          <div className="landscape-actions">
            {landscapeRelease && (
              <div className="landscape-downloads">
                <a className="hero-primary" href={landscapeRelease.url} aria-label="Download for Mac">
                  <Download size={16} aria-hidden="true" /><span>Download <span className="download-for">for </span>Mac</span>
                </a>
                {landscapeWindowsDownload && (
                  <a className="hero-primary" href={landscapeWindowsDownload}
                    aria-label={landscapeStore ? "Download for Windows from Microsoft Store" : "Download for Windows"}>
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
          <p className="work-credit">Desktop app for Mac and Windows · Free · v{quotaRelease.version}</p>
          <h3 id="quota-heading">Quota</h3>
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
      <h2 className="project-group">Questions I started at Brown</h2>
      <article data-pip-view="football" id="premier-league" aria-labelledby="football-heading" className="football-project">
        <div>
          <p className="work-credit">2022 · Revisited in 2026</p>
          <h3 id="football-heading">{premierLeague.title}</h3>
          <p className="work-description">My model got two of 30 draws right. One was Chelsea against Liverpool. I went back to see how much it knew that the bookmakers didn’t.</p>
          <Link className="work-link forecast-link" href={premierLeague.explorer}>Explore the match forecasts <ArrowRight size={16} aria-hidden="true" /></Link>
          <div className="paper-links">
            <Link href={premierLeague.report}>Read my report <ArrowRight size={14} aria-hidden="true" /></Link>
            <a href={premierLeague.github}>Forecasting code <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <MatchGraphic game={chelsea} />
      </article>
      <article data-pip-view="airbnb" id="airbnb" aria-labelledby="airbnb-heading" className="city-project">
        <div><p className="work-credit">2023 · Team study</p><h3 id="airbnb-heading">Airbnb pricing</h3></div>
        <div>
          <p className="work-description">How close can you get to the advertised price of a night in Los Angeles from a listing’s location, property type and amenities?</p>
          <div className="paper-links"><Link href={airbnb.report}>Read the study <ArrowRight size={14} aria-hidden="true" /></Link><a href={airbnb.github}>Analysis in R <ArrowUpRight size={14} aria-hidden="true" /></a></div>
        </div>
      </article>
      <h2 className="project-group">In progress</h2>
      <article data-pip-view="earendil" id="earendil" aria-labelledby="earendil-heading" className="city-project">
        <h3 id="earendil-heading">{earendil.title}</h3>
        <p className="work-description">A friend and I are building a tool that lets you simulate a real event and question the agents about their decisions. {earendil.foundation}</p>
      </article>
      <details className="early-projects">
        <summary>Earlier prototypes</summary>
        <article data-pip-view="flow-studio" id="flow-studio" aria-labelledby="flow-heading" className="city-project">
          <h3 id="flow-heading">{flowStudio.title}</h3>
          <p className="work-description">Could an instructor shorten a Vinyasa class while keeping their favourite sequence intact? I explored that idea with a graph of poses and transitions.</p>
        </article>
      </details>
    </section>
  );
}
