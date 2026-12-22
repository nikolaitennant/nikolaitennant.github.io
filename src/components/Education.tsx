import { brownFellowship, dataFluency, education } from "@/data/portfolio";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Education({ level }: { level: "bachelors" | "masters" }) {
  const masters = level === "masters";
  const degree = education[masters ? 0 : 1];
  return (
    <>
      <p className="timeline-degree employer-context"><a href="https://www.brown.edu/">Brown University <ArrowUpRight size={13} aria-hidden="true" /></a> · {masters ? degree.academicRecord : <a className="underline underline-offset-4" href={dataFluency.programme}>{degree.academicRecord}</a>}</p>
      <div className="station-body">
        <div className="station-prose">
          {masters ? <>
            <p>During my MSc at Brown, I developed the image classifiers behind SenID with Anthony Agudelo and Matt Murakami. Anthony grew and imaged the cells. I tested whether a model could learn the signs of senescence in mouse nuclei and recognise them in human cells.</p>
            <p>Our mouse-trained model distinguished senescent from cycling human cells with a ROC AUC of 0.848. Our team placed second at Brown’s deep learning hackathon, which drew more than 225 participants.</p>
          </> : <>
            <p>I focused on the Russian Revolution and the emergence of the Soviet Union. I also led a team in Brown’s Data Science Club.</p>
            <p>Brown offers <a className="underline underline-offset-4" href={dataFluency.certificates}>certificates in place of minors</a>. {dataFluency.requirements}</p>
            <h3 className="timeline-subheading">Data Science Fellow · 2021</h3>
            <p>I applied to Brown’s <a className="underline underline-offset-4" href={brownFellowship.programme}>Data Science Fellows programme</a> and was selected to work with <a className="underline underline-offset-4" href={brownFellowship.facultyCv}>Dr Karianne Bergen</a>. We developed a module on computing and sustainability for her course <a className="underline underline-offset-4" href={brownFellowship.course}>Machine Learning for the Earth and Environment</a>. I chose readings and wrote activities that asked students to weigh the ethical implications of using machine learning in scientific research.</p>
          </>}
        </div>
        <div className="station-coursework">
          {masters && <Link className="degree-project degree-microscopy" href="/research/#senid" data-pip-view="senid">
            <Image src="/research/senid/senescent.jpg" width={200} height={200} sizes="60px" alt="A human cell nucleus from our SenID microscopy dataset" />
            <span>SenID research and microscopy <ArrowRight size={14} aria-hidden="true" /></span>
          </Link>}
          <details><summary>Selected coursework</summary><p>{degree.coursework.join(" · ")}</p></details>
        </div>
      </div>
    </>
  );
}
