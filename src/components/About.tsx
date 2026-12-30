import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";
import { brownFellowship } from "@/data/portfolio";

export default function About() {
  return (
    <article id="nikolai-tennant" data-pip-view="about" className="about-page mx-auto px-5 sm:px-8">
      <header id="background" className="about-mast">
        <h1>About me</h1>
        <Image src="/nikolai-tennant-garden.webp?v=2" alt="Nikolai Tennant in a garden" width={640} height={640} sizes="(max-width: 639px) 23vw, (max-width: 860px) 24vw, 208px" priority className="about-portrait" />
        <p className="about-story">I grew up in Los Angeles in a family of filmmakers and now live in London. I’ve always loved a good story, which might explain why I went to Brown University to study history, with a particular interest in the Russian Revolution.</p>
        <div className="about-story about-brown">
          I started taking data science courses alongside history and discovered how much I enjoyed programming. As a <a className="inline-block" href={brownFellowship.programme}>Data Science Fellow</a> in 2021, I helped Dr Karianne Bergen design a module on computing and{" "}
          <div className="inline whitespace-nowrap">
            sustainability.
            <details className="about-fellowship">
              <summary><Info size={15} aria-hidden="true" /><span className="sr-only">More about my fellowship at Brown</span></summary>
              <p id="brown-fellowship" className="whitespace-normal">I chose readings and wrote activities for Dr Bergen’s course <a href={brownFellowship.course}>Machine Learning for the Earth and Environment</a>. <a href={brownFellowship.facultyCv}>Her CV</a> lists the fellowship under my earlier name, {brownFellowship.creditedName}.</p>
            </details>
          </div>{" "}
          I ended up staying at Brown for a master’s in data science.
        </div>
      </header>

      <section id="outside-work" aria-label="Outside work" data-pip-view="outside-work" className="about-story">
        <p>One of the things I enjoy most about knowing how to code is being able to pursue pretty much any question that interests me. I’m a lifelong Chelsea fan, so naturally one of my university projects involved predicting Premier League results.</p>
        <p>A few years after handing it in, I was still curious about how well my predictions would hold up against the bookmakers. So I <Link href="/projects/football/">went back and tested them</Link>.</p>
        <p>Outside of work, sport has always been a big part of my life. I played competitive club lacrosse at Brown, and these days I spend a lot of time in the gym. I also enjoy building computers, repairing electronics, drawing and painting.</p>

        <div id="art" data-pip-view="art" className="about-art">
          <figure>
            <Image src="/art/baby-octopus.webp" width={756} height={972} alt="Red octopuses with a slice of lemon and capers" sizes="(max-width: 490px) 56vw, (max-width: 832px) 36vw, 282px" />
            <figcaption><i>Baby Octopus</i>, watercolour. I used to cook octopus when I visited my grandmother in Australia.</figcaption>
          </figure>
          <figure>
            <Image src="/art/charcoal-still-life.webp" width={760} height={591} alt="A pear beside an open carton on a table, with dark, rounded shapes in the foreground" sizes="(max-width: 490px) 90vw, (max-width: 832px) 58vw, 465px" />
            <figcaption><i>Still life</i>, charcoal.</figcaption>
          </figure>
        </div>
      </section>

      <section className="about-story about-research" aria-labelledby="about-ageing">
        <h2 id="about-ageing">The question that has held my attention the longest, though, is why we age.</h2>
        <p>I started studying the biology of ageing during my master’s at Brown, first through <Link href="/research/#senid">images of individual cells</Link> and later through <Link href="/research/#timeflies">gene expression in the Singh Lab</Link>. I enjoyed the research enough to continue working with the lab alongside my career in industry.</p>
        <p>At <Link href="/experience/#dunnhumby-associate">dunnhumby</Link>, I wanted to understand how machine learning and data engineering worked at scale. I moved to <Link href="/experience/#naturealpha">AlphaX</Link> because I wanted to take greater ownership of the systems I was building. Today, I design and build the multi-agent orchestration software that helps investors understand where companies operate and the risks they’re exposed to.</p>
        <p>One of the most rewarding parts of my research at Brown was seeing something we’d identified through a neural network lead to <Link href="/research/#clamp-result">an experiment in living flies</Link>. That experience left me with a question I’m now <Link href="/research/#current-research">pursuing independently</Link>. If two models can both predict age, which one would I trust to suggest a gene worth studying in the lab?</p>
        <p><strong className="font-semibold text-foreground">In the longer term, I’d love to bring together my experience in AI, software engineering and computational biology to tackle some of the questions that first drew me to ageing research.</strong></p>
        <p>Why do some people remain healthy well into old age while others develop age-related diseases much earlier in life? Could we use what we learn from individual cells, alongside health data collected over a lifetime, to understand why those differences arise and ultimately find ways to prevent or delay disease?</p>
      </section>
    </article>
  );
}
