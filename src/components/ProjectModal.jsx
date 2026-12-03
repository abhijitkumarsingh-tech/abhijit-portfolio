import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Layers,
  Server,
  AlertCircle,
  Workflow,
  ShieldCheck,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b101b]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20">
              Engineering Case Study
            </span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {project.status}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[76vh] overflow-y-auto">
          <div>
            <h3
              id="case-study-title"
              className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            >
              {project.title}
            </h3>
            <p className="text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-1">
              {project.tagline}
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#0b101b] border border-slate-200 dark:border-slate-800 space-y-1.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Problem</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {caseStudy.problem}
              </p>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#0b101b] border border-slate-200 dark:border-slate-800 space-y-1.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Solution</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {caseStudy.solution}
              </p>
            </div>
          </div>

          {/* System Architecture */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5">
              <Workflow className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>System Architecture</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {caseStudy.architecture.map((tier, idx) => (
                <div
                  key={tier.layer}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#0b101b] border border-slate-200 dark:border-slate-800 space-y-1"
                >
                  <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                    0{idx + 1}. {tier.layer}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {tier.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Features */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>Important Features</span>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {caseStudy.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-[#0b101b] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Decisions */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5">
              <Server className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Key Technical Decisions</span>
            </h4>
            <ul className="space-y-1.5">
              {caseStudy.technicalDecisions.map((item) => (
                <li
                  key={item}
                  className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-3 border-l-2 border-indigo-500/60 leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
              Engineering Challenges
            </h4>
            <ul className="space-y-1.5">
              {caseStudy.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-3 border-l-2 border-amber-500/60 leading-relaxed"
                >
                  {challenge}
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b101b]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-indigo-500 transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Live Demo</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>View Source</span>
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
