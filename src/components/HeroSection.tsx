import { useState } from 'react';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Role Kicker - clean unboxed editorial typography */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-teal-700 dark:text-teal-400 mb-5">
                <span>{PROFILE.role}</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 font-normal">
                  <MapPin className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>

              <h1 className="font-display font-extrabold tracking-tight text-[#0A1628] dark:text-white text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.08] text-balance mb-6">
                {PROFILE.fullName}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.7] text-slate-600 dark:text-slate-300 max-w-[62ch] mb-9">
                {PROFILE.bio}
              </p>
            </div>

            {/* Primary & Secondary Action Pair */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-[#071120] font-semibold text-sm tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600 dark:focus-visible:ring-offset-[#071120] cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumePath}
                download="Sharvani_CS_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] hover:border-[#0A1628] dark:hover:border-teal-400/60 text-[#0A1628] dark:text-slate-100 font-semibold text-sm tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600 dark:focus-visible:ring-offset-[#071120]"
              >
                <Download className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] lg:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0A1628]">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[260px] flex flex-col justify-end p-8 bg-gradient-to-br from-[#0A1628] via-[#102542] to-[#0D4F4B]">
                  <p className="font-display text-lg font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-sm text-teal-300 mt-1">
                    {PROFILE.shortRole}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071120]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                <span className="font-medium tracking-tight">{PROFILE.university}</span>
                <span className="font-mono tabular-nums text-teal-300">B.E. AI &amp; ML</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Metrics Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#0A1628] dark:text-white tracking-tight">
              9.5
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Undergraduate CGPA at REVA University
            </p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#0A1628] dark:text-white tracking-tight">
              2025–2029
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              B.E. Artificial Intelligence &amp; ML
            </p>
          </div>
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#0A1628] dark:text-white tracking-tight">
              04
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Featured AI, IoT &amp; Web Projects
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#0A1628] dark:text-white tracking-tight">
              Bengaluru
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Karnataka, India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
