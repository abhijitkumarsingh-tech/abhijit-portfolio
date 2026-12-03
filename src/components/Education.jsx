import React from 'react';
import { educationList } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400 font-semibold">
                Education
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50">
                Academic Timeline
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-zinc-200 dark:divide-zinc-800/80 border-t border-b border-zinc-200 dark:border-zinc-800/80">
              {educationList.map((edu, idx) => (
                <Reveal key={edu.id} delay={idx * 50}>
                  <div className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            edu.current
                              ? 'bg-emerald-500'
                              : 'bg-zinc-400 dark:bg-zinc-600'
                          }`}
                          aria-hidden="true"
                        />
                        <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-50">
                          {edu.degree}
                        </h3>
                      </div>

                      <p className="text-sm text-zinc-700 dark:text-zinc-300 font-medium pl-4">
                        {edu.institution}
                      </p>

                      {edu.details.length > 0 && (
                        <div className="pl-4 pt-1 flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          {edu.details.map((detail) => (
                            <span key={detail}>{detail}</span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pl-4 sm:pl-0 flex sm:flex-col sm:items-end gap-2 shrink-0">
                      <span className="text-xs font-mono text-zinc-600 dark:text-zinc-300">
                        {edu.period}
                      </span>
                      <span
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                          edu.current
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25'
                            : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
                        }`}
                      >
                        {edu.badge}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
