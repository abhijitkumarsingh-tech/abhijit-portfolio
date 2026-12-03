import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function Hero() {
  const [imgSrc, setImgSrc] = useState(personalInfo.profileImage);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImageError = () => {
    if (imgSrc === personalInfo.profileImage && personalInfo.profileImage !== '/images/profile.webp') {
      setImgSrc('/images/profile.webp');
    } else {
      setImgFailed(true);
    }
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      {/* Restrained Linear-style atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_78%_28%,rgba(16,185,129,0.09),transparent)] dark:bg-[radial-gradient(ellipse_55%_50%_at_78%_28%,rgba(16,185,129,0.10),transparent)]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Typography & Actions */}
          <div className="lg:col-span-7 space-y-7">
            {/* Subtle Internship Availability */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/80 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>
                {personalInfo.availability} · {personalInfo.preferredLocations}
              </span>
            </div>

            {/* Name & Role */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-emerald-500 rounded-full" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400 font-semibold">
                  {personalInfo.role}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] text-zinc-900 dark:text-zinc-50 leading-[1.06]">
                {personalInfo.name}
              </h1>

              <p className="text-base sm:text-lg font-medium text-zinc-600 dark:text-zinc-300">
                {personalInfo.headline}
              </p>
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
              {personalInfo.intro}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-zinc-950 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Secondary Links & Location Strip */}
            <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{personalInfo.location}</span>
              </span>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Composition */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <div className="relative w-full max-w-[320px] sm:max-w-[340px]">
              {/* Offset architectural frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/70 bg-editorial-grid -z-10"
              />
              {/* Subtle emerald corner accent */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 w-14 h-14 border-t-2 border-r-2 border-emerald-500/70 rounded-tr-2xl pointer-events-none"
              />

              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-xl shadow-zinc-950/10 dark:shadow-black/40">
                {!imgFailed ? (
                  <img
                    src={imgSrc}
                    alt="Abhijit Kumar Singh"
                    loading="eager"
                    decoding="async"
                    onError={handleImageError}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-zinc-100 dark:bg-zinc-900">
                    <span className="text-3xl font-mono font-bold text-zinc-400 dark:text-zinc-600">
                      AS
                    </span>
                  </div>
                )}

                {/* Subtle bottom vignette for caption legibility */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950/80 via-zinc-950/30 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between text-[11px] font-mono text-zinc-200">
                  <span>B.Tech CSE · GNIOT</span>
                  <span className="text-emerald-400">Class of 2029</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
