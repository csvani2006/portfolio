import { useState, useEffect } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

type FilterCategory = 'All' | 'AI & ML' | 'IoT & Systems' | 'Web & Full-Stack';

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'AI & ML',
  'IoT & Systems',
  'Web & Full-Stack',
];

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    selectedFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedFilter);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mb-2">
              Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1628] dark:text-white text-balance">
              Projects Showcase
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = selectedFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFilter(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-[#132542] text-[#0A1628] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#0A1628] dark:hover:text-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/50 dark:hover:border-teal-400/50"
            >
              {/* 4:3 Media Frame */}
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A1628] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(project.id)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col justify-end p-6 bg-gradient-to-br from-[#0A1628] via-[#132542] to-[#0D5C57]">
                    <span className="font-mono text-xs text-teal-300">{project.index}</span>
                    <p className="font-display text-lg font-bold text-white mt-1">
                      {project.title}
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071120]/60 via-transparent to-transparent opacity-80"
                />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-xs text-slate-100">
                  <span className="font-mono tabular-nums text-teal-300">
                    {project.index} / {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-white/90 group-hover:text-teal-300 transition-colors">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#0A1628] dark:text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  {/* Unboxed Tech Tags with typographic separators */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.tags.map((tag, tagIdx) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        <span>{tag}</span>
                        {tagIdx < project.tags.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-900 dark:hover:text-teal-300 transition-colors whitespace-nowrap"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-semibold text-[#0A1628] dark:text-slate-200 hover:text-teal-700 dark:hover:text-teal-400 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Lightbox / Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#071120]/75 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#0A1628]">
              {!failedImages[activeProject.id] ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0A1628] to-[#0D5C57]" />
              )}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#071120]/80 hover:bg-[#071120] text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-7 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-teal-700 dark:text-teal-400 mb-2">
                <span>{activeProject.index}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.category}</span>
              </div>
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-[#0A1628] dark:text-white mb-1"
              >
                {activeProject.title}
              </h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-5">
                {activeProject.subtitle}
              </p>

              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200 mb-4">
                {activeProject.description}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 pt-4 border-t border-slate-100 dark:border-slate-800 mb-6">
                {activeProject.architectureFocus}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeProject.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      <span>{tag}</span>
                      {idx < activeProject.tags.length - 1 && (
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-[#071120] text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>View on GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0A1628] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
