import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import { PROFILE, EDUCATION, SKILL_CATEGORIES } from '../data/portfolioData';

type ResumeTab = 'summary' | 'academics' | 'stack';

export function ResumeSection() {
  const [activeTab, setActiveTab] = useState<ResumeTab>('summary');
  const edu = EDUCATION[0];

  return (
    <section
      id="resume"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mb-2">
              Curriculum Vitae
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1628] dark:text-white text-balance">
              Resume
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Interactive overview of academic credentials, technical competencies, and project experience.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-7 sm:p-10">
          {/* Card Header with Interactive Tabs & Primary PDF CTA */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-100 dark:border-slate-800/80">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-700/10 dark:bg-teal-400/10 flex items-center justify-center text-teal-700 dark:text-teal-400 shrink-0">
                <FileText className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0A1628] dark:text-white">
                  {PROFILE.fullName}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {PROFILE.role} · {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="tablist"
                aria-label="Resume sections"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0A1628] border border-slate-200 dark:border-slate-800"
              >
                {(
                  [
                    { id: 'summary', label: 'Summary' },
                    { id: 'academics', label: 'Academics' },
                    { id: 'stack', label: 'Core Stack' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-white dark:bg-[#132542] text-[#0A1628] dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-[#0A1628] dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <a
                href={PROFILE.resumePath}
                download="Sharvani_CS_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-[#071120] font-semibold text-sm tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600 dark:focus-visible:ring-offset-[#0D1B30]"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Interactive Tab Body */}
          <div className="pt-8">
            {activeTab === 'summary' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7">
                  <h4 className="font-display text-sm font-semibold text-teal-700 dark:text-teal-400 mb-3">
                    Profile Statement
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
                    {PROFILE.bio}
                  </p>
                </div>
                <div className="lg:col-span-5 grid grid-cols-2 gap-6 pt-4 lg:pt-0 lg:pl-8 lg:border-l border-slate-100 dark:border-slate-800/80">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">University</p>
                    <p className="text-sm font-semibold text-[#0A1628] dark:text-white mt-1">
                      {PROFILE.university}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Academic Standing</p>
                    <p className="font-mono tabular-nums text-sm font-semibold text-teal-700 dark:text-teal-400 mt-1">
                      CGPA {PROFILE.cgpa}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Graduation</p>
                    <p className="font-mono tabular-nums text-sm font-semibold text-[#0A1628] dark:text-white mt-1">
                      {PROFILE.graduationYear}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Direct Email</p>
                    <p className="text-sm font-semibold text-[#0A1628] dark:text-white mt-1 break-all">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'academics' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <h4 className="font-display text-lg font-bold text-[#0A1628] dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-teal-700 dark:text-teal-400 font-medium mt-1">
                    {edu.institution} · {edu.duration}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                    {edu.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-sm bg-teal-700 dark:bg-teal-400 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:pl-8 md:border-l border-slate-100 dark:border-slate-800/80 flex flex-col justify-center">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Current Cumulative GPA
                  </p>
                  <p className="font-mono tabular-nums text-4xl font-bold text-teal-700 dark:text-teal-400 mt-1">
                    {edu.cgpa}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    Actively engaged in project ideation &amp; hackathon planning.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'stack' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {SKILL_CATEGORIES.map((group) => (
                  <div key={group.id}>
                    <h4 className="font-display text-sm font-semibold text-[#0A1628] dark:text-white mb-2">
                      {group.category}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {group.skills.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
