import React from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { engineeringExperience } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 space-y-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
              Practical Engineering Ownership
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Engineering Projects &amp; Practical Experience
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Currently seeking my first Software Engineering internship. Below is my hands-on engineering work through full-stack builds, deployment, and academic training.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {engineeringExperience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <div className="rounded-xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      {item.type}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 self-start sm:self-center">
                    {item.period}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.contributions.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
