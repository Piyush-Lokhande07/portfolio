"use client";

import Section, { SectionHeading } from "@/components/Section";
import { competitiveProfiles } from "@/data/competitiveProgramming";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

const platformColorOverrides: Record<string, string> = {
  CodeChef: "text-[#5B4638] dark:text-[#d4b08c]",
};

const platformBadgeSurface: Record<string, string> = {
  LeetCode: "border-[#FFA116]/25 bg-[#FFA116]/10",
  Codeforces: "border-[#1F8ACB]/25 bg-[#1F8ACB]/10",
  CodeChef: "border-[#5B4638]/25 bg-[#5B4638]/10 dark:border-[#d4b08c]/25 dark:bg-[#d4b08c]/10",
};

export default function CompetitiveProgramming() {
  return (
    <Section id="competitive-programming" contentWidth="max-w-5xl">
      <SectionHeading index="02" title="Competitive Programming" />

      <div className="grid gap-5 md:grid-cols-3">
        {competitiveProfiles.map((profile, index) => {
          const Icon = profile.icon;
          const colorOverride = platformColorOverrides[profile.platform];
          const badgeSurface =
            platformBadgeSurface[profile.platform] ??
            "border-[var(--border-subtle)] bg-[var(--bg-subtle)]";

          return (
            <motion.div
              key={profile.platform}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, margin: "-60px" }}
              className="surface-card group flex flex-col justify-between rounded-xl p-6 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${badgeSurface}`}
                  >
                    <Icon
                      size={20}
                      className={colorOverride}
                      style={colorOverride ? undefined : { color: profile.color }}
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                      {profile.platform}
                    </h3>
                    <p className="truncate font-mono text-xs text-[var(--text-muted)]">
                      @{profile.username}
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/75 p-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    Max Rating
                  </p>

                  <p className="mt-1.5 font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums sm:text-4xl">
                    {profile.rating}
                  </p>

                  <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                    {profile.description}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm text-xs font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <span>View Profile</span>
                  <FiExternalLink
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
