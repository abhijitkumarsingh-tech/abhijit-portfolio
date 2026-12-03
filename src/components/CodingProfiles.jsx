import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { codingProfiles } from '../data/portfolioData';
import {
  LeetCodeIcon,
  HackerRankIcon,
  GeeksforGeeksIcon,
} from './BrandIcons';
import Reveal from './Reveal';

const iconMap = {
  leetcode: LeetCodeIcon,
  hackerrank: HackerRankIcon,
  geeksforgeeks: GeeksforGeeksIcon,
};

export default function CodingProfiles() {
  return (
    <section
      id="coding-profiles"
      className="py-16 sm:py-20 border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400 font-semibold">
                Coding Practice
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-zinc-900 dark:text-zinc-50">
                Developer &amp; DSA Profiles
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Active problem-solving profiles across competitive coding platforms.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {codingProfiles.map((profile, idx) => {
            const Icon = iconMap[profile.id];
            return (
              <Reveal key={profile.id} delay={idx * 45}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group h-full rounded-xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 hover:border-emerald-500/50 p-5 flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors shrink-0">
                      {Icon && <Icon className="w-5 h-5" />}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {profile.name}
                        </h3>
                        <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 truncate">
                          {profile.handle}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                        {profile.focus}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
