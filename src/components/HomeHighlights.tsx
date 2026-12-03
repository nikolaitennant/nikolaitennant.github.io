import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { experience } from "@/data/portfolio";
import FootprintGlobe from "./FootprintGlobe";
import { ResearchHighlight } from "./Publications";
import RetailFigure from "./RetailFigure";

export default function HomeHighlights() {
  return (
    <section id="selected-work" aria-labelledby="work-heading" className="work-index">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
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
      </div>

      <ResearchHighlight />

      <div className="work-stories mx-auto max-w-6xl px-5 sm:px-8">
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
          <p className="work-credit">Independent project <span>·</span> iPhone and iPad</p>
          <h3>RAG Scholar</h3>
          <p className="work-description">
            I built this app for students to tackle hallucinations in AI answers. It retrieves passages from their documents and lets them check a claim against the page it came from.
          </p>
          <Link href="/projects/#rag-scholar" className="work-link">Inside the iOS app <ArrowRight size={16} aria-hidden="true" /></Link>
          <figure className="home-scholar-preview">
            <Link href="/projects/#rag-scholar" aria-label="See the full cited answer in RAG Scholar for iPhone">
              <Image src="/projects/rag-scholar/ios-citation.webp" width={984} height={414} sizes="(max-width: 699px) 90vw, 21rem" alt="An expanded iPhone citation shows a passage about cognitive biases and its source on page 45." />
            </Link>
            <figcaption>A source opened in the iPhone app, using sample course notes.</figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}
