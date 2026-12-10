"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  contentWidth?: string;
}

export default function Section({
  children,
  id,
  className = "",
  contentWidth = "max-w-5xl",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-6 py-14 sm:scroll-mt-24 sm:py-16 md:py-20 ${className}`}
    >
      <div className={`mx-auto w-full ${contentWidth}`}>{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

/**
 * Consistent section header with a subtle monospace index badge, refined heading, and hairline rule.
 */
export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: "-60px" }}
      className="mb-8 sm:mb-10"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2 py-0.5 font-mono text-xs font-semibold tracking-wider text-[var(--accent)]">
          {index}
        </span>
        <span
          className="h-px flex-1 bg-[var(--border-subtle)]"
          aria-hidden="true"
        />
      </div>

      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
