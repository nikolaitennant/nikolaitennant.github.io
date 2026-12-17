"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Headphones, X } from "lucide-react";
import GhostArtwork from "@/components/ghost/GhostArtwork";
import type { Guide } from "./guides";
import styles from "./ArticleTools.module.css";

const recordings: Record<string, string> = {
  "bert": "399b75b1",
  "rag-scholar": "e4132f7a",
  "senid": "2394e749",
  "timeflies": "600d265f",
};

export default function ArticleTools({ slug, guide }: { slug: string; guide: Guide }) {
  const player = useRef<HTMLAudioElement>(null);
  const listen = useRef<HTMLButtonElement>(null);
  const pip = useRef<HTMLButtonElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [step, setStep] = useState(-1);
  const [rate, setRate] = useState(1);
  const last = guide.steps.length;
  const item = guide.steps[step - 1];
  const version = recordings[slug] ? "eleven-v4-" + recordings[slug] : "eleven-v4";
  const url = "/blog/audio/" + slug + ".mp3?v=" + version;

  useEffect(() => {
    const audio = player.current;
    return () => { audio?.pause(); };
  }, []);

  function toggleAudio() {
    const audio = player.current;
    if (!audio) return;
    if (open) {
      audio.pause();
      setOpen(false);
      return;
    }
    setFailed(false);
    setOpen(true);
    audio.playbackRate = rate;
    void audio.play().catch(error => {
      if (error.name !== "AbortError" && error.name !== "NotAllowedError") setFailed(true);
    });
  }

  return (
    <section className={styles.tools} aria-label="Article tools">
      <div className={styles.bar}>
        <button type="button" ref={listen} aria-expanded={open} aria-controls={id + "audio"} onClick={toggleAudio}>
          <Headphones size={17} aria-hidden="true" />{open ? "Close audio" : "Listen to this article"}
        </button>
        <button type="button" ref={pip} aria-expanded={step >= 0} aria-controls={id + "guide"} onClick={() => setStep(step < 0 ? 0 : -1)}>
          <span className={styles.pip}><svg className="visit-character" viewBox="0 0 160 132" aria-hidden="true"><GhostArtwork /></svg></span>
          Summarise with Pip
        </button>
      </div>
      <div hidden={!open} id={id + "audio"} className={styles.audio} onKeyDown={e => {
        if (e.key === "Escape") { toggleAudio(); listen.current?.focus(); }
      }}>
        <div className={styles.row}>
          <audio ref={player} controls preload="none" aria-label="Article narration" src={url}
            onRateChange={e => setRate(e.currentTarget.playbackRate)}
            onError={() => setFailed(true)} />
          <select aria-label="Narration speed" value={rate} onChange={e => {
            if (player.current) player.current.playbackRate = Number(e.target.value);
          }}>
            {[...new Set([0.75, 1, 1.25, 1.5, 1.75, 2, rate])].sort((a,b) => a-b).map(r => <option key={r} value={r}>{r}×</option>)}
          </select>
        </div>
        {failed ? <p role="status">Audio unavailable. <a href={url}>Open the MP3</a></p> : <p>AI narration · Adam Stone · ElevenLabs v4</p>}
      </div>
      <div hidden={step < 0} id={id + "guide"} className={styles.guide} onKeyDown={e => {
        if (e.key === "Escape") { setStep(-1); pip.current?.focus(); }
      }}>
        <div className={styles.row}>
          <span className="work-credit">{step > 0 ? "Pip’s guide · " + step + " of " + last : "Pip’s summary"}</span>
          <button type="button" aria-label="Close Pip’s guide" onClick={() => { setStep(-1); pip.current?.focus(); }}><X size={17} /></button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h2>{item?.[0] ?? guide.takeaway}</h2>
          <p>{item?.[1] ?? guide.summary}</p>
          {item?.[2] && (
            <a className={styles.evidence} href={item[2][1]}>
              {item[2][0]} <ArrowRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className={styles.row}>
          {step === 0 && <button type="button" onClick={() => {
            setStep(-1);
            window.dispatchEvent(new Event("pip:ask"));
          }}>Ask Pip</button>}
          {step > 0 && <button type="button" onClick={() => setStep(step - 1)}><ArrowLeft size={15} />{step === 1 ? "Summary" : "Back"}</button>}
          <button type="button" onClick={() => setStep(step === last ? 0 : step + 1)}>
            {step === last ? "Back to summary" : step > 0 ? "Next" : "Walk me through it"}<ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
