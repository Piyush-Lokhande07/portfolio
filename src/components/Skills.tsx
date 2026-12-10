"use client";

import Section, { SectionHeading } from "@/components/Section";
import { skills } from "@/data/skills";
import { motion } from "framer-motion";
import { Code2, Database, Globe, Layout, Server, Wrench } from "lucide-react";
import { ReactNode } from "react";
import {
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiGit,
  SiGo,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
} from "react-icons/si";

const categoryIcons: Record<string, ReactNode> = {
  Languages: <Code2 className="h-4 w-4" />,
  Frontend: <Layout className="h-4 w-4" />,
  Backend: <Server className="h-4 w-4" />,
  Database: <Database className="h-4 w-4" />,
  Tools: <Wrench className="h-4 w-4" />,
};

interface TechMeta {
  icon: ReactNode;
  colorClass: string;
}

const techMeta: Record<string, TechMeta> = {
  "C++": {
    icon: <SiCplusplus />,
    colorClass: "text-[#00599C] dark:text-[#60A5FA]",
  },
  Go: {
    icon: <SiGo />,
    colorClass: "text-[#008DB3] dark:text-[#22D3EE]",
  },
  JavaScript: {
    icon: <SiJavascript />,
    colorClass: "text-[#CA8A04] dark:text-[#FACC15]",
  },
  Python: {
    icon: <SiPython />,
    colorClass: "text-[#3776AB] dark:text-[#60A5FA]",
  },
  React: {
    icon: <SiReact />,
    colorClass: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  "Next.js": {
    icon: <SiNextdotjs />,
    colorClass: "text-[#0F172A] dark:text-[#F8FAFC]",
  },
  "Tailwind CSS": {
    icon: <SiTailwindcss />,
    colorClass: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  "Node.js": {
    icon: <SiNodedotjs />,
    colorClass: "text-[#16A34A] dark:text-[#4ADE80]",
  },
  "Express.js": {
    icon: <SiExpress />,
    colorClass: "text-[#1E293B] dark:text-[#E2E8F0]",
  },
  "REST APIs": {
    icon: <Globe className="h-4 w-4" />,
    colorClass: "text-[#4F46E5] dark:text-[#818CF8]",
  },
  PostgreSQL: {
    icon: <SiPostgresql />,
    colorClass: "text-[#336791] dark:text-[#60A5FA]",
  },
  MongoDB: {
    icon: <SiMongodb />,
    colorClass: "text-[#15803D] dark:text-[#4ADE80]",
  },
  Redis: {
    icon: <SiRedis />,
    colorClass: "text-[#DC382D] dark:text-[#F87171]",
  },
  Git: {
    icon: <SiGit />,
    colorClass: "text-[#E04E2A] dark:text-[#FB923C]",
  },
  Docker: {
    icon: <SiDocker />,
    colorClass: "text-[#1D63ED] dark:text-[#38BDF8]",
  },
  Linux: {
    icon: <SiLinux />,
    colorClass: "text-[#1E293B] dark:text-[#E2E8F0]",
  },
};

export default function Skills() {
  return (
    <Section id="skills" contentWidth="max-w-5xl">
      <SectionHeading index="03" title="Skills" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {skills.map((category, index) => {
          const spanClass =
            index < 3
              ? "lg:col-span-2"
              : index === 4
                ? "md:col-span-2 lg:col-span-3"
                : "lg:col-span-3";

          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, margin: "-60px" }}
              className={`surface-card flex flex-col rounded-xl p-5 sm:p-6 hover:-translate-y-0.5 ${spanClass}`}
            >
              <div className="mb-4 flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-3.5">
                <span
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent)]"
                  aria-hidden="true"
                >
                  {categoryIcons[category.title] ?? <Code2 className="h-4 w-4" />}
                </span>
                <h3 className="text-[15px] font-semibold tracking-tight text-[var(--text-primary)]">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const meta = techMeta[skill];
                  return (
                    <div
                      key={skill}
                      className="inline-flex min-h-[34px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                    >
                      <span
                        className={`inline-flex shrink-0 items-center justify-center text-[16px] ${
                          meta?.colorClass ?? "text-[var(--text-muted)]"
                        }`}
                        aria-hidden="true"
                      >
                        {meta?.icon ?? <Code2 className="h-4 w-4" />}
                      </span>
                      <span className="leading-none">{skill}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
