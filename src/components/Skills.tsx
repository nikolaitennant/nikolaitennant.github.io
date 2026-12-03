"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/data/portfolio";

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const allSkills = Object.entries(skills);

  return (
    <section data-pip-view="skills" id="skills" className="relative scroll-mt-20 px-6 py-16 sm:py-24 overflow-hidden" ref={ref}>
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center font-heading text-4xl font-bold tracking-tight sm:text-5xl text-foreground"
        >
          Technical toolkit
        </motion.h2>

        <dl className="border-t border-border">
          {allSkills.map(([category, items], index) => (
            <motion.div
              key={category}
              className="grid gap-1.5 border-b border-border py-4 sm:grid-cols-[11rem_1fr] sm:gap-5"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: 0.1 + index * 0.06 }}
            >
              <dt className="text-sm font-semibold text-foreground">{category}</dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">{items.join(" · ")}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
