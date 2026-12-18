"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { RevealBlock } from "@/components/motion/RevealBlock";
import {
  PORTFOLIO_DATA,
  type PlatformFilter,
  type ProjectCaseStudy,
} from "@/data/portfolio";

export function WorkSection() {
  const [activePlatform, setActivePlatform] = useState<PlatformFilter>("All");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (activePlatform === "All") {
      return PORTFOLIO_DATA.projects;
    }
    return PORTFOLIO_DATA.projects.filter(
      (project) => project.platform === activePlatform
    );
  }, [activePlatform]);

  const openModal = (project: ProjectCaseStudy, triggerEl: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    lastTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        lastTriggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="work" className="py-16 sm:py-24 border-b hairline-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Platform Filter Bar */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-signal)] mb-2">
              01 // Selected Shipped Systems
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold display-tracking text-ink">
              Mobile Case Studies
            </h2>
            <p className="text-sm sm:text-base text-inkMuted mt-2 max-w-xl">
              Production mobile applications engineered for cold-start speed,
              resilient offline sync, and fluid 60–120fps touch gestures.
            </p>
          </div>

          {/* Platform Filter Tabs */}
          <div
            id="project-filters"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--bg-surface)] border hairline-border self-start lg:self-auto"
            role="tablist"
            aria-label="Filter projects by mobile platform"
          >
            {PORTFOLIO_DATA.platforms.map((platform) => {
              const isActive = platform === activePlatform;
              return (
                <button
                  key={platform}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActivePlatform(platform)}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-sm"
                      : "text-inkMuted hover:text-ink hover:bg-[var(--bg-surface-elevated)]"
                  }`}
                >
                  {platform}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Project Cards Grid (staggered at 80ms intervals) */}
        <div
          id="projects-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={`${activePlatform}-${project.id}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={(e) => openModal(project, e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openModal(project, e.currentTarget);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open engineering case study for ${project.title}`}
              className="reveal-safe project-card group rounded-2xl bg-[var(--bg-surface)] border hairline-border hover:border-[var(--border-strong)] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 cursor-pointer"
            >
              <div>
                {/* Card Top Metadata */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--bg-canvas)] border hairline-border text-ink">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: project.accentHex }}
                    />
                    {project.platform}
                  </span>
                  <span className="font-mono text-xs text-inkMuted">
                    {project.year}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-xl sm:text-2xl font-semibold display-tracking text-ink group-hover:text-[var(--accent-signal)] transition-colors">
                    {project.title}
                  </h3>
                  <span className="p-1.5 rounded-lg bg-[var(--bg-canvas)] border hairline-border text-inkMuted group-hover:text-ink group-hover:border-[var(--accent-signal)] transition-colors shrink-0">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17L17 7M7 7h10v10"
                      />
                    </svg>
                  </span>
                </div>

                <p className="text-sm text-inkMuted leading-relaxed mb-6">
                  {project.tagline}
                </p>

                {/* 3-Column Metric Telemetry */}
                <div className="grid grid-cols-3 gap-2.5 p-3.5 rounded-xl bg-[var(--bg-canvas)] border hairline-border mb-6">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-sm sm:text-base font-semibold text-ink">
                        {metric.value}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-inkMuted mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t hairline-border">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-surface-elevated)] text-inkMuted"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="font-mono text-[11px] px-2 py-1 text-inkMuted">
                    +{project.stack.length - 4}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Accessible Project Case Study Detail Modal */}
      {selectedProject && (
        <div
          id="project-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-surface)] border hairline-border-strong shadow-2xl p-6 sm:p-8 relative">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="inline-block font-mono text-xs uppercase tracking-wider px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent-signal)] mb-2">
                  {`${selectedProject.platform} // ${selectedProject.year}`}
                </span>
                <h3
                  id="modal-project-title"
                  className="text-2xl sm:text-3xl font-semibold display-tracking text-ink"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                id="modal-close-btn"
                type="button"
                onClick={closeModal}
                className="p-2 rounded-lg bg-[var(--bg-canvas)] border hairline-border text-inkMuted hover:text-ink transition-colors cursor-pointer"
                aria-label="Close case study modal"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <p className="text-sm sm:text-base text-inkMuted leading-relaxed mb-6">
              {selectedProject.summary}
            </p>

            {/* Key Engineering Telemetry */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {selectedProject.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border hairline-border"
                >
                  <div className="font-mono text-base sm:text-lg font-semibold text-ink">
                    {metric.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-inkMuted mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture Highlights */}
            <div className="mb-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-inkMuted mb-3">
                Engineering Highlights
              </h4>
              <ul className="space-y-2.5 text-sm text-ink">
                {selectedProject.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-signal)] shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mb-8">
              <h4 className="font-mono text-xs uppercase tracking-wider text-inkMuted mb-3">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[var(--bg-canvas)] border hairline-border text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t hairline-border">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-canvas)] border hairline-border-strong text-sm font-medium text-ink hover:border-[var(--accent-signal)] transition-colors"
              >
                <span>View Repository</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 17L17 7M7 7h10v10"
                  />
                </svg>
              </a>
              <button
                id="modal-done-btn"
                type="button"
                onClick={closeModal}
                className="px-5 py-2.5 rounded-xl bg-[var(--ink-primary)] text-[var(--bg-canvas)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                Close Briefing
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
