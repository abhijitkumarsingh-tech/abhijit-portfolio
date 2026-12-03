import React from 'react';
import { skillGroups } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400 font-semibold">
                Technical Stack
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50">
                Skills &amp; Familiarity
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
              Grouped by practical depth across languages, full-stack frameworks, databases, and core CS concepts.
            </p>
          </div>
        </Reveal>

        {/* Clean 3-row editorial typographic matrix — zero repetition */}
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.tier} delay={idx * 50}>
              <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left Tier Label */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        group.tier === 'Strong'
                          ? 'bg-emerald-500'
                          : group.tier === 'Intermediate'
                          ? 'bg-emerald-500/50 ring-2 ring-emerald-500/20'
                          : 'border border-zinc-400 dark:border-zinc-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                      {group.index}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                      {group.tier}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed pl-4">
                    {group.caption}
                  </p>
                </div>

                {/* Right Typographic Skill Cluster */}
                <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-baseline gap-2.5 px-3.5 py-2 rounded-lg bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 hover:border-emerald-500/40 transition-colors"
                    >
                      <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {skill.name}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-500">
                        {skill.domain}
                      </span>
                    </div>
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
