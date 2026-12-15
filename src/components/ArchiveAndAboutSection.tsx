import { useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  PROCESS_STEPS,
  type ArchiveCategory,
} from '../data/portfolioData';
import { filterArchiveProjects } from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

const ARCHIVE_TABS: { id: ArchiveCategory; label: string }[] = [
  { id: 'all', label: 'All (13)' },
  { id: 'websites', label: 'Websites (9)' },
  { id: 'labs', label: 'Virtual Labs (4)' },
];

export function ArchiveAndAboutSection() {
  const [category, setCategory] = useState<ArchiveCategory>('all');
  const [query, setQuery] = useState('');

  const filteredProjects = filterArchiveProjects(ARCHIVE_PROJECTS, category, query);

  return (
    <>
      {/* ==================== COMPLETE ARCHIVE (WARM PAPER) ==================== */}
      <section
        id="archive"
        aria-labelledby="archive-heading"
        className="bg-[#F2E8DA] text-[#150D08] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-[#150D08]/14">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#8A4E22] mb-3">05. Public Archive</p>
              <h2
                id="archive-heading"
                className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#150D08]"
              >
                All 13 public repositories.{' '}
                <em className="font-normal italic text-[#8A4E22]">Open to inspect.</em>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-base leading-[1.68] text-[#4E3D30]">
                Every live site and experiment published under my GitHub account — filter by
                websites or interactive physics virtual labs.
              </p>
            </div>
          </div>

          {/* Filter Bar + Search Input */}
          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div
              role="group"
              aria-label="Filter archive by category"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#E5D7C4] p-1.5"
            >
              {ARCHIVE_TABS.map((tab) => {
                const pressed = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setCategory(tab.id)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#150D08] ${
                      pressed
                        ? 'bg-[#150D08] text-[#F2E8DA]'
                        : 'text-[#4E3D30] hover:text-[#150D08]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative">
                <label htmlFor="archive-search" className="sr-only">
                  Search archive repositories
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5645]"
                  aria-hidden="true"
                />
                <input
                  id="archive-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search repositories..."
                  className="w-full sm:w-64 rounded-lg border border-[#150D08]/18 bg-[#FAF4EC] py-2.5 pl-10 pr-9 text-sm text-[#150D08] placeholder:text-[#7E6856] focus:border-[#8A4E22] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear repository search"
                    onClick={() => setQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E5645] hover:text-[#150D08]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <p
                className="font-mono text-xs tabular-nums text-[#645041] whitespace-nowrap"
                aria-live="polite"
              >
                {filteredProjects.length}{' '}
                {filteredProjects.length === 1 ? 'repository' : 'repositories'}
              </p>
            </div>
          </div>

          {/* Archive List */}
          {filteredProjects.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#150D08]/14 bg-[#EAE0D0] p-10 text-center">
              <p className="font-display text-xl text-[#150D08]">
                No repositories match “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setQuery('');
                }}
                className="mt-4 inline-flex items-center rounded-lg bg-[#150D08] px-4 py-2 text-sm font-semibold text-[#F2E8DA] hover:bg-[#8A4E22] transition-colors"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <ol className="mt-8 divide-y divide-[#150D08]/12 border-y border-[#150D08]/14">
              {filteredProjects.map((item) => (
                <li
                  key={item.index}
                  className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-12 sm:items-center"
                >
                  <div className="flex items-center gap-4 sm:col-span-8">
                    <span className="font-mono text-xs tabular-nums text-[#8A4E22] w-6 shrink-0">
                      {item.index}
                    </span>

                    {item.image ? (
                      <div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-[#150D08]/14 bg-[#150D08]">
                        <ResilientImage
                          src={item.image}
                          alt=""
                          fallbackLabel={item.monogram}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        style={{
                          background: `linear-gradient(135deg, ${item.toneA}, ${item.toneB})`,
                        }}
                        className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg font-display text-sm font-semibold text-[#F2E8DA]"
                      >
                        {item.monogram}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-semibold text-base text-[#150D08] truncate">
                        <a
                          href={item.liveUrl ?? item.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#8A4E22] transition-colors"
                        >
                          {item.title}
                        </a>
                      </h3>
                      <p className="mt-0.5 text-xs text-[#645041]">{item.meta}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 sm:col-span-4 sm:justify-end text-sm font-semibold">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.title} live site`}
                        className="inline-flex items-center gap-1 text-[#150D08] hover:text-[#8A4E22] transition-colors whitespace-nowrap"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={item.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} source code on GitHub`}
                      className="inline-flex items-center gap-1 text-[#5C493B] hover:text-[#150D08] transition-colors whitespace-nowrap"
                    >
                      Code
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* ==================== ABOUT & PROCESS (DARK OBSIDIAN) ==================== */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#0A0705] text-[#F2E8DA] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pb-16 border-b border-[#F2E8DA]/14">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#D9965C] mb-3">06. About &amp; Approach</p>
              <h2
                id="about-heading"
                className="font-display text-[clamp(2rem,3.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#F2E8DA]"
              >
                Developer’s precision.{' '}
                <em className="font-normal italic text-[#E5B184]">Creator’s instinct.</em>
              </h2>

              <p className="mt-6 text-lg leading-relaxed text-[#E5D7C4] max-w-2xl">
                I’m <strong className="font-semibold text-[#F2E8DA]">Sudarshan Singh</strong> — an
                independent web developer, product designer, social media strategist, and short-form
                video editor.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 text-sm sm:text-base leading-relaxed text-[#B9A796]">
                <p>
                  I build fast, responsive websites and clean product interfaces, then help those
                  same brands earn real visibility on Instagram, Pinterest, and YouTube through
                  consistent account handling and high-retention Reels &amp; Shorts editing.
                </p>
                <p>
                  My public work spans bridal retail, bakeries, interiors, industrial
                  manufacturing, physics virtual labs, and two actively curated Pinterest profiles.
                  One accountable partner from first idea to published post.
                </p>
              </div>
            </div>

            {/* Quiet At-a-Glance Ledger */}
            <aside
              aria-label="Portfolio overview"
              className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#F2E8DA]/14 bg-[#120C08] p-6 sm:p-8"
            >
              <div>
                <p className="text-xs font-medium text-[#D9965C]">At a glance</p>
                <dl className="mt-6 grid grid-cols-2 gap-6">
                  <div className="border-t border-[#F2E8DA]/12 pt-4">
                    <dt className="text-xs text-[#9C8978]">Public repositories</dt>
                    <dd className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#F2E8DA]">
                      13
                    </dd>
                  </div>
                  <div className="border-t border-[#F2E8DA]/12 pt-4">
                    <dt className="text-xs text-[#9C8978]">Live web builds</dt>
                    <dd className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#F2E8DA]">
                      08
                    </dd>
                  </div>
                  <div className="border-t border-[#F2E8DA]/12 pt-4">
                    <dt className="text-xs text-[#9C8978]">Social platforms handled</dt>
                    <dd className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#F2E8DA]">
                      03
                    </dd>
                  </div>
                  <div className="border-t border-[#F2E8DA]/12 pt-4">
                    <dt className="text-xs text-[#9C8978]">Live Pinterest accounts</dt>
                    <dd className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#F2E8DA]">
                      02
                    </dd>
                  </div>
                </dl>
              </div>

              <blockquote className="mt-8 border-t border-[#F2E8DA]/12 pt-5 font-display text-xl text-[#E5D7C4]">
                “Good work is equal parts structure, story, and{' '}
                <em className="italic text-[#E5B184]">craft</em>.”
              </blockquote>
            </aside>
          </div>

          {/* 4-Step Process Strip */}
          <div className="mt-14">
            <p className="text-xs font-medium text-[#D9965C] mb-6">How projects move</p>
            <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <li key={step.index} className="border-t border-[#F2E8DA]/16 pt-5">
                  <span className="font-mono text-xs tabular-nums text-[#D9965C]">
                    {step.index}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F2E8DA]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A89686]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
