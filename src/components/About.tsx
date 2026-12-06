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
          <p className="about-opening">I’m Nikolai, an AI engineer in London.</p>
          <p className="about-lede">I grew up in Los Angeles in a family that made films. I went to Brown for history and stayed for data science.</p>
        </div>
        <Image src="/nikolai-tennant-garden.webp?v=2" alt="Nikolai Tennant in a garden" width={240} height={240} sizes="(max-width: 699px) 70px, 165px" priority className="about-portrait" />
      </header>
      <AboutTabs background={<>
        <div className="about-story">
          <p>My history degree focused on the Russian Revolution and the emergence of the Soviet Union. Reading conflicting accounts taught me to ask who made a claim and what evidence would change my mind. I still ask those questions when a model surprises me.</p>
          <p id="brown-fellowship">Alongside history, I earned Brown’s Undergraduate Certificate in Data Fluency. As a Data Science Fellow, I developed a computing and sustainability module with <a href={brownFellowship.facultyProfile}>Dr Karianne Bergen</a> for her course <a href={brownFellowship.course}>Machine Learning for the Earth and Environment</a>. Her <a href={brownFellowship.facultyCv}>faculty CV lists the fellowship on page 7</a> under my earlier name, {brownFellowship.creditedName}. I stayed at Brown for an MSc in Data Science and graduated with a 4.0.</p>
        </div>
        <div className="about-story">
          <p>After my coursework I spent the summer in Brown’s Singh Lab building TimeFlies. Ananya Pavuluri and I went on to publish <Link href="/research/#timeflies">our study of ageing in fruit flies</Link> as co-first authors. I kept doing research part-time when I joined <Link href="/experience/#dunnhumby-associate">dunnhumby</Link>, where I modelled which phones Tesco Mobile should stock and taught Python and PySpark to new colleagues.</p>
          <p data-pip-view="alphax">Today I build multi-agent systems at <Link href="/experience/#naturealpha">AlphaX (NatureAlpha)</Link>. My focus is the asset-location data that links companies to the sites they operate. A fund looking at flood risk needs to know whether a factory stands on a floodplain and which company in its portfolio depends on it.</p>
        </div>
      </>} outside={<>
        <div className="about-story" data-pip-view="outside-work">
          <p>I love film and a good story. At home I build computers and repair electronics, usually with a soldering iron close by. One of my favourite things I’ve made is a three-dimensional plague doctor’s mask in stained glass.</p>
          <p>I’m a Chelsea fan. I built a <Link href="/projects/#premier-league">Premier League forecasting model</Link>, so you can see how much faith to put in my football predictions.</p>
          <p>At Brown I played club lacrosse. We won the D2 regionals and finished fifth at nationals.</p>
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
