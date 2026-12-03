import React from 'react';
import { FileText, Download, Printer } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ResumeSection({ onOpenResume }) {
  return (
    <section
      id="resume"
      className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
                Curriculum Vitae
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                ATS-Friendly Resume
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Preview a structured, single-page recruiter resume highlighting verified education, technical stack, StaffSync HRMS, and Smart Complaint Management System—ready to export or print to PDF.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Preview ATS Resume</span>
              </button>

              {personalInfo.resumePdfUrl ? (
                <a
                  href={personalInfo.resumePdfUrl}
                  download="Abhijit_Kumar_Singh_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-indigo-500 transition-colors"
                >
                  <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Download PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save as PDF</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
