import Image from "next/image";
import Link from "next/link";
import { brownFellowship } from "@/data/portfolio";
import AboutTabs from "./AboutTabs";

export default function About() {
  return (
    <article data-pip-view="about" className="about-page mx-auto max-w-6xl px-5 sm:px-8">
      <header className="about-mast">
        <div>
          <h1>About me</h1>
          <p className="about-lede">I grew up in a family of filmmakers in Los Angeles. I went to Brown to study history and stayed for an MSc in Data Science. I now build AI systems in London and study the biology of ageing.</p>
        </div>
        <Image src="/nikolai-tennant-garden.webp?v=2" alt="Nikolai Tennant in a garden" width={240} height={240} sizes="(max-width: 699px) 70px, 165px" priority className="about-portrait" />
      </header>
      <AboutTabs background={<>
        <div className="about-story">
          <p>During my master’s, I worked on <Link href="/research/#senid">SenID</Link>. Could we recognise a senescent cell from an image of its nucleus? In Brown’s Singh Lab, I developed the neural network behind <Link href="/research/#timeflies">TimeFlies</Link>, an ageing clock that estimates a fruit fly’s age group from gene activity in one nucleus.</p>
          <p>I kept working with the lab when I joined <Link href="/experience/#dunnhumby-associate">dunnhumby</Link>. I wanted to build models that people use to make decisions. Tesco Mobile needed to decide which phones to stock in each shop. I modelled which alternatives a customer might accept if their first choice was unavailable.</p>
        </div>
        <div className="about-story">
          <p data-pip-view="alphax">I moved into data engineering, then joined <Link href="/experience/#naturealpha">AlphaX</Link>. I designed and built the multi-agent harness that traces companies through their subsidiaries to individual sites, checks the evidence and sends agents back to investigate gaps.</p>
          <p>What I keep coming back to is how a prediction led to an <Link href="/research/#clamp-result">experiment</Link>. When Ananya Pavuluri and I looked at how TimeFlies estimated age, two RNAs stood out. A protein called CLAMP regulates both. Gunjan Singh and Ananya reduced CLAMP in the neurons of adult flies. Both males and females lived shorter lives than the controls.</p>
          <p>I’m interested in pursuing similar questions in human health. Could the changes in gene activity that help predict an age-related disease also point us towards its causes?</p>
        </div>
        <div className="about-notes" id="brown-fellowship">
          <p>I was a <a href={brownFellowship.programme}>Brown Data Science Fellow</a> in the 2021 cohort. <a href={brownFellowship.facultyCv}>Dr Karianne Bergen’s CV</a> lists the fellowship under my earlier name, {brownFellowship.creditedName}.</p>
          <Link href="/research/#clocksmith">What I’m building with Clocksmith <span aria-hidden="true">→</span></Link>
        </div>
      </>} outside={<>
        <div className="about-story" data-pip-view="outside-work">
          <p>I’m a Chelsea fan. One of the few draws my football model called correctly was Chelsea’s 2–2 with Liverpool. I’d love to claim that was down to knowing my team. <Link href="/projects/football/">Here’s what the numbers say.</Link></p>
          <p>I played club lacrosse at Brown, where we won the D2 regionals and finished fifth at nationals. I still spend a lot of time in the gym.</p>
          <p>I grew up around film and still love a good story. I also like building computers, fixing electronics and doing the odd drawing or painting.</p>
        </div>
        <figure id="art" data-pip-view="art" className="about-art">
          <Image src="/art/baby-octopus.webp" width={756} height={972} alt="My watercolour of red octopuses, lemon and capers" sizes="(max-width: 699px) 35vw, 10rem" />
          <Image src="/art/charcoal-still-life.webp" width={760} height={591} alt="My charcoal still life with a takeaway carton and a reflection" sizes="(max-width: 699px) 48vw, 14rem" />
          <figcaption>Baby Octopus, watercolour, and a charcoal still life.</figcaption>
        </figure>
      </>} />
    </article>
  );
}
