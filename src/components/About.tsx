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
          <p className="about-opening">I’m Nikolai.</p>
          <p className="about-lede">I grew up in a family of filmmakers in Los Angeles. I went to Brown to study history and stayed for an MSc in Data Science. I now build AI systems in London and study the biology of ageing.</p>
        </div>
        <Image src="/nikolai-tennant-garden.webp?v=2" alt="Nikolai Tennant in a garden" width={240} height={240} sizes="(max-width: 699px) 70px, 165px" priority className="about-portrait" />
      </header>
      <AboutTabs background={<>
        <div className="about-story">
          <p>My BA in History focused on the Russian Revolution and the emergence of the Soviet Union. Alongside my degree, I earned Brown’s Undergraduate Certificate in Data Fluency and led a team in the Data Science Club.</p>
          <p id="brown-fellowship">I also applied to Brown’s <a href={brownFellowship.programme}>Data Science Fellows programme</a> and was selected for the 2021 cohort. I worked with <a href={brownFellowship.facultyProfile}>Dr Karianne Bergen</a> to develop a module on computing and sustainability for her course <a href={brownFellowship.course}>Machine Learning for the Earth and Environment</a>. Her <a href={brownFellowship.facultyCv}>faculty CV lists the fellowship on page 7</a> under my earlier name, {brownFellowship.creditedName}.</p>
          <p>During my MSc, I worked on <Link href="/research/#senid">SenID</Link> with Anthony Agudelo and Matt Murakami. I trained neural networks to recognise senescent cells from images of their nuclei.</p>
          <p>In summer 2023 I joined Brown’s Singh Lab to study how ageing differs between male and female fruit flies. I developed the neural network behind <Link href="/research/#timeflies">TimeFlies</Link>, a single-cell ageing clock that predicts a fly’s age group from gene expression in one nucleus.</p>
          <p>I also turned our analysis scripts into a Python package. That gave me the idea for <Link href="/research/#clocksmith">Clocksmith</Link>, a toolkit I’m developing so other researchers can build their own ageing clocks, see which genes influence the predictions and test their clocks on new samples.</p>
        </div>
        <div className="about-story">
          <p>I joined <Link href="/experience/#dunnhumby-associate">dunnhumby</Link> in September 2023 and kept working with the Singh Lab part-time. I wanted to learn how to build models people use to make decisions. At Tesco Mobile, each shop had limited shelf space. I redesigned the score that estimates which phones shoppers would accept as substitutes, helping the team decide what to stock. I then moved into data engineering.</p>
          <p data-pip-view="alphax">At <Link href="/experience/#naturealpha">AlphaX (NatureAlpha)</Link>, I got to design and build a multi-agent AI system from the ground up. I wrote the software that coordinates agents as they trace companies’ operations, check the evidence for each site and go back to investigate gaps.</p>
          <p>What I keep coming back to with TimeFlies is how a prediction led to an <Link href="/research/#clamp-result">experiment</Link>. When Ananya Pavuluri and I looked at how the clock estimated age, two RNAs stood out. A protein called CLAMP regulates both. Gunjan Singh and Ananya reduced CLAMP in the neurons of adult flies. Both males and females lived shorter lives than the controls.</p>
          <p>One day I’d like to start a health technology company that takes the same approach to age-related disease in people. If a change in our cells helps predict who develops a disease, could targeting that change help prevent or treat it?</p>
        </div>
      </>} outside={<>
        <div className="about-story" data-pip-view="outside-work">
          <p>I’m a big Chelsea fan and I love sport. I played club lacrosse at Brown, where we won the D2 regionals and finished fifth at nationals, and I still spend a lot of time in the gym. I built a <Link href="/projects/#premier-league">Premier League forecasting model</Link>, so you can see how much faith to put in my football predictions.</p>
          <p>I grew up around film and still love a good story. I also like making things: building computers, fixing electronics, and the odd drawing or painting.</p>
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
