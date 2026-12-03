import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { experience } from "@/data/portfolio";
import FootprintGlobe from "./FootprintGlobe";
import RetailFigure from "./RetailFigure";

export default function HomeHighlights() {
  return (
    <section id="selected-work" aria-labelledby="work-heading" className="work-index mx-auto max-w-6xl px-5 sm:px-8">
      <header className="work-index-heading">
        <h2 id="work-heading">Selected work</h2>
        <Link href="/experience/" className="work-link">
          Full experience <ArrowRight aria-hidden="true" size={19} />
        </Link>
      </header>

      <article data-pip-view="alphax" id="experience" className="work-lead">
        <div className="work-byline">
          <a href={experience[0].companyUrl} className="work-source">NatureAlpha <ArrowUpRight size={14} aria-hidden="true" /></a>
          <p>AI Engineer</p>
        </div>
        <div className="work-lead-copy">
          <h3>Building the agents behind AlphaX</h3>
          <p className="work-description">
            A company name is the starting point. I build agents that follow its subsidiaries, discover mines, plants and other operating sites, and check what their search missed. AlphaX uses the resulting locations to measure risks such as flood or drought site by site.
          </p>
          <Link className="work-link" href="/experience/#naturealpha">My role at NatureAlpha <ArrowRight size={16} aria-hidden="true" /></Link>
          <p className="asset-data-note">Explore open power-plant and mine data on this globe, or visit <a href="https://alphax.ai/#platform">AlphaX’s own map</a>.</p>
        </div>
        <FootprintGlobe />
      </article>

      <div className="work-stories">
        <article data-pip-view="dunnhumby">
          <p className="work-credit">dunnhumby <span>·</span> 2023–2026</p>
          <h3>Machine learning in retail</h3>
          <p className="work-description">
            Over two years I went from modelling Tesco Mobile’s handset assortment to building an LLM reporting system. My customer profiling projects generated £829K+ in measured business value.
          </p>
          <Link href="/experience/#dunnhumby-associate" className="work-link">Explore my two roles <ArrowRight size={16} aria-hidden="true" /></Link>
          <RetailFigure />
        </article>
        <article data-pip-view="rag-scholar" id="projects">
          <p className="work-credit">Independent project <span>·</span> iOS</p>
          <h3>RAG Scholar</h3>
          <p className="work-description">
            I built a study app that answers questions about your lecture notes and takes you back to the page it used. SwiftUI on the phone, Python behind the search.
          </p>
          <Link href="/projects/" className="work-link">Explore the projects <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link href="/projects/#rag-scholar" className="home-scholar-preview" aria-label="See RAG Scholar and try the demo">
            <Image src="/rag-scholar-preview.png" width={1728} height={988} sizes="(max-width: 699px) 90vw, 32vw" alt="RAG Scholar’s document workspace in the web demo" />
          </Link>
        </article>
      </div>
    </section>
  );
}
