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
          <p className="about-lede">I grew up in Los Angeles in a family that made films, went to Brown for history and stayed for data science. I’m now an AI engineer in London. My research focuses on the biology of ageing.</p>
        </div>
        <Image src="/nikolai-tennant-garden.webp?v=2" alt="Nikolai Tennant in a garden" width={240} height={240} sizes="(max-width: 699px) 70px, 165px" priority className="about-portrait" />
      </header>
      <AboutTabs background={<>
        <div className="about-story">
          <p>My history degree focused on the Russian Revolution and the emergence of the Soviet Union. Reading conflicting accounts taught me to ask who made a claim and what evidence would change my mind. I still ask those questions when a model surprises me.</p>
          <p>I earned Brown’s Undergraduate Certificate in Data Fluency alongside my BA in History.</p>
          <p id="brown-fellowship">I also applied to Brown’s <a href={brownFellowship.programme}>Data Science Fellows programme</a> and was selected for the 2021 cohort. I worked with <a href={brownFellowship.facultyProfile}>Dr Karianne Bergen</a> to develop a module on computing and sustainability for her course <a href={brownFellowship.course}>Machine Learning for the Earth and Environment</a>. Her <a href={brownFellowship.facultyCv}>faculty CV lists the fellowship on page 7</a> under my earlier name, {brownFellowship.creditedName}.</p>
        </div>
        <div className="about-story">
          <p>I stayed at Brown for an MSc in Data Science and graduated with a 4.0. For <Link href="/research/#senid">SenID</Link>, I trained neural networks to recognise senescent cells from images of their nuclei.</p>
          <p>In summer 2023, after finishing my MSc coursework, I joined Brown’s Singh Lab. We asked whether gene expression in a single nucleus could tell us how old a fruit fly was. I developed the neural network behind <Link href="/research/#timeflies">TimeFlies</Link>, which predicts the fly’s age group.</p>
          <p>After graduating, I continued the research part-time alongside my work at <Link href="/experience/#dunnhumby-associate">dunnhumby</Link>. Ananya Pavuluri and I are co-first authors of the study, published in <i>Scientific Reports</i> in 2026.</p>
          <p data-pip-view="alphax">Today I build multi-agent systems at <Link href="/experience/#naturealpha">AlphaX (NatureAlpha)</Link>. The full story is on the <Link href="/experience/">Experience page</Link>.</p>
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
