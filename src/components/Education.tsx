import { education } from "@/data/portfolio";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Education({ level }: { level: "bachelors" | "masters" }) {
  const masters = level === "masters";
  const degree = education[masters ? 0 : 1];
  return (
    <>
      <p className="timeline-degree employer-context"><a href="https://www.brown.edu/">Brown University <ArrowUpRight size={13} aria-hidden="true" /></a> · {degree.academicRecord}</p>
      {masters ? <>
        <p>During my MSc at Brown, I developed the image classifiers behind SenID with Anthony Agudelo and Matt Murakami. Anthony grew and imaged the cells. I tested whether a model could learn the signs of senescence in mouse nuclei and recognise them in human cells.</p>
        <p>Our mouse-trained model distinguished senescent from cycling human cells with a ROC AUC of 0.848. Our team placed second at Brown’s deep learning hackathon, which drew more than 225 participants.</p>
      </> : <>
        <p>I focused on the Russian Revolution and the emergence of the Soviet Union. Alongside history, I led a team in Brown’s Data Science Club.</p>
        <p>As a Data Science Fellow in 2021, I developed a module on computing and sustainability with <a className="underline underline-offset-4" href="https://vivo.brown.edu/source-documents/docs/k/kbergen_cv.pdf#page=7">Dr Karianne Bergen</a> for her course <a className="underline underline-offset-4" href="https://www.kariannebergen.com/teaching/brown-university/eeps-1340">Machine Learning for the Earth and Environment</a>. I chose readings and wrote activities that asked students to weigh the ethical implications of using machine learning in scientific research.</p>
      </>}
      {masters && <Link className="degree-project degree-microscopy" href="/research/#senid" data-pip-view="senid">
        <Image src="/research/senid/senescent.jpg" width={200} height={200} sizes="60px" alt="A human cell nucleus from our SenID microscopy dataset" />
        <span>SenID research and microscopy <ArrowRight size={14} aria-hidden="true" /></span>
      </Link>}
      <details><summary>Selected coursework</summary><p>{degree.coursework.join(" · ")}</p></details>
    </>
  );
}
