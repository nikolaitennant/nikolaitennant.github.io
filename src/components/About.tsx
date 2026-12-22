import Image from "next/image";
import Link from "next/link";
import { brownFellowship } from "@/data/portfolio";

export default function About() {
  return (
    <article id="nikolai-tennant" data-pip-view="about" className="about-page mx-auto px-5 sm:px-8">
      <header id="background" className="about-mast">
        <h1>About me</h1>
        <Image src="/nikolai-tennant-garden.webp?v=2" alt="Nikolai Tennant in a garden" width={640} height={640} sizes="(max-width: 639px) 23vw, (max-width: 960px) 26vw, 250px" priority className="about-portrait" />
        <div className="about-story">
          <p>I grew up in Los Angeles in a family of filmmakers and now live in London. I’ve always loved a good story, which might explain why I originally went to Brown University to study history, with a particular interest in the Russian Revolution.</p>
          <p>Somewhere along the way, I discovered how much I enjoyed programming. I started taking data science courses alongside my history degree and ended up staying at Brown for a master’s.</p>
          <details className="about-fellowship">
            <summary>Brown Data Science Fellowship, 2021</summary>
            <p id="brown-fellowship">As a <a href={brownFellowship.programme}>Brown Data Science Fellow</a>, I helped develop a teaching module on computing and sustainability. <a href={brownFellowship.facultyCv}>Dr Karianne Bergen’s CV</a> lists the fellowship under my earlier name, {brownFellowship.creditedName}.</p>
          </details>
        </div>
      </header>

      <section id="outside-work" aria-label="Outside work" data-pip-view="outside-work" className="about-story">
        <p>One of the things I enjoy most about knowing how to code is being able to pursue pretty much any question that interests me. I’m a lifelong Chelsea fan, so naturally one of my university projects involved predicting Premier League results.</p>
        <p>A few years after handing it in, I was still curious about how well my predictions would hold up against the bookmakers. So I <Link href="/projects/football/">went back and tested them</Link>.</p>
        <p>Outside of work, sport has always been a big part of my life. I played competitive club lacrosse at Brown, and these days I spend a lot of time in the gym. I also enjoy building computers, repairing electronics, drawing and painting.</p>

        <div id="art" data-pip-view="art" className="about-art">
          <figure>
            <Image src="/art/baby-octopus.webp" width={756} height={972} alt="Red octopuses with a slice of lemon and capers" sizes="(max-width: 490px) 62vw, (max-width: 800px) 35vw, 260px" />
            <figcaption><i>Baby Octopus</i>, watercolour. I used to cook this dish when I visited my grandmother in Australia.</figcaption>
          </figure>
          <figure>
            <Image src="/art/charcoal-still-life.webp" width={760} height={591} alt="A takeaway carton, a mirror and objects arranged on a tabletop" sizes="(max-width: 490px) 90vw, (max-width: 800px) 56vw, 425px" />
            <figcaption><i>Still life</i>, charcoal. I drew the objects on the table and their reflections in the mirror behind them.</figcaption>
          </figure>
        </div>
      </section>

      <section className="about-story about-research" aria-labelledby="about-ageing">
        <h2 id="about-ageing">The question that has held my attention the longest, though, is why we age.</h2>
        <p>I started <Link href="/research/#senid">studying ageing</Link> during my master’s and kept working with the Singh Lab at Brown when I joined <Link href="/experience/#dunnhumby-associate">dunnhumby</Link> in London.</p>
        <p>I built the neural network behind <Link href="/research/#timeflies">TimeFlies</Link>, which predicted a fruit fly’s age group from gene activity in a single nucleus. When Ananya Pavuluri and I looked at which genes influenced those predictions, two RNAs stood out. What’s stayed with me is seeing Ananya and Gunjan Singh turn that observation into <Link href="/research/#clamp-result">an experiment in living flies</Link>.</p>
        <p>That’s what draws me to health data science. I’d like to understand why two people of the same age can have such different risks of developing a disease like Alzheimer’s. Could changes in gene activity help us predict who’s at risk? And could those same changes help explain why the disease develops?</p>
      </section>
    </article>
  );
}
