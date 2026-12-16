"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  const [copyState, setCopyState] = useState("");
  const professionalLinks = [
    { name: "LinkedIn", detail: "Connect professionally", href: personalInfo.linkedin },
    { name: "GitHub", detail: "Explore my code", href: personalInfo.github },
    { name: "Download my CV", detail: "AI Engineer · PDF", href: "/resume.pdf" },
  ];
  const researchProfiles = [
    { name: "ORCID", detail: "Researcher record", href: personalInfo.orcid },
    { name: "Google Scholar", detail: "Research publications", href: personalInfo.scholar },
    { name: "ResearchGate", detail: "Research profile", href: personalInfo.researchGate },
    { name: "OpenAlex", detail: "Indexed works", href: personalInfo.openAlex },
    { name: "Semantic Scholar", detail: "Papers and citations", href: personalInfo.semanticScholar },
  ];
  async function copyEmail() {
    try { await navigator.clipboard.writeText(personalInfo.email); setCopyState("Email copied"); }
    catch { setCopyState("Select the email address above to copy it."); }
  }
  return (
    <section data-pip-view="contact" className="contact-page mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="contact-heading">
      <div>
        <h1 id="contact-heading">Get in touch</h1>
        <p className="contact-intro">Email me about an AI engineering role, a research idea or something you saw here.</p>
        <a className="contact-address" href={`mailto:${personalInfo.email}`}>{personalInfo.email} <ArrowUpRight size={19} aria-hidden="true" /></a>
        <button className="copy-email" type="button" onClick={() => void copyEmail()}>{copyState === "Email copied" ? <Check size={14} /> : <Copy size={14} />} Copy email</button>
        <span className="copy-status" role="status">{copyState}</span>
      </div>
      <div className="contact-directory">
        <p className="contact-signature"><strong>Nikolai Tennant</strong><span>AI engineer · London, UK</span></p>
        {professionalLinks.map(link => <a key={link.href} href={link.href} download={link.href === "/resume.pdf" ? "Nikolai-Tennant-AI-Engineer.pdf" : undefined}><strong>{link.name}</strong><span>{link.detail}</span><ArrowUpRight size={16} aria-hidden="true" /></a>)}
        <h2 id="research-profiles" tabIndex={-1}>Research profiles</h2>
        {researchProfiles.map(link => <a key={link.href} href={link.href} rel="me"><strong>{link.name}</strong><span>{link.detail}</span><ArrowUpRight size={16} aria-hidden="true" /></a>)}
      </div>
    </section>
  );
}
