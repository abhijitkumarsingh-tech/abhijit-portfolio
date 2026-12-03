import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import Reveal from './Reveal';

/**
 * Tasteful, abstract architectural visual for StaffSync HRMS
 * (replaces generic empty boxes without faking screenshots or metrics).
 */
function StaffSyncVisual() {
  return (
    <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-zinc-100 dark:bg-[#0c0c10] bg-dot-matrix p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl"
      />

      {/* Top Abstract Architectural Bar */}
      <div className="relative flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>RBAC · MERN Architecture</span>
        </span>
        <span>Vercel · Render · Atlas</span>
      </div>

      {/* Central Abstract Node Triad */}
      <div className="relative my-6 grid grid-cols-3 gap-3 items-center">
        {['HR Admin', 'Manager', 'Employee'].map((role, idx) => (
          <div
            key={role}
            className="rounded-lg bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 p-3 text-center shadow-sm"
          >
            <span className="block text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mb-1">
              0{idx + 1}
            </span>
            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {role}
            </span>
          </div>
        ))}
      </div>

      {/* Abstract SVG Connector + Sync Core */}
      <div className="relative space-y-2.5">
        <div className="flex items-center gap-2">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
          <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
            Access &amp; Workflow Layer
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          {['Directory', 'Attendance', 'Leave Flow', 'Training'].map((mod) => (
            <div
              key={mod}
              className="px-2.5 py-2 rounded-md bg-white/70 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 text-[11px] font-mono text-zinc-600 dark:text-zinc-300 text-center"
            >
              {mod}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Tasteful, abstract state-machine visual for Smart Complaint Management System.
 */
function ComplaintSystemVisual() {
  return (
    <div className="relative w-full h-full min-h-[280px] sm:min-h-[340px] bg-zinc-100 dark:bg-[#0c0c10] bg-editorial-grid p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
        <span>Flask · MySQL State Pipeline</span>
        <span>User &amp; Admin Portals</span>
      </div>

      {/* Category Routing Tracks */}
      <div className="relative my-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          {['Water', 'Electricity', 'Road', 'Garbage'].map((cat) => (
            <span
              key={cat}
              className="px-2.5 py-1 rounded-md bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Abstract Resolution Lifecycle Rail */}
        <div className="rounded-lg bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 shadow-sm">
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
            <span>Complaint Resolution Lifecycle</span>
            <span className="text-emerald-600 dark:text-emerald-400">MySQL Persisted</span>
          </div>

          <div className="grid grid-cols-3 gap-2 items-center">
            <div className="p-2 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-center">
              <span className="block text-[10px] font-mono text-zinc-400">Step 1</span>
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">Submitted</span>
            </div>
            <div className="p-2 rounded border border-emerald-500/30 bg-emerald-500/10 text-center">
              <span className="block text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                Step 2
              </span>
              <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">Admin Review</span>
            </div>
            <div className="p-2 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-center">
              <span className="block text-[10px] font-mono text-zinc-400">Step 3</span>
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">Tracked History</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
        <span>Role-Scoped Dashboard</span>
        <span>Python · Flask · Tailwind CSS</span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400 font-semibold">
                Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-900 dark:text-zinc-50">
                Featured Projects
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
              End-to-end applications built around structured data models, authentication, and real workflow logic.
            </p>
          </div>
        </Reveal>

        <div className="space-y-16">
          {projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <Reveal key={project.id} delay={idx * 60}>
                <article className="group rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 overflow-hidden shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Visual Showcase Stage */}
                    <div
                      className={`lg:col-span-6 border-b lg:border-b-0 border-zinc-200 dark:border-zinc-800/80 ${
                        isReversed
                          ? 'lg:order-2 lg:border-l'
                          : 'lg:order-1 lg:border-r'
                      }`}
                    >
                      {project.screenshotSrc ? (
                        <div className="w-full h-full min-h-[300px] bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
                          <img
                            src={project.screenshotSrc}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      ) : project.id === 'staffsync-hrms' ? (
                        <StaffSyncVisual />
                      ) : (
                        <ComplaintSystemVisual />
                      )}
                    </div>

                    {/* Editorial Breakdown */}
                    <div
                      className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                            {project.index} / {project.type}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                              project.isLive
                                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25'
                                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
                            }`}
                          >
                            {project.isLive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            )}
                            <span>{project.status}</span>
                          </span>
                        </div>

                        <div>
                          <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-zinc-900 dark:text-zinc-50">
                            {project.title}
                          </h3>
                          <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-300 mt-2.5 leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        {/* Curated Highlights */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          {project.highlights.map((hl) => (
                            <div key={hl.title} className="space-y-1">
                              <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                                <span>{hl.title}</span>
                              </h4>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                                {hl.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Stack & Actions */}
                      <div className="pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-800"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Live Demo</span>
                            </a>
                          )}

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                          >
                            <GitHubIcon className="w-4 h-4" />
                            <span>GitHub</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
