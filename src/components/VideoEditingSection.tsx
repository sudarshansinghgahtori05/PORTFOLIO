import { useEffect, useState } from 'react';
import { ArrowUpRight, Film, X } from 'lucide-react';
import {
  RETENTION_BEATS,
  VIDEO_EDITING_SKILLS,
  VIDEO_SHOWCASE_ITEMS,
  type VideoFormatCategory,
  type VideoShowcaseItem,
} from '../data/portfolioData';
import { filterVideoShowcase } from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface VideoEditingSectionProps {
  onSelectEditStyle: (serviceName: string) => void;
}

const FILTER_OPTIONS: { id: VideoFormatCategory; label: string }[] = [
  { id: 'all', label: 'All Cuts' },
  { id: 'reels', label: 'Instagram Reels' },
  { id: 'shorts', label: 'YouTube Shorts' },
  { id: 'brand', label: 'Brand & Promo' },
];

export function VideoEditingSection({ onSelectEditStyle }: VideoEditingSectionProps) {
  const [formatFilter, setFormatFilter] = useState<VideoFormatCategory>('all');
  const [activeBeatId, setActiveBeatId] = useState<string>(RETENTION_BEATS[0].id);
  const [lightboxItem, setLightboxItem] = useState<VideoShowcaseItem | null>(null);

  const visibleItems = filterVideoShowcase(VIDEO_SHOWCASE_ITEMS, formatFilter);
  const activeBeat =
    RETENTION_BEATS.find((beat) => beat.id === activeBeatId) ?? RETENTION_BEATS[0];

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem]);

  return (
    <section
      id="video-editing"
      aria-labelledby="video-editing-heading"
      className="bg-[#0A0705] text-[#F2E8DA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-[#F2E8DA]/14">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#D9965C] mb-3">
              02. Video Editing · Reels &amp; YouTube Shorts
            </p>
            <h2
              id="video-editing-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#F2E8DA]"
            >
              Reels &amp; Shorts cut to{' '}
              <em className="font-normal italic text-[#E5B184]">hold the frame.</em>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-base leading-[1.68] text-[#B9A796]">
              Short-form video editing built for watch time and replay value. Tight 3-second visual
              hooks, clean rhythmic jump cuts, kinetic subtitles, and balanced sound design tailored
              for Instagram Reels and YouTube Shorts.
            </p>
          </div>
        </div>

        {/* Interactive Format Filter Bar */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter video editing formats"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#160F0A] p-1.5 border border-[#F2E8DA]/10"
          >
            {FILTER_OPTIONS.map((option) => {
              const pressed = formatFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setFormatFilter(option.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9965C] ${
                    pressed
                      ? 'bg-[#D9965C] text-[#120A05] font-semibold'
                      : 'text-[#C8B7A6] hover:text-[#F2E8DA]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-[#9C8978]" aria-live="polite">
            Showing {visibleItems.length} of {VIDEO_SHOWCASE_ITEMS.length} editing formats · Click
            any frame for timeline breakdown
          </p>
        </div>

        {/* Media-First Video Format Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F2E8DA]/14 bg-[#120C08]"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Inspect edit breakdown for ${item.title}`}
                className="relative block w-full overflow-hidden bg-[#19110B] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9965C]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0705]/95 via-[#0A0705]/55 to-transparent p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums text-[#E5B184]">
                    <span>
                      {item.aspectRatio} · {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#F2E8DA]">
                      <Film className="h-3.5 w-3.5" aria-hidden="true" />
                      Inspect cut
                    </span>
                  </div>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs text-[#D9965C]">
                    {item.index} · {item.platformLabel} · {item.fpsSpec}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#F2E8DA]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B9A796]">{item.summary}</p>
                  <p className="mt-4 text-xs text-[#9C8978]">
                    {item.techniques.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F2E8DA]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2E8DA] hover:text-[#D9965C] transition-colors whitespace-nowrap shrink-0"
                  >
                    View edit breakdown
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#8C7A6B] truncate">{item.accentNote}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Short-Form Retention Anatomy Timeline */}
        <div className="mt-16 rounded-2xl border border-[#F2E8DA]/14 bg-[#120C08] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between pb-6 border-b border-[#F2E8DA]/12">
            <div>
              <p className="text-xs font-medium text-[#D9965C] mb-1.5">
                Short-Form Editing Architecture
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F2E8DA]">
                How a 45-second Reel or Short is engineered for retention.
              </h3>
            </div>
            <p className="text-sm text-[#A89686] max-w-md">
              Select any beat along the edit timeline to inspect the exact pacing, visual, and audio
              decisions applied to every cut.
            </p>
          </div>

          {/* Interactive Timeline Beat Selector */}
          <div
            role="tablist"
            aria-label="Short-form video timeline stages"
            className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
          >
            {RETENTION_BEATS.map((beat) => {
              const active = beat.id === activeBeat.id;
              return (
                <button
                  key={beat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveBeatId(beat.id)}
                  className={`rounded-xl border px-4 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9965C] ${
                    active
                      ? 'border-[#D9965C] bg-[#1F150E] text-[#F2E8DA]'
                      : 'border-[#F2E8DA]/10 bg-[#0D0805] text-[#B9A796] hover:border-[#F2E8DA]/30 hover:text-[#F2E8DA]'
                  }`}
                >
                  <span className="block font-mono text-xs tabular-nums text-[#D9965C]">
                    {beat.timecode}
                  </span>
                  <span className="mt-1 block text-base font-semibold">{beat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Beat Detail Readout */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs tabular-nums text-[#D9965C]">
                {activeBeat.timecode} · {activeBeat.label}
              </p>
              <h4 className="mt-2 font-display text-2xl font-semibold text-[#F2E8DA]">
                {activeBeat.headline}
              </h4>
              <p className="mt-3 text-base leading-relaxed text-[#C8B7A6]">
                {activeBeat.description}
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-[#9C8978] mb-3">
                Applied in every delivery
              </p>
              <ul className="space-y-3">
                {activeBeat.checklist.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 border-t border-[#F2E8DA]/10 pt-3 text-sm text-[#E5D7C4]"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#D9965C] mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 6-Part Editing Craft Matrix */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_EDITING_SKILLS.map((skill) => (
            <div key={skill.index} className="border-t border-[#F2E8DA]/14 pt-5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs tabular-nums text-[#D9965C]">
                  {skill.index}
                </span>
                <h3 className="text-base font-semibold text-[#F2E8DA]">{skill.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#A89686]">{skill.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Editorial Lightbox Modal for Video Edit Breakdown */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0705]/92 p-4 sm:p-6 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#F2E8DA]/18 bg-[#120C08] text-[#F2E8DA]">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#F2E8DA]/12 bg-[#120C08]/95 px-6 py-4 backdrop-blur-sm">
              <div className="text-xs font-mono tabular-nums text-[#D9965C]">
                {lightboxItem.platformLabel} · {lightboxItem.aspectRatio} · {lightboxItem.fpsSpec}
              </div>
              <button
                type="button"
                aria-label="Close edit breakdown"
                onClick={() => setLightboxItem(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F2E8DA]/20 text-[#F2E8DA] hover:border-[#D9965C] hover:text-[#D9965C] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-xl border border-[#F2E8DA]/14 bg-[#0A0705] aspect-[9/14]">
                  <ResilientImage
                    src={lightboxItem.image}
                    alt={lightboxItem.imageAlt}
                    fallbackLabel={lightboxItem.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <h3
                    id="video-lightbox-title"
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#F2E8DA]"
                  >
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C8B7A6]">
                    {lightboxItem.hookLine}
                  </p>

                  <div className="mt-6 space-y-4">
                    <p className="text-xs font-semibold text-[#D9965C]">Timeline Cut Breakdown</p>
                    {lightboxItem.editingBreakdown.map((step) => (
                      <div
                        key={step.stage}
                        className="border-t border-[#F2E8DA]/10 pt-3 flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-sm font-semibold text-[#F2E8DA]">{step.stage}</span>
                          <span className="font-mono text-xs tabular-nums text-[#D9965C]">
                            {step.timecode}
                          </span>
                        </div>
                        <p className="text-sm text-[#B9A796]">{step.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F2E8DA]/12 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxItem(null);
                      onSelectEditStyle('Reels & Shorts Video Editing');
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#D9965C] px-5 py-3 text-sm font-semibold text-[#120A05] whitespace-nowrap shrink-0 hover:bg-[#E5B184] transition-colors"
                  >
                    Book this editing style
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#9C8978]">Press ESC to close</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
