import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { FEATURED_WEB_PROJECTS, type FeaturedWebProject } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function SelectedWorkSection() {
  const [previewProject, setPreviewProject] = useState<FeaturedWebProject | null>(null);

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewProject]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-[#F2E8DA] text-[#150D08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-[#150D08]/14">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#8A4E22] mb-3">03. Selected Web Work</p>
            <h2
              id="work-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#150D08]"
            >
              Recent builds.{' '}
              <em className="font-normal italic text-[#8A4E22]">Live on the web.</em>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 flex flex-col gap-3">
            <p className="text-base leading-[1.68] text-[#4E3D30]">
              Five favourites from my GitHub archive — bridal retail, bakeries, interiors, and
              industrial manufacturing, each designed and built end to end.
            </p>
            <a
              href="#archive"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#150D08] border-b border-[#150D08]/35 pb-0.5 hover:border-[#8A4E22] hover:text-[#8A4E22] transition-colors"
            >
              Browse all 13 public repositories
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Dynamic Bento Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {FEATURED_WEB_PROJECTS.map((project, idx) => {
            const isHeroLead = idx === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#150D08]/14 bg-[#EAE0D0] ${
                  isHeroLead ? 'lg:col-span-12' : 'lg:col-span-6'
                }`}
              >
                <div
                  className={
                    isHeroLead
                      ? 'grid grid-cols-1 lg:grid-cols-12 lg:items-stretch'
                      : 'flex flex-col h-full justify-between'
                  }
                >
                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    aria-label={`Preview ${project.title} ${project.titleItalic ?? ''} screenshot`}
                    className={`relative block overflow-hidden bg-[#160F0A] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#150D08] ${
                      isHeroLead ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto' : 'aspect-[16/10] w-full'
                    }`}
                  >
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackLabel={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 ${
                      isHeroLead ? 'lg:col-span-5' : 'flex-1'
                    }`}
                  >
                    <div>
                      <p className="text-xs text-[#6E5645] font-mono tabular-nums">
                        {project.index} · {project.category}
                      </p>

                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#150D08]">
                        {project.title}{' '}
                        {project.titleItalic && (
                          <em className="font-normal italic text-[#8A4E22]">
                            {project.titleItalic}
                          </em>
                        )}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#423226]">
                        {project.summary}
                      </p>

                      <p className="mt-4 text-xs text-[#6E5645]">
                        {project.role} · {project.stack}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#150D08]/12 pt-5 text-sm font-semibold">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#150D08] hover:text-[#8A4E22] transition-colors whitespace-nowrap shrink-0"
                      >
                        Live site
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#5C493B] hover:text-[#150D08] transition-colors whitespace-nowrap shrink-0"
                      >
                        Source code
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="ml-auto text-xs font-medium text-[#6E5645] hover:text-[#150D08] underline underline-offset-4 transition-colors"
                      >
                        Quick preview
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="web-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0705]/92 p-4 sm:p-6 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewProject(null);
          }}
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#F2E8DA]/16 bg-[#120C08] text-[#F2E8DA]">
            <div className="flex items-center justify-between gap-4 border-b border-[#F2E8DA]/12 px-6 py-4">
              <p className="font-mono text-xs tabular-nums text-[#D9965C]">
                {previewProject.index} · {previewProject.category}
              </p>
              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setPreviewProject(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F2E8DA]/20 text-[#F2E8DA] hover:border-[#D9965C] hover:text-[#D9965C] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#0A0705]">
              <ResilientImage
                src={previewProject.image}
                alt={previewProject.imageAlt}
                fallbackLabel={previewProject.title}
                className="max-h-[55vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <h3 id="web-preview-title" className="font-display text-2xl font-semibold">
                  {previewProject.title}{' '}
                  {previewProject.titleItalic && (
                    <em className="font-normal italic text-[#E5B184]">
                      {previewProject.titleItalic}
                    </em>
                  )}
                </h3>
                <p className="mt-2 text-sm text-[#B9A796]">{previewProject.summary}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={previewProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9965C] px-4 py-2.5 text-sm font-semibold text-[#120A05] whitespace-nowrap hover:bg-[#E5B184] transition-colors"
                >
                  Open live site
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={previewProject.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2E8DA]/20 px-4 py-2.5 text-sm font-semibold text-[#F2E8DA] whitespace-nowrap hover:border-[#D9965C] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
