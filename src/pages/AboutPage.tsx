import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, User } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0D17] text-slate-900 dark:text-[#F8FAFC] px-4 py-10">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <h1 className="mt-6 font-display text-3xl font-bold">About HSC Study OS</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
          HSC Study OS is an offline-first academic productivity workspace crafted specifically for Higher Secondary Certificate (HSC) students across all education boards in Bangladesh — Science, Humanities, and Business Studies.
        </p>

        <div className="mt-8 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#141827] p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Shared Web, PWA & Android Architecture
            </h2>
            <p className="mt-2">
              The web application, installable Progressive Web App (PWA), and Android APK share the exact same TypeScript codebase, IndexedDB local storage engine, syllabus structure, and analytics formulas. Your study data belongs exclusively to you.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#141827] p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Syllabus Transparency
            </h2>
            <p className="mt-2">
              Pre-populated chapter lists are clearly labeled as editable sample HSC syllabus data so students can adjust chapters, topics, and short-syllabus priorities at any time without waiting for an app update.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#141827] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-violet-500/15 flex items-center justify-center text-violet-600 dark:text-violet-400 shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Creator Profile</div>
                <div className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  Risat Adnan
                </div>
              </div>
            </div>
            <a
              href="https://www.facebook.com/risatadnan24/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] hover:border-violet-500/40 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>Facebook Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-violet-500" />
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};
