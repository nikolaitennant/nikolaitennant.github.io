import Image from "next/image";
import Link from "next/link";
import { brownFellowship } from "@/data/portfolio";

export default function About() {
  return (
    <article data-pip-view="about" className="about-page mx-auto max-w-6xl px-5 sm:px-8">
      <header className="about-mast">
        <div>
          <h1>About me</h1>
          <p className="about-lede">I’m Nikolai. I grew up in a family of filmmakers in Los Angeles and now live in London. I love a good film, support Chelsea and spend a fair bit of my spare time building computers and fixing electronics.</p>
        </div>
        <Image src="/nikolai-tennant-garden.webp?v=2" alt="Nikolai Tennant in a garden" width={240} height={240} sizes="(max-width: 699px) 70px, 165px" priority className="about-portrait" />
      </header>
      <section id="outside-work" aria-label="Outside work" className="about-chapter" data-pip-view="outside-work">
        <div className="about-story">
          <p>I used to cook baby octopus with lemon and capers when I visited my grandmother in Australia. I liked it enough to paint it.</p>
        </div>
        <figure id="art" data-pip-view="art" className="about-art">
          <Image src="/art/baby-octopus.webp" width={756} height={972} alt="My watercolour of red octopuses, lemon and capers" sizes="(max-width: 699px) 35vw, 10rem" />
          <Image src="/art/charcoal-still-life.webp" width={760} height={591} alt="My charcoal still life with a takeaway carton and a reflection" sizes="(max-width: 699px) 48vw, 14rem" />
          <figcaption><i>Baby Octopus</i>, watercolour, and a still life in charcoal.</figcaption>
        </figure>
        <div className="about-story">
          <p>I played club lacrosse at Brown. We won the D2 regionals and finished fifth at nationals. These days you’re more likely to find me in the gym or watching football.</p>
          <p>My <Link href="/projects/football/">Premier League model</Link> called the draw when Chelsea and Liverpool finished 2–2. I’d love to put that down to knowing my team. It only got one other draw right in that test.</p>
        </div>
      </section>
      <section id="background" className="about-chapter" aria-labelledby="about-background">
        <h2 id="about-background">How I got here</h2>
        <div className="about-story">
          <p>I went to Brown to study history, particularly the Russian Revolution. I took up data science alongside my degree and stayed for a master’s.</p>
          <p>I started studying ageing through <Link href="/research/#senid">images of individual cells</Link>. I then joined the Singh Lab to build <Link href="/research/#timeflies">TimeFlies</Link>, an ageing clock for fruit flies.</p>
        </div>
        <div className="about-story">
          <p>I kept working with the lab when I joined <Link href="/experience/#dunnhumby-associate">dunnhumby</Link> to build models for retailers. Today I design and build multi-agent systems at <Link href="/experience/#naturealpha">AlphaX</Link>.</p>
          <p>My interest in health data science goes back to TimeFlies. Trying to understand how the model predicted age gave my labmates a clue they could <Link href="/research/#clamp-result">test in living flies</Link>. Could the changes in gene activity that help predict an age-related disease also point us towards its causes?</p>
        </div>
        <div className="about-notes" id="brown-fellowship">
          <p>I was a <a href={brownFellowship.programme}>Brown Data Science Fellow</a> in the 2021 cohort. <a href={brownFellowship.facultyCv}>Dr Karianne Bergen’s CV</a> lists the fellowship under my earlier name, {brownFellowship.creditedName}.</p>
          <Link href="/research/#clocksmith">What I’m building with Clocksmith <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </article>
  );
}
