import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { landscapePage } from "@/data/landscapeFacts";
import { experience, ragScholar } from "@/data/portfolio";
import FootprintGlobe from "./FootprintGlobe";
import { HomeLandscape } from "@/app/projects/living-landscapes/LandscapeShowcase";
import { ResearchHighlight } from "./Publications";
import RetailFigure from "./RetailFigure";
import { ragScholarImage } from "@/lib/pageMetadata";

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
            <a href={experience[0].companyUrl} className="work-source">AlphaX (NatureAlpha) <ArrowUpRight size={14} aria-hidden="true" /></a>
            <p>AI Engineer</p>
          </div>
          <div className="work-lead-copy">
            <h3>Where does a company actually operate?</h3>
            <p className="work-description">
              If a river floods in Thailand, how does a pension fund in London know which of its investments are at risk? A company in its portfolio might depend on a factory in the floodplain, registered under the name of a subsidiary several layers down its corporate structure.
            </p>
            <p className="work-description">
              I designed and built the multi-agent harness behind AlphaX’s asset-location data. In one internal run, it processed 600 companies over a weekend.
            </p>
            <div className="work-lead-method">
              <p className="work-description">
                Specialised agents trace subsidiaries and extract evidence from financial filings, public registries and the web. I developed probabilistic matching methods to reconcile records across sources. A separate set of agents checks the evidence for each site. Coverage checks flag gaps by region and asset type, sending the agents back to investigate.
              </p>
              <p className="work-description">
                Investors can then connect individual sites to their portfolios and assess their exposure to nature, climate and geopolitical risks.
              </p>
            </div>
            <Link className="work-link" href="/experience/#naturealpha">My role at AlphaX <ArrowRight size={16} aria-hidden="true" /></Link>
            <p className="asset-data-note">Explore open power-plant and mine data on this globe, or visit <a href="https://alphax.ai/#platform">AlphaX’s own map</a>.</p>
          </div>
          <FootprintGlobe />
        </article>
      </div>

      <ResearchHighlight />

      <div className="work-stories mx-auto max-w-6xl px-5 sm:px-8">
        <article data-pip-view="tesco-mobile">
          <p className="work-credit">dunnhumby <span>·</span> 2023–2026</p>
          <h3>Rethinking handset assortment at Tesco Mobile</h3>
          <p className="work-description">
            Tesco Mobile shops have limited space, and customers can go years between phones. I rebuilt the grocery assortment logic for handsets, including the score that estimates which phones customers might buy in place of one another. Customer embeddings from an autoencoder trained on data from five million customers were one input to that score.
          </p>
          <Link href="/experience/#dunnhumby-associate" className="work-link">The Tesco Mobile study <ArrowRight size={16} aria-hidden="true" /></Link>
          <RetailFigure />
        </article>
        <article data-pip-view="rag-scholar" id="projects">
          <p className="work-credit">Independent project <span>·</span> Web and iOS</p>
          <h3>RAG Scholar</h3>
          <p className="work-description">
            Upload your class documents and ask a question in your own words. RAG Scholar answers from the material you’ve added and shows you the page it used. Your classes and conversations carry between the web and iPhone.
          </p>
          <div className="scholar-actions">
            <a href={ragScholar.reader} className="hero-primary">Open RAG Scholar <ArrowUpRight size={16} aria-hidden="true" /></a>
            <Link href="/projects/#rag-scholar-demo" className="work-link">Try the iPhone demo <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <figure className="home-scholar-preview">
            <Link href="/projects/#rag-scholar-demo" aria-label="Explore the RAG Scholar iPhone demo">
              <Image src={ragScholarImage.url} width={ragScholarImage.width} height={ragScholarImage.height} sizes="(max-width: 699px) 90vw, 28rem" alt={ragScholarImage.alt} />
            </Link>
            <figcaption>Explore a film editing class and open the passage behind an answer.</figcaption>
          </figure>
        </article>
        <article data-pip-view="living-landscapes" className="home-landscapes">
          <div>
            <p className="work-credit">Live wallpaper <span>·</span> Mac and Windows</p>
            <h3>Living Landscapes</h3>
            <p className="work-description">
              I turned Damien Dufour’s photograph of the French Pyrenees into a wallpaper that follows the sun. Drag the divider to compare it with the original, then move the clock to see the last light catch the mist.
            </p>
            <Link className="work-link" href={landscapePage}>Learn more <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
          <HomeLandscape />
        </article>
      </div>
    </section>
  );
}
