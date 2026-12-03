import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { airbnb, cityStudy, earendil, flowStudio, premierLeague, ragScholar } from "@/data/portfolio";
import Orchestration from "./Orchestration";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="projects-page mx-auto max-w-6xl px-5 sm:px-8">
      <h1 id="projects-heading">Projects</h1>

      <article data-pip-view="rag-scholar" id="rag-scholar" aria-labelledby="scholar-heading" className="relative scroll-mt-28 rounded-[1.25rem] border border-border p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect className="portfolio-project-glow" spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
        <div className="relative grid items-center gap-6 rounded-xl border border-border bg-background p-5 md:grid-cols-[1fr_1.1fr] md:gap-9 md:p-8">
          <div>
            <p className="work-credit">Independent app · Since 2025</p>
            <h2 id="scholar-heading">{ragScholar.title}</h2>
            <p className="work-description">{ragScholar.description}</p>
            <Orchestration example="scholar" />
            <div className="paper-links">
              <a href={ragScholar.demo}>Try the web demo <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href={ragScholar.github}>RAG Scholar code <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <figure>
            <Image src="/rag-scholar-preview.png" width={1728} height={988} sizes="(max-width: 767px) 90vw, 46vw" alt="RAG Scholar’s web interface with course materials and recent chats" className="h-auto w-full rounded-lg border border-border" />
            <figcaption>The companion web app, open to a student’s workspace.</figcaption>
          </figure>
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
    </section>
  );
}
