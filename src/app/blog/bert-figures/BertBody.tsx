import { Fragment, type ReactNode } from "react";
import { marked } from "marked";
import { ArrowDown } from "lucide-react";
import { Attention, Spans } from "./Interactive";
import s from "./figures.module.css";
import blog from "../blog.module.css";

function Figure({ number, title, children, caption }: {
  number: string; title: string; children: ReactNode; caption: ReactNode;
}) {
  return (
    <figure className={s.figure} aria-labelledby={"bert-" + number}>
      <div className={s.sheet}>
        <h3 id={"bert-" + number}><span>{number}</span>{title}</h3>
        {children}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Architecture() {
  return (
    <Figure number="02" title="Where the encoder fits" caption={
      <>The decoder in the <a href="https://arxiv.org/pdf/1706.03762#page=3">original Transformer</a> reads both the encoded source and the translation so far. In <a href="https://aclanthology.org/N19-1423.pdf#page=3">BERT</a>, the question and passage go through the encoder together.</>
    }>
      <div className={s.architecture}>
        <div>
          <strong>Transformer</strong>
          <span>Source text</span>
          <ArrowDown aria-hidden="true" />
          <b className={s.stack}>6 encoder layers</b>
          <ArrowDown aria-hidden="true" />
          <span className={s.extra}>+ earlier output tokens</span>
          <ArrowDown aria-hidden="true" />
          <b className={s.stack}>6 decoder layers</b>
          <ArrowDown aria-hidden="true" />
          <span>Next token scores</span>
        </div>
        <div>
          <strong>BERT Base</strong>
          <span>Question + passage</span>
          <ArrowDown aria-hidden="true" />
          <b className={s.stack}>12 encoder layers</b>
          <ArrowDown aria-hidden="true" />
          <span>One vector per token</span>
          <ArrowDown aria-hidden="true" />
          <b className={s.head}>Answer head</b>
          <ArrowDown aria-hidden="true" />
          <span>Start and end scores</span>
        </div>
      </div>
    </Figure>
  );
}

function Vector({ values }: { values: number[] }) {
  return <span className={s.vector} aria-hidden="true">
    {values.map((v,i) => <i key={i} style={{ opacity: v / 10 }} />)}
  </span>;
}

function Embeddings() {
  const word = [2, 4, 1, 3, 1, 2, 4, 2];
  const segments = [[1, 3, 1, 1, 4, 2, 3, 1], [3, 1, 4, 1, 2, 4, 1, 2]];
  const positions = [[4, 2, 2, 4, 1, 1, 1, 3], [1, 4, 2, 1, 3, 2, 4, 3]];
  return (
    <Figure number="03" title="Two occurrences of “flies”" caption={
      <>Both use row 10029 in the <a href="https://huggingface.co/google-bert/bert-base-uncased/blob/main/vocab.txt">uncased vocabulary</a>. Positions count from zero at [CLS]. Each strip shows eight illustrative components. A stronger colour means a larger value.</>
    }>
      <div className={s.embeddings}>
        <span /><strong>Question</strong><strong>Passage</strong>
        <span>Token</span>
        {[0,1].map(i => <div key={i}>flies<Vector values={word} /></div>)}
        <span>+ Segment</span>
        {segments.map((values,i) => <div key={i}>{i ? "B" : "A"}<Vector values={values} /></div>)}
        <span>+ Position</span>
        {positions.map((values,i) => <div key={i}>{i ? 9 : 5}<Vector values={values} /></div>)}
        <span>= Sum</span>
        {segments.map((segment,i) => <div key={i}><Vector values={word.map((v,k) => v + segment[k] + positions[i][k])} /></div>)}
      </div>
    </Figure>
  );
}

function Encoder() {
  return (
    <Figure number="05" title="Inside one encoder block" caption={
      <>Each curved path adds the input of a sublayer back to its output before layer normalisation. BERT Base repeats this block twelve times, with separate learned weights in each block.</>
    }>
      <div className={s.block}>
        <b>768 components per token</b>
        <div className={s.residual}>
          <ArrowDown aria-hidden="true" />
          <div className={s.operation}>
            <strong>Multi-head self-attention</strong>
            <div className={s.heads} aria-hidden="true">{Array.from({length:12}, (_,i) => <i key={i} />)}</div>
            12 heads × 64 → project to 768
          </div>
          <ArrowDown aria-hidden="true" />
          <div className={s.norm}>Add input &amp; normalise</div>
        </div>
        <div className={s.residual}>
          <ArrowDown aria-hidden="true" />
          <div className={s.operation}>
            <strong>Feed-forward network</strong>
            768 → 3,072 → 768
          </div>
          <ArrowDown aria-hidden="true" />
          <div className={s.norm}>Add input &amp; normalise</div>
        </div>
        <ArrowDown aria-hidden="true" />
        <b>768 components per token</b>
      </div>
    </Figure>
  );
}

// Use the article's worked examples as anchors so unrelated paragraph edits
// don't move a diagram. A missing or duplicated anchor fails the static build.
const placements = [
  { anchor: "The base model has twelve", figure: <Architecture /> },
  { anchor: "The two instances of “flies” use", figure: <Embeddings /> },
  { anchor: "“Samples” gets 9%", figure:
    <Figure number="04" title="Follow one attention head" caption="These scores are illustrative. Only three keys compete here. The final multiplication uses the same three-decimal weights as the worked example.">
      <Attention />
    </Figure> },
  { anchor: "The attention block projects", figure: <Encoder /> },
  { anchor: "an answer in the passage. In [SQuAD 2.0]", figure:
    <Figure number="06" title="Where does the answer start and end?" caption="Illustrative probabilities over five selected positions. The real model scores the full sequence. Here the empty answer wins if its score beats the best valid passage span.">
      <Spans />
    </Figure> },
];

export default async function BertBody({ body }: { body: string }) {
  const paragraphs = body.split("\n\n");
  let start = 0;
  const sections = placements.map(({ anchor, figure }) => {
    const end = paragraphs.findIndex(p => p.includes(anchor));
    if (end < start || end !== paragraphs.findLastIndex(p => p.includes(anchor))) {
      throw new Error("Check BERT diagram placement at " + anchor);
    }
    const text = paragraphs.slice(start, end + 1).join("\n\n");
    start = end + 1;
    return { text, figure };
  });
  sections.push({ text: paragraphs.slice(start).join("\n\n"), figure: <></> });
  return Promise.all(sections.map(async ({text, figure}, i) => (
    <Fragment key={i}>
      <div className={blog.copy} dangerouslySetInnerHTML={{ __html: await marked.parse(text) }} />
      {figure}
    </Fragment>
  )));
}
