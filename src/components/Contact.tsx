"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  const [copyState, setCopyState] = useState("");
  const links = [
    { name: "LinkedIn", detail: "Connect professionally", href: personalInfo.linkedin },
    { name: "GitHub", detail: "Explore my code", href: personalInfo.github },
    { name: "Google Scholar", detail: "Research publications", href: personalInfo.scholar },
    { name: "Download my CV", detail: "PDF", href: "/resume.pdf" },
  ];
  async function copyEmail() {
    try { await navigator.clipboard.writeText(personalInfo.email); setCopyState("Email copied"); }
    catch { setCopyState("Select the email address above to copy it."); }
  }
  return (
    <section data-pip-view="contact" className="contact-page mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="contact-heading">
      <div>
        <h1 id="contact-heading">Get in touch</h1>
        <p className="contact-intro">For an AI engineering opportunity, a research collaboration, or a question about something I’ve built, email is the best way to reach me.</p>
        <a className="contact-address" href={`mailto:${personalInfo.email}`}>{personalInfo.email} <ArrowUpRight size={19} aria-hidden="true" /></a>
        <button className="copy-email" type="button" onClick={() => void copyEmail()}>{copyState === "Email copied" ? <Check size={14} /> : <Copy size={14} />} Copy email</button>
        <span className="copy-status" role="status">{copyState}</span>
      </div>
      <div className="contact-directory">
        <div className="contact-signature">
          <Image src="/nikolai-tennant.jpg" alt="" width={64} height={64} /><p><strong>Nikolai Tennant</strong><span>AI engineer · London, UK</span></p>
        </div>
        {links.map(link => <a key={link.href} href={link.href} download={link.href === "/resume.pdf" || undefined}><strong>{link.name}</strong><span>{link.detail}</span><ArrowUpRight size={16} aria-hidden="true" /></a>)}
      </div>
    </section>
  );
}
