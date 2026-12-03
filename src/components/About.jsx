import React from 'react';
import { aboutContent } from '../data/portfolioData';
import Reveal from './Reveal';

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400 font-semibold">
                About
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50">
                Engineering Focus
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <p className="text-lg sm:text-xl font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
                  {aboutContent.statement}
                </p>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {aboutContent.detail}
                </p>
              </div>

              {/* Clean architectural metadata ledger */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-zinc-200 dark:border-zinc-800/80">
                {aboutContent.highlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <dt className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
