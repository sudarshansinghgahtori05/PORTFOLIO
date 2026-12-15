import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { ENGAGEMENT_PACKAGES, SERVICE_OFFERINGS } from '../data/portfolioData';

interface ServicesAndPresentationsSectionProps {
  onSelectServices: (services: string[]) => void;
}

const DECK_TYPES = ['Pitch decks', 'Client proposals', 'Training decks', 'Keynotes', 'Reports'];

export function ServicesAndPresentationsSection({
  onSelectServices,
}: ServicesAndPresentationsSectionProps) {
  const [openServiceId, setOpenServiceId] = useState<string>(SERVICE_OFFERINGS[0].id);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#0A0705] text-[#F2E8DA] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-[#F2E8DA]/14">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#D9965C] mb-3">04. What I Do</p>
            <h2
              id="services-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#F2E8DA]"
            >
              One partner.{' '}
              <em className="font-normal italic text-[#E5B184]">Six disciplines.</em>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-base leading-[1.68] text-[#B9A796]">
              From your website and presentations to your Instagram grid, Pinterest search boards,
              YouTube channel, and Reels/Shorts editing—you work directly with one accountable
              creator.
            </p>
          </div>
        </div>

        {/* Accessible 6-Item Services Accordion */}
        <div className="mt-8 divide-y divide-[#F2E8DA]/14 border-b border-[#F2E8DA]/14">
          {SERVICE_OFFERINGS.map((service) => {
            const isOpen = openServiceId === service.id;
            return (
              <article key={service.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${service.id}`}
                    id={`trigger-${service.id}`}
                    onClick={() => setOpenServiceId(isOpen ? '' : service.id)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#E5B184] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9965C]"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <span className="font-mono text-xs tabular-nums text-[#D9965C]">
                        {service.index}
                      </span>
                      <span className="font-display text-xl sm:text-2xl font-semibold text-[#F2E8DA]">
                        {service.title}
                      </span>
                      <span className="text-xs text-[#9C8978] hidden sm:inline">
                        {service.hint}
                      </span>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F2E8DA]/16 text-[#D9965C]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={`panel-${service.id}`}
                    role="region"
                    aria-labelledby={`trigger-${service.id}`}
                    className="pb-8 pl-0 sm:pl-10"
                  >
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                      <div className="lg:col-span-8">
                        <p className="text-base leading-relaxed text-[#C8B7A6] max-w-2xl">
                          {service.description}
                        </p>
                        <p className="mt-4 text-xs font-medium text-[#D9965C]">
                          {service.deliverables.join(' · ')}
                        </p>
                      </div>

                      <div className="lg:col-span-4 lg:text-right">
                        <button
                          type="button"
                          onClick={() => onSelectServices([service.briefKey])}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2E8DA]/22 px-4 py-2.5 text-sm font-semibold text-[#F2E8DA] whitespace-nowrap hover:border-[#D9965C] hover:text-[#D9965C] transition-colors"
                        >
                          Select for project brief
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Collaboration Models / Retainer & Sprint Packages */}
        <div className="mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <p className="text-xs font-medium text-[#D9965C] mb-1.5">Ways We Can Work Together</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F2E8DA]">
                Flexible retainers and focused project sprints.
              </h3>
            </div>
            <p className="text-sm text-[#9C8978] max-w-md">
              Pick an engagement model to pre-fill your brief, or mix channels and deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ENGAGEMENT_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="flex flex-col justify-between rounded-2xl border border-[#F2E8DA]/14 bg-[#120C08] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs font-mono tabular-nums text-[#D9965C]">
                    <span>{pkg.index}</span>
                    <span className="text-[#9C8978]">{pkg.cadence}</span>
                  </div>

                  <h4 className="mt-3 font-display text-2xl font-semibold text-[#F2E8DA]">
                    {pkg.name}
                  </h4>
                  <p className="mt-2 text-sm text-[#B9A796]">{pkg.idealFor}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#F2E8DA]/10 pt-5 text-sm text-[#E5D7C4]">
                    {pkg.highlights.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#D9965C]">
                          —
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#F2E8DA]/10">
                  <button
                    type="button"
                    onClick={() => onSelectServices(pkg.briefServices)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F2E8DA] px-4 py-3 text-sm font-semibold text-[#120A05] whitespace-nowrap hover:bg-[#D9965C] transition-colors"
                  >
                    Start with this model
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Presentations Craft Feature (Preserved from Original Portfolio) */}
        <div
          id="presentations"
          className="mt-16 grid grid-cols-1 gap-10 rounded-2xl border border-[#F2E8DA]/14 bg-[#140E09] p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#D9965C] mb-2">Presentation Design</p>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#F2E8DA]">
              Slides that <em className="font-normal italic text-[#E5B184]">hold the room.</em>
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#C8B7A6]">
              From investor pitch decks and brand proposals to structured keynote narratives—I build
              the story arc, clean data visuals, speaker notes, and editable handoff files.
            </p>
            <p className="mt-5 text-xs font-medium text-[#A89686]">{DECK_TYPES.join(' · ')}</p>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onSelectServices(['Presentations'])}
                className="inline-flex items-center gap-2 rounded-lg border border-[#F2E8DA]/25 px-5 py-3 text-sm font-semibold text-[#F2E8DA] whitespace-nowrap hover:border-[#D9965C] hover:text-[#D9965C] transition-colors"
              >
                Brief me on your deck
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Editorial Slide Composition */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md py-4">
              <div className="rounded-xl border border-[#F2E8DA]/14 bg-[#F2E8DA] p-7 text-[#150D08] shadow-xl">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6E5645]">
                  <span>Sudarshan Singh</span>
                  <span>Proposal / 2026</span>
                </div>
                <p className="mt-8 font-display text-3xl sm:text-4xl font-semibold leading-[1.08] tracking-tight text-[#150D08]">
                  A quieter
                  <br />
                  kind of <em className="font-normal italic text-[#8A4E22]">growth.</em>
                </p>
                <div className="mt-8 grid grid-cols-5 items-end gap-2 h-14 border-b border-[#150D08]/14 pb-2">
                  {[38, 62, 48, 84, 72].map((height, i) => (
                    <div
                      key={i}
                      style={{ height: `${height}%` }}
                      className={`rounded-t-sm ${i === 3 ? 'bg-[#8A4E22]' : 'bg-[#150D08]/20'}`}
                    />
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-[#6E5645]">
                  <span>Prepared for the next chapter</span>
                  <span className="tabular-nums">01 / 12</span>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-[#9C8978]">
                Sample slide direction — designed for clarity first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
