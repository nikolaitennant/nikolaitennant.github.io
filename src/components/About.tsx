import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { experience } from "@/data/portfolio";

export default function About() {
  return (
    <article data-pip-view="about" className="about-page mx-auto max-w-6xl px-5 sm:px-8">
      <header className="about-mast">
        <div>
          <h1>About me</h1>
          <p className="about-opening">I’m Nikolai, an AI engineer in London.</p>
          <p className="about-lede">I grew up in Los Angeles in a family that worked in film. My route into AI took me through a history degree at Brown, a lab studying ageing in fruit flies, and eventually to London.</p>
        </div>
        <Image src="/nikolai-tennant.jpg" alt="Nikolai Tennant" width={240} height={240} sizes="(max-width: 699px) 70px, 165px" priority className="about-portrait" />
      </header>
      <div className="about-story">
        <h2 data-pip-view="alphax">What I work on</h2>
        <p data-pip-view="alphax">At <a href={experience[0].companyUrl}>NatureAlpha</a>, I work on the asset data behind <a href="https://alphax.ai/">AlphaX</a>. To understand a portfolio’s exposure to a flood or a drought, you first need to know which sites its companies own or operate.</p>
        <p data-pip-view="alphax">I build the agents that do that investigation. They start with a company, follow its subsidiaries, find the places it operates and go back for anything the first search missed. I work on both the statistical methods behind those decisions and the software that runs the whole process. <Link href="/experience/#naturealpha">Explore my role</Link>.</p>
        <h2>How I got here</h2>
        <p>My first degree was in history. At Brown I studied the history of law, colonial America and Stalinism alongside a minor in data science. Reading historical sources taught me to ask who made a claim and what evidence would change my mind. I still ask those questions when two records disagree or a model makes a surprising prediction.</p>
        <p>I was also a Data Science Fellow, led a team in the Data Science Club and worked on machine learning for the Earth and environment. I stayed for an MSc in Data Science, graduating with a 4.0.</p>
        <p>In Brown’s Singh Lab, I helped develop a model to read signs of ageing in a single cell. At <Link href="/experience/#dunnhumby-associate">dunnhumby</Link>, I spent over two years working on decisions as different as which phones to stock and how to explain a business result. I taught Python and PySpark to new colleagues there, too.</p>
        <h2>Outside work</h2>
        <p>I’m a Chelsea fan. I even built a <Link href="/projects/#premier-league">Premier League forecasting model</Link>, so you can see exactly how much faith to put in my football predictions. I love film and a good story, too. Ask me what I’ve been watching.</p>
        <p>At home I take electronics apart, solder them and try to get them working again. I make art, too. One of my favourite pieces to build was a three-dimensional plague doctor’s mask in stained glass.</p>
        <figure id="art" data-pip-view="art" className="about-art">
          <Image src="/art/orange-cityscape.webp" width={576} height={620} alt="My painting of a street in orange light and deep blue shadows" sizes="(max-width: 700px) 36vw, 12rem" />
          <Image src="/art/charcoal-still-life.webp" width={760} height={591} alt="My charcoal drawing of shells, a vessel and other objects in a still life" sizes="(max-width: 700px) 50vw, 17rem" />
          <figcaption>Two pieces from my AP Studio Art portfolio.</figcaption>
        </figure>
        <p>At Brown I played club lacrosse. We won the D2 regionals and finished fifth at nationals. If you’d like a different way to explore my work, the little paper bird on this site can take you around. <Link href="/guide/">Meet Pip</Link>.</p>
      </div>
      <aside data-pip-view="timeflies" className="about-aside" aria-label="Selected publication">
        <p className="work-credit">Selected publication</p>
        <Link className="about-paper-image" href="/research/"><Image src="/research/timeflies/figure-6.png" alt="Model evaluation and architecture from the TimeFlies paper" width={2008} height={902} sizes="(max-width: 699px) 85vw, 28vw" /></Link>
        <h2>TimeFlies</h2>
        <p>Ananya Pavuluri and I share first authorship on our paper in <i>Scientific Reports</i>, a Nature Portfolio journal.</p>
        <Link href="/research/" className="work-link">Read about the paper <ArrowRight size={15} aria-hidden="true" /></Link>
        <small>Figure 6, Tennant, Pavuluri et al. (2026). <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a>.</small>
        <Link className="about-cv" href="/cv/">Read my CV <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </aside>
    </article>
  );
}
