"use client";

import Section, { SectionHeading } from "@/components/Section";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink, FiFolder } from "react-icons/fi";

function getRepoSlug(githubUrl: string): string {
  try {
    const parsed = new URL(githubUrl);
    return parsed.pathname.replace(/^\/+/, "");
  } catch {
    return githubUrl;
  }
}

/**
 * Renders the project preview image inside a consistent inset aspect-ratio frame,
 * falling back to an intentional CSS architectural card when the image is
 * unavailable or still loading.
 */
function ProjectPreview({ project }: { project: Project }) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    project.image ? "loading" : "error"
  );

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !project.image) return;
    if (img.complete) {
      setStatus(img.naturalWidth > 0 ? "loaded" : "error");
    }
  }, [project.image]);

  const repoSlug = getRepoSlug(project.github);

  return (
    <div className="px-3.5 pt-3.5">
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] transition-colors duration-200 group-hover:border-[var(--accent-border)]">
        {/* Subtle skeleton & fallback card rendered cleanly at fixed 2:1 dimensions */}
        <div
          aria-hidden={status === "loaded"}
          className={`absolute inset-0 flex flex-col justify-between bg-[var(--bg-subtle)] p-4 transition-opacity duration-200 ${
            status === "loaded" ? "opacity-0" : "opacity-100"
          }`}
        >
          {status === "loading" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-pulse bg-[var(--accent-subtle)]/40"
            />
          )}

          <div className="relative flex items-center justify-between gap-2">
            <div className="inline-flex max-w-full items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] shadow-xs">
              <FiFolder className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
              <span className="truncate">{repoSlug}</span>
            </div>

            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            </div>
          </div>

          <div className="relative rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 px-3 py-2.5 backdrop-blur-xs">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
              <span className="text-[var(--text-muted)]">stack</span>
              <span className="text-[var(--accent)]">open-source</span>
            </div>
            <p className="mt-1 truncate font-mono text-xs font-medium text-[var(--text-primary)]">
              {project.tech.slice(0, 4).join(" / ")}
            </p>
          </div>
        </div>

        {project.image && status !== "error" && (
          <Image
            ref={imgRef}
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 767px) calc(100vw - 4.75rem), 460px"
            loading="lazy"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
            className={`object-cover object-top transition-[transform,opacity] duration-300 group-hover:scale-[1.02] dark:brightness-[0.92] ${
              status === "loaded" ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" contentWidth="max-w-5xl">
      <SectionHeading index="04" title="Projects" />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, margin: "-60px" }}
            className="surface-card project-card group flex h-full flex-col overflow-hidden rounded-xl hover:-translate-y-1"
          >
            <ProjectPreview project={project} />

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-xl">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>

              <div className="mt-auto pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-border)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <FaGithub size={14} />
                    <span>GitHub</span>
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-button)] px-3.5 py-2 text-xs font-medium text-[var(--accent-button-fg)] shadow-xs transition-colors duration-150 hover:bg-[var(--accent-button-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <FiExternalLink size={14} />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
