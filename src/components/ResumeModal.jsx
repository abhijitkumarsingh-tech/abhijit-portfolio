import React, { useEffect } from 'react';
import { X, Printer, Download, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
        aria-labelledby="resume-modal-heading"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b101b]">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span id="resume-modal-heading" className="text-sm font-bold text-slate-900 dark:text-white">
              Abhijit Kumar Singh — ATS Resume Preview
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close resume preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable ATS-Friendly Sheet */}
        <div
          id="printable-resume"
          className="p-6 sm:p-10 max-h-[75vh] overflow-y-auto bg-white text-slate-900 space-y-5 text-xs sm:text-sm"
        >
          {/* Header */}
          <div className="border-b border-slate-300 pb-3">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {personalInfo.name}
            </h1>
            <p className="text-sm font-medium text-indigo-700 mt-0.5">
              {personalInfo.title}
            </p>
            <p className="text-xs text-slate-600 mt-1.5 font-mono">
              {personalInfo.location} | {personalInfo.email || `[Email Placeholder: ${personalInfo.emailPlaceholder}]`} | GitHub: github.com/abhijitkumarsingh-tech | LinkedIn: linkedin.com/in/abhijit-kumar-singh-551196369/
            </p>
          </div>

          {/* Career Objective */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1 mb-1.5">
              Career Summary
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed">
              {personalInfo.careerGoal} Currently pursuing B.Tech in Computer Science &amp; Engineering at GNIOT after completing a First Class CSE Diploma (7.84 CGPA). Experienced in building full-stack web applications with React, Node.js, Express, MongoDB, and Python/Flask.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap justify-between gap-1">
                <div>
                  <span className="font-bold text-slate-900">B.Tech in Computer Science and Engineering</span>
                  <span className="block text-slate-600">Greater Noida Institute of Technology (GNIOT)</span>
                </div>
                <span className="font-mono text-slate-700">Currently Pursuing</span>
              </div>

              <div className="flex flex-wrap justify-between gap-1">
                <div>
                  <span className="font-bold text-slate-900">Diploma in Computer Science &amp; Engineering</span>
                  <span className="block text-slate-600">Government Polytechnic West Champaran • SBTE Bihar</span>
                </div>
                <span className="font-mono text-slate-700">2026 | CGPA: 7.84 (First Class)</span>
              </div>

              <div className="flex flex-wrap justify-between gap-1">
                <div>
                  <span className="font-bold text-slate-900">Secondary School (Class 10)</span>
                  <span className="block text-slate-600">Bihar School Examination Board (BSEB)</span>
                </div>
                <span className="font-mono text-slate-700">76.4%</span>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1 mb-1.5">
              Technical Skills
            </h2>
            <ul className="text-xs text-slate-700 space-y-1">
              <li><strong className="text-slate-900">Languages:</strong> C, C++, Python, Java (DSA learning &amp; practice)</li>
              <li><strong className="text-slate-900">Frontend:</strong> HTML, CSS, JavaScript, React.js, Tailwind CSS, Responsive Web Design</li>
              <li><strong className="text-slate-900">Backend:</strong> Node.js, Express.js, Python, Flask</li>
              <li><strong className="text-slate-900">Database:</strong> MongoDB, MongoDB Atlas, Database Design</li>
              <li><strong className="text-slate-900">CS Fundamentals:</strong> Data Structures &amp; Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Computer Organization</li>
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1 mb-2">
              Engineering Projects
            </h2>
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex flex-wrap justify-between gap-1">
                  <span className="font-bold text-slate-900">StaffSync HRMS — React.js, Node.js, Express.js, MongoDB Atlas</span>
                  <span className="font-mono text-slate-600">Vercel + Render</span>
                </div>
                <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-700">
                  <li>Built centralized HRMS workflows with role-based access control for HR, Managers, and Employees.</li>
                  <li>Implemented authentication, employee management, attendance tracking, leave applications/approvals, leave balances, announcements, and training programs.</li>
                  <li>Deployed React client on Vercel, Node/Express REST API on Render, and cloud storage on MongoDB Atlas.</li>
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap justify-between gap-1">
                  <span className="font-bold text-slate-900">Smart Complaint Management System — Python, Flask, HTML, CSS, Tailwind CSS</span>
                  <span className="font-mono text-slate-600">Full-Stack Web App</span>
                </div>
                <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-700">
                  <li>Developed user authentication and admin dashboard workflows for categorized complaint submission and status tracking.</li>
                  <li>Built complaint management routes allowing administrators to inspect, categorize, and update resolution statuses.</li>
                </ul>
              </div>
            </div>
          </div>

          {!personalInfo.resumePdfUrl && (
            <div className="p-3 rounded-lg bg-slate-100 border border-slate-200 text-[11px] text-slate-600 font-mono">
              Note: Drop your compiled PDF at <code className="font-bold">public/Abhijit_Kumar_Singh_Resume.pdf</code> and update <code className="font-bold">resumePdfUrl</code> in <code className="font-bold">src/data/portfolioData.js</code> to enable direct file download—or use &ldquo;Print / Save as PDF&rdquo; below right now.
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b101b]">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            ATS-Compatible Single-Page Format
          </span>
          <div className="flex items-center gap-2.5">
            {personalInfo.resumePdfUrl && (
              <a
                href={personalInfo.resumePdfUrl}
                download="Abhijit_Kumar_Singh_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-indigo-500 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
