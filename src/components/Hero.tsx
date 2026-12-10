"use client";

import Section from "@/components/Section";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMapPin, HiOutlineDocumentArrowDown } from "react-icons/hi2";
import { MdEmail } from "react-icons/md";

const icons: Record<string, ReactNode> = {
  GitHub: <FaGithub size={18} />,
  LinkedIn: <FaLinkedin size={18} />,
  Email: <MdEmail size={18} />,
  Resume: <HiOutlineDocumentArrowDown size={18} />,
};

const HIGHLIGHTED_PHRASES = new Set(["NIT Raipur", "ICPC Regionalist"]);

function renderTagline(text: string) {
  return text.split(/(NIT Raipur|ICPC Regionalist)/g).map((part, index) =>
    HIGHLIGHTED_PHRASES.has(part) ? (
      <span key={index} className="font-semibold text-[var(--accent)]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function Hero() {
  return (
    <Section
      id="home"
      contentWidth="max-w-5xl"
      className="pt-12 pb-16 sm:pt-18 sm:pb-20 md:pt-22 md:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-3 py-1 font-mono text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          Hello, I&apos;m
        </p>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl">
          {profile.name}
        </h1>

        <h2 className="mt-4 text-base font-medium text-[var(--text-secondary)] sm:text-lg">
          {profile.role}
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg sm:leading-8">
          {renderTagline(profile.tagline)}
        </p>

        <div className="mt-6 inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] sm:text-base">
          <HiMapPin size={16} className="shrink-0 text-[var(--accent)]" />
          <span>Maharashtra, India</span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {profile.socials.map((social) => {
            const isResume = social.name === "Resume";
            return (
              <a
                key={social.name}
                href={social.href}
                target={social.name !== "Email" ? "_blank" : undefined}
                rel={social.name !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={social.name}
                title={social.name}
                className={
                  isResume
                    ? "inline-flex h-10 items-center gap-2 rounded-lg border border-indigo-400/25 bg-[var(--accent-button)] px-4.5 text-sm font-medium text-[var(--accent-button-fg)] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_4px_12px_-2px_rgba(79,70,229,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-button-hover)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_18px_-3px_rgba(79,70,229,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    : "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                }
              >
                {icons[social.name]}
                {isResume && <span>Resume</span>}
              </a>
            );
          })}
        </div>
      </motion.div>
    </Section>
  );
}
