import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { BRIEF_SERVICE_OPTIONS, CONTACT_INFO } from '../data/portfolioData';
import {
  buildBriefMailtoHref,
  buildBriefSummaryText,
  hasBriefErrors,
  validateProjectBrief,
  type ProjectBriefErrors,
  type ProjectBriefInput,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  selectedServices: string[];
  onToggleService: (service: string) => void;
}

const TIMELINE_OPTIONS = [
  'Starting immediately',
  'Within 2 weeks',
  'Next month',
  'Ongoing monthly retainer',
];

export function ContactSection({ selectedServices, onToggleService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<ProjectBriefErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<ProjectBriefInput | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  const handleCopyText = async (value: string, setFlag: (val: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setFlag(true);
    window.setTimeout(() => setFlag(false), 2600);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const input: ProjectBriefInput = {
      name,
      email,
      services: selectedServices,
      timeline,
      details,
    };
    const nextErrors = validateProjectBrief(input);
    setErrors(nextErrors);
    if (hasBriefErrors(nextErrors)) {
      setSubmittedBrief(null);
      return;
    }
    setSubmittedBrief(input);
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-[#F2E8DA] text-[#150D08] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="pb-10 border-b border-[#150D08]/14">
            <p className="text-xs font-medium text-[#8A4E22] mb-3">07. Contact &amp; Project Brief</p>
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#150D08] max-w-2xl"
            >
              Have a channel, reel series, or site in mind?{' '}
              <em className="font-normal italic text-[#8A4E22]">Let’s make it real.</em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Direct Details & All Live Links */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-10">
              <div>
                <p className="text-base leading-[1.7] text-[#423226]">
                  Available for Instagram, Pinterest, and YouTube account handling, Reels &amp;
                  Shorts editing packs, websites, product design, and presentation decks.
                </p>

                <div className="mt-6">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-display text-xl sm:text-2xl font-semibold text-[#150D08] break-all underline decoration-[#8A4E22]/50 underline-offset-4 hover:text-[#8A4E22] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      'Project enquiry — Sudarshan Singh'
                    )}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#150D08] px-5 py-3 text-sm font-semibold text-[#F2E8DA] whitespace-nowrap hover:bg-[#8A4E22] transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email directly
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyText(CONTACT_INFO.email, setEmailCopied)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#150D08]/24 px-4 py-3 text-sm font-semibold text-[#150D08] whitespace-nowrap hover:border-[#8A4E22] hover:text-[#8A4E22] transition-colors"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Email copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy email
                      </>
                    )}
                  </button>
                </div>

                <p className="sr-only" role="status" aria-live="polite">
                  {emailCopied ? 'Email address copied to clipboard.' : ''}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-[#150D08]/14 pt-8 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#6E5645] mb-2">Direct line</p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="block font-medium text-[#150D08] hover:text-[#8A4E22] transition-colors font-mono tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <p className="mt-2 text-xs text-[#645041]">
                    Available worldwide for remote freelance &amp; monthly retainers.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#6E5645] mb-2">Profiles &amp; Channels</p>
                  <ul className="space-y-2 font-medium text-[#150D08]">
                    <li>
                      <a
                        href={CONTACT_INFO.pinterestPrimaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#8A4E22] transition-colors whitespace-nowrap"
                      >
                        Pinterest Account I
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <span className="block font-mono text-[11px] font-normal text-[#6E5645]">
                        @gahtori0383
                      </span>
                    </li>
                    <li>
                      <a
                        href={CONTACT_INFO.pinterestSecondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#8A4E22] transition-colors whitespace-nowrap"
                      >
                        Pinterest Account II
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <span className="block font-mono text-[11px] font-normal text-[#6E5645] break-all">
                        @sudarshansinghgahtori0010
                      </span>
                    </li>
                    <li>
                      <a
                        href={CONTACT_INFO.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#8A4E22] transition-colors"
                      >
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={CONTACT_INFO.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#8A4E22] transition-colors"
                      >
                        LinkedIn
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Validated Project Brief Builder */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#150D08]/14 bg-[#EAE0D0] p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#150D08]/12">
                  <h3 className="font-display text-2xl font-semibold text-[#150D08]">
                    Build a quick project brief
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#6E5645]">
                    {selectedServices.length} selected
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                  {/* Selectable Services */}
                  <fieldset>
                    <legend className="text-xs font-semibold text-[#4E3D30] mb-3">
                      What do you need help with?
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {BRIEF_SERVICE_OPTIONS.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              onToggleService(service);
                              if (errors.services) {
                                setErrors((prev) => ({ ...prev, services: undefined }));
                              }
                            }}
                            className={`rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#150D08] ${
                              active
                                ? 'border-[#150D08] bg-[#150D08] text-[#F2E8DA]'
                                : 'border-[#150D08]/18 bg-[#F5EDE1] text-[#3D2E23] hover:border-[#8A4E22]'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p role="alert" className="mt-2 text-xs font-medium text-[#A12B1E]">
                        {errors.services}
                      </p>
                    )}
                  </fieldset>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="block text-xs font-semibold text-[#4E3D30] mb-2"
                      >
                        Your name
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="e.g. Riya Sharma"
                        className="w-full rounded-lg border border-[#150D08]/20 bg-[#FAF4EC] px-4 py-3 text-sm text-[#150D08] placeholder:text-[#8B7664] focus:border-[#8A4E22] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#A12B1E]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="brief-email"
                        className="block text-xs font-semibold text-[#4E3D30] mb-2"
                      >
                        Your email
                      </label>
                      <input
                        id="brief-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@brand.com"
                        className="w-full rounded-lg border border-[#150D08]/20 bg-[#FAF4EC] px-4 py-3 text-sm text-[#150D08] placeholder:text-[#8B7664] focus:border-[#8A4E22] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#A12B1E]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Timeline Selector */}
                  <div>
                    <label
                      htmlFor="brief-timeline"
                      className="block text-xs font-semibold text-[#4E3D30] mb-2"
                    >
                      Target timeline
                    </label>
                    <select
                      id="brief-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-lg border border-[#150D08]/20 bg-[#FAF4EC] px-4 py-3 text-sm text-[#150D08] focus:border-[#8A4E22] focus:outline-none"
                    >
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project / Channel Goals */}
                  <div>
                    <label
                      htmlFor="brief-details"
                      className="block text-xs font-semibold text-[#4E3D30] mb-2"
                    >
                      Project, channel handles, or video goals
                    </label>
                    <textarea
                      id="brief-details"
                      rows={4}
                      value={details}
                      onChange={(e) => {
                        setDetails(e.target.value);
                        if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                      }}
                      aria-invalid={Boolean(errors.details)}
                      placeholder="Share your Instagram/YouTube/Pinterest handles, how many Reels or Shorts you need per month, or your website goals..."
                      className="w-full rounded-lg border border-[#150D08]/20 bg-[#FAF4EC] px-4 py-3 text-sm text-[#150D08] placeholder:text-[#8B7664] focus:border-[#8A4E22] focus:outline-none"
                    />
                    {errors.details && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#A12B1E]">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#150D08] px-6 py-3.5 text-sm font-semibold text-[#F2E8DA] whitespace-nowrap hover:bg-[#8A4E22] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#150D08]"
                    >
                      Prepare project brief
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <span className="text-xs text-[#645041]">
                      Prepares an email-ready brief with zero spam.
                    </span>
                  </div>
                </form>

                {/* Confirmation State with Direct Mailto & Copy Brief */}
                {submittedBrief && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-xl border border-[#150D08]/18 bg-[#F5EDE1] p-5"
                  >
                    <p className="text-sm font-semibold text-[#150D08]">
                      Brief ready for {submittedBrief.name}
                    </p>
                    <p className="mt-1 text-xs text-[#4E3D30]">
                      Selected: {submittedBrief.services.join(' · ')} ({submittedBrief.timeline})
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={buildBriefMailtoHref(CONTACT_INFO.email, submittedBrief)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#8A4E22] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF4EC] whitespace-nowrap hover:bg-[#150D08] transition-colors"
                      >
                        Send via Email App
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopyText(buildBriefSummaryText(submittedBrief), setBriefCopied)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#150D08]/20 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#150D08] whitespace-nowrap hover:border-[#8A4E22] transition-colors"
                      >
                        {briefCopied ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Brief copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            Copy brief text
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== QUIET EDITORIAL FOOTER ==================== */}
      <footer className="bg-[#0A0705] text-[#C8B7A6] border-t border-[#F2E8DA]/12 py-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <a href="#top" className="font-display text-lg font-semibold text-[#F2E8DA]">
                Sudarshan Singh
              </a>
              <p className="mt-1.5 text-xs text-[#9C8978] max-w-md">
                Website development, product design, Instagram/Pinterest/YouTube handling, Reels
                &amp; Shorts video editing, and presentations.
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#C8B7A6]"
            >
              <a href="#social-media" className="hover:text-[#F2E8DA] transition-colors">
                Social Media
              </a>
              <a href="#video-editing" className="hover:text-[#F2E8DA] transition-colors">
                Video Editing
              </a>
              <a href="#work" className="hover:text-[#F2E8DA] transition-colors">
                Web Work
              </a>
              <a href="#services" className="hover:text-[#F2E8DA] transition-colors">
                Services
              </a>
              <a href="#archive" className="hover:text-[#F2E8DA] transition-colors">
                Archive
              </a>
              <a href="#contact" className="hover:text-[#F2E8DA] transition-colors">
                Contact
              </a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#F2E8DA]/10 pt-6 text-xs text-[#8C7A6B] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Sudarshan Singh Gahtori. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={CONTACT_INFO.pinterestPrimaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E5B184] transition-colors"
              >
                Pinterest I
              </a>
              <a
                href={CONTACT_INFO.pinterestSecondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E5B184] transition-colors"
              >
                Pinterest II
              </a>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E5B184] transition-colors"
              >
                GitHub
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E5B184] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
