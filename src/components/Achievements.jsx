import React from 'react';
import { Award, ShieldCheck, Clock } from 'lucide-react';
import { achievementsAndCerts } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 space-y-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
              Credentials &amp; Milestones
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Achievements &amp; Certifications
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Verified academic results alongside reserved slots for upcoming technical certifications and competitions.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsAndCerts.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 50}>
              <div
                className={`h-full rounded-xl p-6 flex flex-col justify-between shadow-sm ${
                  item.verified
                    ? 'bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800'
                    : 'bg-slate-50/70 dark:bg-[#0b101b] border border-dashed border-slate-300 dark:border-slate-700'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                      {item.type}
                    </span>

                    {item.verified ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Verified</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Placeholder</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        item.verified
                          ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                          : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.issuer} • {item.year}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
