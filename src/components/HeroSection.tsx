import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowUpRight, Code2, Film, Layers, MonitorPlay, Share2 } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface FloatingTool {
  src: string;
  x: string;
  y: string;
  d: number;
  h: string;
  r: string;
  dur: string;
  delay: string;
  minor?: boolean;
}

const FLOATING_TOOLS: FloatingTool[] = [
  { src: '/src/assets/images/tools/instagram.png', x: '5%', y: '22%', d: 0.7, h: '54px', r: '-8deg', dur: '9s', delay: '-2s' },
  { src: '/src/assets/images/tools/python.png', x: '25.5%', y: '18%', d: 1.2, h: '48px', r: '7deg', dur: '10s', delay: '-3s' },
  { src: '/src/assets/images/tools/html5.png', x: '3%', y: '37%', d: 0.6, h: '56px', r: '-4deg', dur: '8.5s', delay: '-4s' },
  { src: '/src/assets/images/tools/css3.png', x: '13.5%', y: '44%', d: 0.9, h: '58px', r: '9deg', dur: '12s', delay: '-6s' },
  { src: '/src/assets/images/tools/javascript.png', x: '7%', y: '53%', d: 0.8, h: '52px', r: '-6deg', dur: '9.5s', delay: '-1.5s' },
  { src: '/src/assets/images/tools/pinterest.png', x: '23%', y: '52%', d: 1.1, h: '48px', r: '5deg', dur: '10.5s', delay: '-7s', minor: true },
  { src: '/src/assets/images/tools/flow-ai.png', x: '16.5%', y: '28%', d: 1.0, h: '24px', r: '3deg', dur: '11s', delay: '-5s', minor: true },
  { src: '/src/assets/images/tools/youtube.png', x: '89%', y: '22%', d: 0.7, h: '40px', r: '6deg', dur: '8.8s', delay: '-3.5s' },
  { src: '/src/assets/images/tools/canva.png', x: '79%', y: '28%', d: 1.0, h: '50px', r: '-5deg', dur: '11.5s', delay: '-2.5s', minor: true },
  { src: '/src/assets/images/tools/powerpoint.png', x: '91.5%', y: '36%', d: 0.65, h: '54px', r: '8deg', dur: '9.2s', delay: '-6.5s' },
  { src: '/src/assets/images/tools/wordpress.png', x: '80.5%', y: '42%', d: 1.2, h: '48px', r: '-7deg', dur: '10.2s', delay: '-4.5s', minor: true },
  { src: '/src/assets/images/tools/vs-code.png', x: '88.5%', y: '48%', d: 0.9, h: '46px', r: '5deg', dur: '9.8s', delay: '-1s' },
  { src: '/src/assets/images/tools/code.png', x: '77.5%', y: '54%', d: 1.1, h: '40px', r: '-6deg', dur: '10.8s', delay: '-5.5s', minor: true },
];

const HERO_ROLE_LINKS = [
  { href: '#work', label: 'Website development', Icon: Code2 },
  { href: '#social-media', label: 'Social media handling', Icon: Share2 },
  { href: '#video-editing', label: 'Reels & Shorts editing', Icon: Film },
  { href: '#services', label: 'Product design', Icon: Layers },
  { href: '#presentations', label: 'Presentations', Icon: MonitorPlay },
];

const MARQUEE_ITEMS = [
  'Instagram handling',
  'Pinterest account curation',
  'YouTube channel growth',
  'Reels & Shorts editing',
  'Website development',
  'Product design',
  'Presentation decks',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const floatsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const floats = floatsRef.current;
    if (!section || !floats) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    const handleMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      floats.style.setProperty('--mx', `${(-nx * 14).toFixed(1)}px`);
      floats.style.setProperty('--my', `${(-ny * 10).toFixed(1)}px`);
    };

    const handleLeave = () => {
      floats.style.setProperty('--mx', '0px');
      floats.style.setProperty('--my', '0px');
    };

    section.addEventListener('pointermove', handleMove, { passive: true });
    section.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      section.removeEventListener('pointermove', handleMove);
      section.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="bg-[#0A0604] text-[#F2E8DA]"
    >
      <div className="hero-stage-section">
        {/* Background Atmospheric Layers */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <span className="hero-halo" />
          <span className="hero-glow" />
          <span className="hero-vignette" />
        </div>
        <div className="hero-grain" aria-hidden="true" />

        <div className="hero-inner mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {/* Center Stage: Giant Name + 13 Floating Tool Marks + Centered Cutout Portrait */}
          <div className="relative h-[clamp(390px,112vw,520px)] min-[901px]:absolute min-[901px]:inset-0 min-[901px]:h-auto">
            <h1 id="hero-title" className="hero-backdrop-name">
              <span>Sudarshan</span> <span>Singh</span>
            </h1>

            <div ref={floatsRef} className="hero-floats" aria-hidden="true">
              {FLOATING_TOOLS.map((tool) => (
                <span
                  key={tool.src}
                  className={`hero-float ${tool.minor ? 'hero-float--minor' : ''}`}
                  style={
                    {
                      '--x': tool.x,
                      '--y': tool.y,
                      '--d': tool.d,
                    } as CSSProperties
                  }
                >
                  <img
                    src={tool.src}
                    alt=""
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={
                      {
                        '--h': tool.h,
                        '--r': tool.r,
                        '--dur': tool.dur,
                        '--delay': tool.delay,
                      } as CSSProperties
                    }
                  />
                </span>
              ))}
            </div>

            <div className="hero-portrait-wrap">
              <span className="portrait-halo" aria-hidden="true" />
              <img
                src={CONTACT_INFO.portraitUrl}
                alt="Portrait of Sudarshan Singh"
                width={1000}
                height={1120}
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="hero-portrait-img"
              />
            </div>
          </div>

          {/* Lower Split: Left Editorial Copy & Profiles | Right Glowing Pill CTA */}
          <div className="relative z-10 flex flex-col gap-7 pt-6 pb-8 min-[901px]:absolute min-[901px]:inset-x-5 min-[901px]:sm:inset-x-8 min-[901px]:lg:inset-x-14 min-[901px]:top-[63%] min-[901px]:flex-row min-[901px]:items-start min-[901px]:justify-between min-[901px]:gap-8 min-[901px]:p-0">
            <div className="max-w-[390px] min-[901px]:max-w-[34vw]">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F2E8DA]/75 mb-4">
                Independent Designer · Developer · Social &amp; Video Editor
              </p>

              <p className="text-[15px] leading-[1.7] text-[#F2E8DA]/80">
                I build <strong className="font-semibold text-[#F2E8DA]">websites</strong>, handle{' '}
                <strong className="font-semibold text-[#F2E8DA]">
                  Instagram, Pinterest &amp; YouTube
                </strong>
                , edit engaging{' '}
                <strong className="font-semibold text-[#F2E8DA]">Reels &amp; Shorts</strong>, and
                design <strong className="font-semibold text-[#F2E8DA]">presentations</strong>.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase text-[#B9A796]">
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F2E8DA] transition-colors"
                >
                  GitHub
                </a>
                <span aria-hidden="true" className="opacity-45">
                  /
                </span>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F2E8DA] transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true" className="opacity-45">
                  /
                </span>
                <a
                  href={CONTACT_INFO.pinterestPrimaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F2E8DA] transition-colors"
                >
                  Pinterest I
                </a>
                <span aria-hidden="true" className="opacity-45">
                  /
                </span>
                <a
                  href={CONTACT_INFO.pinterestSecondaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F2E8DA] transition-colors"
                >
                  Pinterest II
                </a>
                <span aria-hidden="true" className="opacity-45">
                  /
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#F2E8DA] transition-colors"
                >
                  Email
                </a>
              </div>
            </div>

            <div className="relative shrink-0 min-[901px]:text-right">
              <span className="cta-glow" aria-hidden="true" />
              <a
                href="#contact"
                className="relative inline-flex items-center gap-4 rounded-full bg-[#F2E8DA] py-3 pl-7 pr-3 text-sm font-semibold text-[#150D08] shadow-[0_14px_38px_rgba(217,150,92,0.28)] whitespace-nowrap hover:bg-[#E5B184] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9965C]"
              >
                <span>Start a project</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#150D08] text-[#F2E8DA]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <p className="relative mt-3.5 text-[10px] font-medium tracking-[0.13em] uppercase text-[#9C8978]">
                Open for select freelance &amp; retainer work
              </p>
            </div>
          </div>

          {/* Bottom Centered Discipline Strip */}
          <nav
            aria-label="Core disciplines"
            className="relative z-10 flex flex-wrap items-center justify-start gap-2.5 pb-6 min-[901px]:absolute min-[901px]:inset-x-0 min-[901px]:bottom-0 min-[901px]:justify-center min-[901px]:bg-gradient-to-t min-[901px]:from-[#070402]/95 min-[901px]:via-[#070402]/60 min-[901px]:to-transparent min-[901px]:px-6 min-[901px]:pt-7 min-[901px]:pb-6"
          >
            {HERO_ROLE_LINKS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                className="inline-flex items-center gap-2.5 rounded-[10px] border border-[#F2E8DA]/15 bg-[#120B07]/65 px-4 py-2.5 text-xs font-medium text-[#F2E8DA]/90 backdrop-blur-md whitespace-nowrap shrink-0 hover:border-[#D9965C]/60 hover:text-[#F2E8DA] transition-colors duration-150"
              >
                <Icon className="h-4 w-4 text-[#D9965C] shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Editorial Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#F2E8DA]/12 bg-[#120C08] py-3.5 text-xs font-medium tracking-[0.06em] text-[#C8B7A6]"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-8 whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="text-[#D9965C]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
