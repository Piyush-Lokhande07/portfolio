"use client";

import Section, { SectionHeading } from "@/components/Section";
import { education } from "@/data/education";
import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";

export default function Education() {
  return (
    <Section id="education" contentWidth="max-w-5xl">
      <SectionHeading index="01" title="Education" />

      <div className="space-y-4">
        {education.map((item, index) => (
          <motion.div
            key={item.institute}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, margin: "-60px" }}
            className="surface-card relative overflow-hidden rounded-xl p-6 sm:p-7"
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1 bg-[var(--accent)] opacity-75"
            />

            <div className="flex flex-col gap-5 pl-2 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-4">
                <div
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent)] sm:inline-flex"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {item.institute}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)] sm:text-base">
                    {item.degree}
                  </p>

                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] sm:text-sm">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <span className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
                  {item.duration}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
