import { Code2, Globe, Database, Wrench, Cpu } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  web: Globe,
  databases: Database,
  tools: Wrench,
  core: Cpu,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mb-2">
              Technical Stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1628] dark:text-white text-balance">
              Technical Skills
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Structured across languages, web interfaces, relational databases, developer tooling, and AI/ML foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] || Code2;
            const isCoreWide = idx === SKILL_CATEGORIES.length - 1;
            return (
              <div
                key={group.id}
                className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-7 flex flex-col justify-between transition-colors duration-200 hover:border-teal-600/40 dark:hover:border-teal-400/40 ${
                  isCoreWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-700/10 dark:bg-teal-400/10 flex items-center justify-center text-teal-700 dark:text-teal-400 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#0A1628] dark:text-white">
                      {group.category}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {group.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#0A1628] text-xs sm:text-sm font-medium text-[#0A1628] dark:text-slate-100 whitespace-nowrap"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
