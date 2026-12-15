import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  PINTEREST_ACCOUNTS,
  SOCIAL_CHANNELS,
  type SocialPlatformId,
} from '../data/portfolioData';
import { getSocialChannelById } from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface SocialMediaSectionProps {
  selectedServices: string[];
  onAddServiceToBrief: (serviceName: string) => void;
}

const PLATFORM_BRIEF_MAP: Record<SocialPlatformId, string> = {
  instagram: 'Instagram Handling',
  pinterest: 'Pinterest Handling',
  youtube: 'YouTube Handling',
};

export function SocialMediaSection({
  selectedServices,
  onAddServiceToBrief,
}: SocialMediaSectionProps) {
  const [activePlatform, setActivePlatform] = useState<SocialPlatformId>('instagram');
  const channel = getSocialChannelById(SOCIAL_CHANNELS, activePlatform);
  const activeBriefService = PLATFORM_BRIEF_MAP[activePlatform];
  const isSelectedForBrief = selectedServices.includes(activeBriefService);

  return (
    <section
      id="social-media"
      aria-labelledby="social-media-heading"
      className="bg-[#F2E8DA] text-[#150D08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-[#150D08]/14">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#8A4E22] mb-3">
              01. Social Media Handling
            </p>
            <h2
              id="social-media-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#150D08]"
            >
              Accounts built for{' '}
              <em className="font-normal italic text-[#8A4E22]">steady attention.</em>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-base leading-[1.68] text-[#4E3D30]">
              Hands-on account management across Instagram, Pinterest, and YouTube. I plan the
              content calendar, shape the visual grid, optimize search metadata, and publish
              consistently so channels grow without losing brand taste.
            </p>
          </div>
        </div>

        {/* Interactive Platform Switcher Controls */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Social media platforms"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#E5D7C4] p-1.5"
          >
            {SOCIAL_CHANNELS.map((item) => {
              const isActive = item.id === activePlatform;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${item.id}`}
                  id={`tab-${item.id}`}
                  onClick={() => setActivePlatform(item.id)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#150D08] ${
                    isActive
                      ? 'bg-[#150D08] text-[#F2E8DA]'
                      : 'text-[#4A392C] hover:text-[#150D08]'
                  }`}
                >
                  {item.index}. {item.name}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-[#645041] font-mono tabular-nums">
            {channel.cadence} · {channel.primaryGoal}
          </div>
        </div>

        {/* Active Platform Showcase Panel */}
        <div
          id={`panel-${channel.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${channel.id}`}
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Visual Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative overflow-hidden rounded-2xl border border-[#150D08]/12 bg-[#1A110B] aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[420px]">
              <ResilientImage
                src={channel.image}
                alt={channel.imageAlt}
                fallbackLabel={channel.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0705]/90 via-[#0A0705]/45 to-transparent p-6 text-[#F2E8DA]">
                <p className="text-xs text-[#E5B184]">{channel.subtitle}</p>
                <p className="mt-1 font-display text-xl font-medium leading-snug">
                  {channel.headline}
                </p>
              </div>
            </div>
          </div>

          {/* Strategy & Deliverables Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <p className="text-base leading-[1.72] text-[#35271D] max-w-2xl">{channel.summary}</p>

              {/* Core Pillars as Clean Typographic List */}
              <div className="mt-6 pt-5 border-t border-[#150D08]/12">
                <p className="text-xs font-semibold text-[#6E5645] mb-3">Core focus areas</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-[#150D08]">
                  {channel.pillars.map((pillar, idx) => (
                    <span key={pillar} className="inline-flex items-center gap-3">
                      <span>{pillar}</span>
                      {idx < channel.pillars.length - 1 && (
                        <span aria-hidden="true" className="text-[#9E8470]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* 2x2 Deliverables Grid */}
              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {channel.deliverables.map((item, idx) => (
                  <div key={item.title} className="border-t border-[#150D08]/12 pt-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs tabular-nums text-[#8A4E22]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base font-semibold text-[#150D08]">{item.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E3D30]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#150D08]/14 pt-6">
              <button
                type="button"
                onClick={() => onAddServiceToBrief(activeBriefService)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#150D08] px-5 py-3 text-sm font-semibold text-[#F2E8DA] whitespace-nowrap shrink-0 hover:bg-[#8A4E22] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#150D08]"
              >
                {isSelectedForBrief ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Added to brief — go to enquiry
                  </>
                ) : (
                  <>
                    Enquire for {channel.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="text-xs text-[#645041]">
                Available standalone or bundled with Reels &amp; Shorts editing.
              </p>
            </div>
          </div>
        </div>

        {/* Dedicated Live Pinterest Accounts Showcase (Always Visible) */}
        <div className="mt-16 pt-12 border-t border-[#150D08]/16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <p className="text-xs font-medium text-[#8A4E22] mb-1.5">
                Live Pinterest Portfolios Managed
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#150D08]">
                Two active Pinterest accounts, curated end to end.
              </h3>
            </div>
            <p className="text-sm text-[#4E3D30] max-w-md">
              Inspect both live profiles directly to see board structure, pin curation, and visual
              consistency in practice.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PINTEREST_ACCOUNTS.map((account) => (
              <article
                key={account.id}
                className="flex flex-col justify-between rounded-2xl border border-[#150D08]/14 bg-[#EAE0D0] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#645041]">
                    <span className="font-semibold text-[#8A4E22]">{account.label}</span>
                    <span className="font-mono">{account.handle}</span>
                  </div>

                  <h4 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#150D08] break-words">
                    {account.handle}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-[#3D2E23]">{account.focus}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C493B]">{account.workflow}</p>

                  <div className="mt-5 pt-4 border-t border-[#150D08]/10 text-xs font-medium text-[#4A392C]">
                    {account.deliverables.join(' · ')}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={account.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#150D08] px-4 py-2.5 text-sm font-semibold text-[#F2E8DA] whitespace-nowrap shrink-0 hover:bg-[#8A4E22] transition-colors"
                  >
                    Visit {account.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span className="text-xs font-mono text-[#6E5645] truncate max-w-[240px]">
                    {account.url.replace(/^https?:\/\//, '')}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
