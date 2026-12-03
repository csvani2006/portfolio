import { GraduationCap, Award } from 'lucide-react';
import { EDUCATION, ACHIEVEMENTS } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mb-2">
              Academic Foundation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1628] dark:text-white text-balance">
              Education &amp; Achievements
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Building a rigorous engineering foundation in artificial intelligence, software fundamentals, and collaborative problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education Timeline Card (7 cols) */}
          <div className="lg:col-span-7">
            {EDUCATION.map((edu) => (
              <article
                key={edu.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-7 sm:p-9 transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-700/10 dark:bg-teal-400/10 flex items-center justify-center text-teal-700 dark:text-teal-400 shrink-0">
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A1628] dark:text-white text-balance">
                        {edu.degree}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-2 text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-medium text-[#0A1628] dark:text-slate-100">
                          {edu.institution}
                        </span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="font-mono tabular-nums text-xs sm:text-sm">
                          {edu.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="py-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Cumulative Grade Point Average
                    </p>
                    <p className="font-mono tabular-nums text-3xl font-bold text-teal-700 dark:text-teal-400 mt-1">
                      {edu.cgpa} <span className="text-base font-normal text-slate-500 dark:text-slate-400">/ 10.0</span>
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Campus Location
                    </p>
                    <p className="text-sm font-medium text-[#0A1628] dark:text-slate-200 mt-1">
                      {edu.location}
                    </p>
                  </div>
                </div>

                <ul className="pt-6 space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {edu.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-sm bg-teal-700 dark:bg-teal-400 shrink-0"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Achievements Column (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-7 sm:p-9">
            <div className="flex items-center gap-3 pb-6 border-b border-slate-100 dark:border-slate-800/80">
              <div className="w-10 h-10 rounded-xl bg-[#0A1628]/5 dark:bg-slate-800 flex items-center justify-center text-[#0A1628] dark:text-teal-400 shrink-0">
                <Award className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#0A1628] dark:text-white">
                  Achievements &amp; Milestones
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Academic standing and technical engagement
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.id} className="py-6 first:pt-6 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className="font-mono tabular-nums text-xs font-medium text-teal-700 dark:text-teal-400">
                      {item.index}. {item.metric}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-[#0A1628] dark:text-white mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
