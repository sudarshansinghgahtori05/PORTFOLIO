export type SocialPlatformId = 'instagram' | 'pinterest' | 'youtube';
export type VideoFormatCategory = 'all' | 'reels' | 'shorts' | 'brand';
export type ArchiveCategory = 'all' | 'websites' | 'labs';

export interface PinterestAccount {
  id: string;
  handle: string;
  label: string;
  url: string;
  focus: string;
  workflow: string;
  deliverables: string[];
}

export interface SocialChannel {
  id: SocialPlatformId;
  index: string;
  name: string;
  subtitle: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  cadence: string;
  primaryGoal: string;
  pillars: string[];
  deliverables: {
    title: string;
    detail: string;
  }[];
  externalLinks?: {
    label: string;
    handle: string;
    url: string;
    note: string;
  }[];
}

export interface VideoShowcaseItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<VideoFormatCategory, 'all'>;
  platformLabel: string;
  aspectRatio: '9:16' | '16:9';
  duration: string;
  fpsSpec: string;
  hookLine: string;
  summary: string;
  image: string;
  imageAlt: string;
  accentNote: string;
  editingBreakdown: {
    stage: string;
    timecode: string;
    detail: string;
  }[];
  techniques: string[];
}

export interface RetentionBeat {
  id: string;
  timecode: string;
  label: string;
  headline: string;
  description: string;
  checklist: string[];
}

export interface FeaturedWebProject {
  id: string;
  index: string;
  title: string;
  titleItalic?: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  codeUrl: string;
  role: string;
  stack: string;
}

export interface ArchiveProject {
  index: string;
  title: string;
  category: Exclude<ArchiveCategory, 'all'>;
  meta: string;
  monogram: string;
  toneA: string;
  toneB: string;
  image?: string;
  liveUrl?: string;
  codeUrl: string;
  repoOnly?: boolean;
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  hint: string;
  description: string;
  deliverables: string[];
  briefKey: string;
}

export interface EngagementPackage {
  id: string;
  index: string;
  name: string;
  cadence: string;
  idealFor: string;
  highlights: string[];
  briefServices: string[];
}

export const CONTACT_INFO = {
  name: 'Sudarshan Singh',
  fullName: 'Sudarshan Singh Gahtori',
  email: 'sudarshansinghgahtori05@gmail.com',
  phoneDisplay: '+91 80773 63045',
  phoneHref: 'tel:+918077363045',
  githubUrl: 'https://github.com/gahtorisudarshansingh',
  portfolioRepoUrl: 'https://github.com/gahtorisudarshansingh/PORTFOLIO',
  linkedinUrl: 'https://www.linkedin.com/in/sudarshan-singh-gahtori',
  pinterestPrimaryUrl: 'https://in.pinterest.com/gahtori0383/',
  pinterestSecondaryUrl: 'https://www.pinterest.com/sudarshansinghgahtori0010/',
  portraitUrl: '/src/assets/images/portrait-cutout.webp',
};

export const PINTEREST_ACCOUNTS: PinterestAccount[] = [
  {
    id: 'pinterest-1',
    handle: '@gahtori0383',
    label: 'Pinterest Account 01',
    url: 'https://in.pinterest.com/gahtori0383/',
    focus: 'Visual discovery boards, keyword-rich pin curation & evergreen search traffic',
    workflow: 'Structured board taxonomy, vertical 2:3 pin design, and steady weekly pinning cadence.',
    deliverables: ['Board SEO & Naming', 'Vertical Pin Creatives', 'Consistent Pin Scheduling'],
  },
  {
    id: 'pinterest-2',
    handle: '@sudarshansinghgahtori0010',
    label: 'Pinterest Account 02',
    url: 'https://www.pinterest.com/sudarshansinghgahtori0010/',
    focus: 'Curated creative collections, inspiration galleries & brand moodboard architecture',
    workflow: 'Thematic board curation, visual cohesion audits, and discovery-led pin descriptions.',
    deliverables: ['Visual Direction Boards', 'Idea Pin Storytelling', 'Profile & Bio Optimization'],
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    index: '01',
    name: 'Instagram Handling',
    subtitle: 'Reels · Grid Curation · Stories · Community',
    headline: 'Consistent visual feeds paired with Reel-first reach.',
    summary:
      'End-to-end Instagram account handling designed to turn casual profile visits into followers and enquiries. Every post, Reel cover, carousel, and Story sequence is planned around a clear visual voice and practical publishing rhythm.',
    image: '/src/assets/images/social_instagram_studio_1797334451930.jpg',
    imageAlt: 'Overhead editorial view of a minimalist desk with smartphone, camera lens, and planned content calendar',
    cadence: '3–5 Reels + Carousels / week',
    primaryGoal: 'Profile conversion & organic discovery',
    pillars: [
      'Bio, Highlights & Grid Identity',
      'Reel-First Content Calendar',
      'Carousel Storytelling & Captions',
      'Stories Polls, CTAs & Community DMs',
    ],
    deliverables: [
      {
        title: 'Profile & Grid Architecture',
        detail: 'Bio rewrite, link-in-bio direction, custom Highlight covers, and cohesive 9-tile visual planning.',
      },
      {
        title: 'Reels & Carousel Production',
        detail: 'Hook-led scripts, vertical edits, custom Reel cover frames, and save-worthy educational or product carousels.',
      },
      {
        title: 'Caption, Hashtag & Audio Strategy',
        detail: 'Search-friendly Instagram captions, niche keyword grouping, and timely audio selection without chasing off-brand trends.',
      },
      {
        title: 'Publishing & Monthly Insights',
        detail: 'Scheduled posting, comment/DM engagement hygiene, and clear monthly breakdowns of reach, saves, and retention.',
      },
    ],
  },
  {
    id: 'pinterest',
    index: '02',
    name: 'Pinterest Handling',
    subtitle: 'Visual SEO · Dual Live Accounts · Evergreen Discovery',
    headline: 'Search-led boards built to compound traffic long after posting.',
    summary:
      'Unlike fast-expiring feeds, Pinterest works as a visual search engine. I actively manage two live Pinterest accounts — structuring boards, designing scroll-stopping vertical pins, and writing keyword-led titles and descriptions that keep content resurfacing.',
    image: '/src/assets/images/social_pinterest_boards_1797334451945.jpg',
    imageAlt: 'Curated minimalist moodboard flatlay with architectural prints, cream paper textures, and warm palette swatches',
    cadence: 'Daily / Weekly evergreen pin batches',
    primaryGoal: 'Search discovery & outbound saves',
    pillars: [
      'Keyword-Structured Board Architecture',
      '2:3 Vertical Pin & Idea Pin Design',
      'Title & Description Visual SEO',
      'Cross-Channel Repurposing from Reels & Web',
    ],
    deliverables: [
      {
        title: 'Account & Board Structuring',
        detail: 'Organizing niche boards with clean cover aesthetics and search-intent titles so Pinterest indexes every pin accurately.',
      },
      {
        title: 'Custom Pin Creative Templates',
        detail: 'High-contrast vertical pins (1000 × 1500 px) tailored for readability on mobile discovery feeds.',
      },
      {
        title: 'Pin SEO & Fresh Content Cadence',
        detail: 'Keyword-guided descriptions, fresh pin variations for top URLs, and consistent scheduling to keep impressions steady.',
      },
      {
        title: 'Live Managed Portfolios',
        detail: 'Direct hands-on experience running both @gahtori0383 and @sudarshansinghgahtori0010 with curated boards and active collections.',
      },
    ],
    externalLinks: PINTEREST_ACCOUNTS.map((acc) => ({
      label: acc.label,
      handle: acc.handle,
      url: acc.url,
      note: acc.focus,
    })),
  },
  {
    id: 'youtube',
    index: '03',
    name: 'YouTube Handling',
    subtitle: 'Channel Packaging · Shorts Growth · Retention Strategy',
    headline: 'Structured channels built around click-through and watch time.',
    summary:
      'Complete YouTube channel handling covering both high-velocity YouTube Shorts and structured long-form uploads. From channel branding and playlist organization to metadata SEO, thumbnail direction, and Shorts pacing, every upload is packaged to earn clicks and keep viewers watching.',
    image: '/src/assets/images/social_youtube_studio_1797334452622.jpg',
    imageAlt: 'Independent creator YouTube filming desk with cinema camera, studio microphone, and editing laptop',
    cadence: '4–7 Shorts / week + Long-form uploads',
    primaryGoal: 'CTR, Shorts reach & subscriber growth',
    pillars: [
      'Channel Banner, About & Playlist Layout',
      'YouTube Shorts Packaging & Publishing',
      'Title, Description & Tag Search SEO',
      'Thumbnail Direction & Retention Review',
    ],
    deliverables: [
      {
        title: 'Channel Identity & Packaging',
        detail: 'Clean banner art, channel trailer structure, featured sections, and bingeable playlist grouping.',
      },
      {
        title: 'Shorts-First Discovery Engine',
        detail: 'Vertical 9:16 cuts tailored for YouTube Shorts feed retention, seamless looping endings, and pinned comment CTAs.',
      },
      {
        title: 'Upload SEO & Metadata Hygiene',
        detail: 'Curiosity-led titles without clickbait fatigue, chapter timestamps, keyword-aligned descriptions, and end-screen routing.',
      },
      {
        title: 'Analytics & Retention Iteration',
        detail: 'Reviewing swipe-away rates on Shorts and 30-second drop-off points to sharpen hooks on the next batch of edits.',
      },
    ],
  },
];

export const VIDEO_SHOWCASE_ITEMS: VideoShowcaseItem[] = [
  {
    id: 'reel-brand-craft',
    index: '01',
    title: 'Lifestyle & Brand Story Reels',
    category: 'reels',
    platformLabel: 'Instagram Reels',
    aspectRatio: '9:16',
    duration: '00:28',
    fpsSpec: '1080×1920 · 60fps',
    hookLine: 'Visual tension in frame 1, beat-matched motion cuts, warm editorial grade.',
    summary:
      'Crafted for cafés, bridal ateliers, bakeries, and lifestyle brands that want Reels to feel tactile and premium rather than loud or templated.',
    image: '/src/assets/images/reel_cinematic_edit_1797334453210.jpg',
    imageAlt: 'Vertical 9:16 cinematic close-up of an espresso pour with warm golden rim light and rising steam',
    accentNote: 'Best for retail, hospitality & visual brands',
    editingBreakdown: [
      {
        stage: 'Visual Hook',
        timecode: '00:00 – 00:03',
        detail: 'Opens mid-action with macro texture and clean ambient foley so viewers pause mid-scroll.',
      },
      {
        stage: 'Rhythm & Speed Ramps',
        timecode: '00:03 – 00:14',
        detail: 'Tight 1.2s–2.0s shot cadence synced to music transients with smooth optical speed ramps.',
      },
      {
        stage: 'Minimal Title Cards',
        timecode: '00:14 – 00:24',
        detail: 'Safe-zone typography positioned away from Instagram UI overlays for effortless silent viewing.',
      },
      {
        stage: 'Clean End Frame',
        timecode: '00:24 – 00:28',
        detail: 'Intentional pause on brand signature or seamless loop back into frame one.',
      },
    ],
    techniques: ['Speed Ramping', 'Beat-Synced Cuts', 'Film Color Grade', 'Foley & Sound Layering'],
  },
  {
    id: 'shorts-creator-retention',
    index: '02',
    title: 'Creator & Talking-Head YouTube Shorts',
    category: 'shorts',
    platformLabel: 'YouTube Shorts',
    aspectRatio: '9:16',
    duration: '00:42',
    fpsSpec: '1080×1920 · 60fps',
    hookLine: 'Zero dead air, punch-in framing shifts, kinetic captions & timely B-roll cutaways.',
    summary:
      'Built for creators, founders, and educators who need fast-paced Shorts that eliminate filler pauses while keeping the speaker’s authentic voice intact.',
    image: '/src/assets/images/shorts_creator_pacing_1797334455495.jpg',
    imageAlt: 'Vertical 9:16 editorial portrait of a filmmaker operating a compact cinema rig at golden hour',
    accentNote: 'Best for founders, creators & educators',
    editingBreakdown: [
      {
        stage: 'Cold Open Hook',
        timecode: '00:00 – 00:02',
        detail: 'Trims breath pauses immediately into the boldest statement with a crisp visual callout.',
      },
      {
        stage: 'Pattern Interrupts',
        timecode: '00:02 – 00:18',
        detail: 'Subtle 108% punch-in zooms, B-roll overlays, and directional swooshes every 3–4 seconds.',
      },
      {
        stage: 'Kinetic Subtitles',
        timecode: '00:18 – 00:36',
        detail: 'Word-level emphasis captions styled to match brand fonts with high-contrast legibility.',
      },
      {
        stage: 'Looping Payoff',
        timecode: '00:36 – 00:42',
        detail: 'Tight verbal bridge that loops seamlessly into the opening line to lift repeat watch time.',
      },
    ],
    techniques: ['Jump-Cut Pacing', 'Kinetic Captions', 'Voice EQ & Denoise', 'Retention Loops'],
  },
  {
    id: 'promo-post-suite',
    index: '03',
    title: 'Product Launch & Multi-Platform Cutdowns',
    category: 'brand',
    platformLabel: 'Reels · Shorts · Web Hero',
    aspectRatio: '16:9',
    duration: '00:45',
    fpsSpec: '4K Master + 9:16 Cutdowns',
    hookLine: 'One shoot, reframed cleanly for YouTube widescreen, Instagram Reels, and Pinterest Video Pins.',
    summary:
      'Structured post-production pipeline turning raw client footage, product clips, or screen captures into a unified campaign suite across every channel.',
    image: '/src/assets/images/video_timeline_suite_1797334455707.jpg',
    imageAlt: 'Wide shot of a dark post-production video editing and color grading workstation with warm desk lighting',
    accentNote: 'Best for product launches & retainers',
    editingBreakdown: [
      {
        stage: 'Story Assembly',
        timecode: '00:00 – 00:08',
        detail: 'Structures raw clips into Problem → Proof → Product Reveal before touching effects.',
      },
      {
        stage: 'Color & Look Match',
        timecode: '00:08 – 00:22',
        detail: 'Balances exposure and skin tones across mixed phone and camera footage into one consistent look.',
      },
      {
        stage: 'Audio Mastering',
        timecode: '00:22 – 00:36',
        detail: 'Balances dialogue (-14 LUFS target), subtle background music ducking, and tactile risers.',
      },
      {
        stage: 'Multi-Ratio Export',
        timecode: '00:36 – 00:45',
        detail: 'Delivers 9:16 vertical Reels/Shorts, 2:3 Pinterest video pins, and clean 16:9 YouTube masters.',
      },
    ],
    techniques: ['Multi-Ratio Reframing', 'Audio Ducking', 'Color Consistency', 'Custom Cover Frames'],
  },
];

export const RETENTION_BEATS: RetentionBeat[] = [
  {
    id: 'hook',
    timecode: '00:00 – 00:03',
    label: 'The Hook',
    headline: 'Win the scroll in the first three seconds.',
    description:
      'Viewers decide whether to swipe in under two seconds. I open directly on visual movement or the sharpest verbal tension—never slow logo fades or empty throat-clearing.',
    checklist: [
      'Immediate J-cut audio lead-in before visual reveal',
      'Large, readable 3–5 word hook headline inside platform safe zones',
      'Strong first-frame composition that doubles as a clean Reel/Short cover',
    ],
  },
  {
    id: 'pacing',
    timecode: '00:03 – 00:18',
    label: 'Pacing & B-Roll',
    headline: 'Tighten every pause and refresh the eye.',
    description:
      'Every frame earns its place. Dead air is trimmed tightly, and visual shifts—subtle camera scale-ins, B-roll proof, or screen callouts—arrive before attention dips.',
    checklist: [
      'Visual shift every 2.5–4 seconds without chaotic over-editing',
      'Beat-matched transitions and smooth speed ramps for physical motion',
      'Contextual B-roll and graphic overlays that clarify the point',
    ],
  },
  {
    id: 'captions',
    timecode: '00:18 – 00:34',
    label: 'Captions & Sound',
    headline: 'Make it land with sound off and hit harder with sound on.',
    description:
      'Over half of vertical views start muted. Clean kinetic captions carry the story silently, while layered foley, crisp vocal EQ, and balanced music ducking reward headphone listeners.',
    checklist: [
      'Brand-matched kinetic captions with keyword color emphasis',
      'Dialogue cleanup, de-essing, and gentle compression for phone speakers',
      'Subtle risers, clicks, and ambient SFX mixed underneath the voice',
    ],
  },
  {
    id: 'payoff',
    timecode: '00:34 – 00:45',
    label: 'Loop & CTA',
    headline: 'End cleanly so viewers replay or act.',
    description:
      'Instead of awkward trailing outros that tank average view duration, edits land on a decisive takeaway, a seamless sentence loop, or a crisp single-step call to action.',
    checklist: [
      'Seamless audio/visual loop back into frame one where narrative fits',
      'Clear save, follow, or link-in-bio cue tied to viewer value',
      'Platform-specific export presets for sharp Instagram & YouTube compression',
    ],
  },
];

export const VIDEO_EDITING_SKILLS = [
  {
    index: '01',
    title: 'Hook Scripting & Tight Cutdowns',
    detail: 'Turning long raw footage or voice notes into focused 20–55 second Reels and Shorts.',
  },
  {
    index: '02',
    title: 'Kinetic Captions & Safe-Zone Type',
    detail: 'Readable, brand-aligned subtitles placed safely above Instagram and YouTube UI buttons.',
  },
  {
    index: '03',
    title: 'Beat Sync, Speed Ramps & Transitions',
    detail: 'Smooth rhythmic cuts and motion continuity that feel cinematic instead of gimmicky.',
  },
  {
    index: '04',
    title: 'Sound Design & Dialogue Cleanup',
    detail: 'Clear vocal EQ, background music ducking, and subtle foley transitions built for phone speakers.',
  },
  {
    index: '05',
    title: 'Color Grading & Visual Consistency',
    detail: 'Matching mixed lighting and clips into a cohesive aesthetic across an entire grid or channel.',
  },
  {
    index: '06',
    title: 'Covers, Thumbnails & Batch Delivery',
    detail: 'Exporting crisp 9:16 vertical cuts alongside matching Reel covers and YouTube thumbnail frames.',
  },
];

export const FEATURED_WEB_PROJECTS: FeaturedWebProject[] = [
  {
    id: 'heer',
    index: '01',
    title: 'Heer',
    titleItalic: 'The Wedding Store',
    category: 'Bridal retail · Website',
    summary:
      'A cinematic storefront for a Jalandhar bridal atelier — collections, lookbooks, and an appointment-first experience.',
    image: '/src/assets/images/work/heer.webp',
    imageAlt: 'Heer The Wedding Store homepage with editorial bridal photography',
    liveUrl: 'https://gahtorisudarshansingh.github.io/Heer-The-Wedding-Store/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/Heer-The-Wedding-Store',
    role: 'Design, Front-End Build & Launch',
    stack: 'Responsive Web · Editorial Lookbook',
  },
  {
    id: 'caramellow',
    index: '02',
    title: 'Caramellow',
    category: 'Bakery · E-commerce',
    summary:
      'A playful, pastel bakery site with a full patisserie menu, custom cakes, and a warm local voice.',
    image: '/src/assets/images/work/caramellow.webp',
    imageAlt: 'Caramellow bakery homepage featuring custom cakes and macarons',
    liveUrl: 'https://gahtorisudarshansingh.github.io/CARAMELLOW/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/CARAMELLOW',
    role: 'UI Direction & Front-End Build',
    stack: 'Interactive Menu · Custom Orders',
  },
  {
    id: 'sai-mehr',
    index: '03',
    title: 'Sai Mehr',
    category: 'Interiors · Catalogue',
    summary:
      'A quiet, editorial home for a Ludhiana décor atelier — warm interiors, considered objects, and a lookbook-led browse.',
    image: '/src/assets/images/work/sai-mehr.webp',
    imageAlt: 'Sai Mehr home décor atelier homepage with warm interiors',
    liveUrl: 'https://gahtorisudarshansingh.github.io/SAI-MEHR/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/SAI-MEHR',
    role: 'End-to-End Design & TypeScript Build',
    stack: 'TypeScript · Visual Catalogue',
  },
  {
    id: 'cynosure',
    index: '04',
    title: 'The Cynosure',
    titleItalic: 'Bakery & Patisserie',
    category: 'Bakery · E-commerce',
    summary:
      'A bold, colour-led bakery site built around celebration cakes, quick ordering, and a strong brand personality.',
    image: '/src/assets/images/work/cynosure.webp',
    imageAlt: 'The Cynosure Bakery homepage featuring celebration cakes',
    liveUrl: 'https://gahtorisudarshansingh.github.io/The-Cynosure-Bakery-and-Patissery/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/The-Cynosure-Bakery-and-Patissery',
    role: 'Brand Web Design & Build',
    stack: 'HTML · CSS · Storefront UX',
  },
  {
    id: 'pushpa-2',
    index: '05',
    title: 'Pushpa',
    titleItalic: 'Hand Tools',
    category: 'Manufacturing · Website',
    summary:
      'A dark, industrial site for a Jalandhar forging manufacturer — heritage, process, products, and export credibility.',
    image: '/src/assets/images/work/pushpa-2.webp',
    imageAlt: 'Pushpa Hand Tools website with dark industrial foundry hero',
    liveUrl: 'https://gahtorisudarshansingh.github.io/Pushpa-HandTools-2/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/Pushpa-HandTools-2',
    role: 'Industrial Brand Site & Catalogue',
    stack: 'JavaScript · B2B Product Showcase',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    index: '01',
    title: 'Heer — The Wedding Store',
    category: 'websites',
    meta: 'Bridal retail · Website',
    monogram: 'H',
    toneA: '#4a2323',
    toneB: '#261010',
    image: '/src/assets/images/work/heer.webp',
    liveUrl: 'https://gahtorisudarshansingh.github.io/Heer-The-Wedding-Store/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/Heer-The-Wedding-Store',
  },
  {
    index: '02',
    title: 'Caramellow',
    category: 'websites',
    meta: 'Bakery & patisserie · Storefront',
    monogram: 'C',
    toneA: '#54303a',
    toneB: '#2b161c',
    image: '/src/assets/images/work/caramellow.webp',
    liveUrl: 'https://gahtorisudarshansingh.github.io/CARAMELLOW/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/CARAMELLOW',
  },
  {
    index: '03',
    title: 'SAI MEHR',
    category: 'websites',
    meta: 'Home & lifestyle · TypeScript',
    monogram: 'SM',
    toneA: '#4d3c2b',
    toneB: '#281f16',
    image: '/src/assets/images/work/sai-mehr.webp',
    liveUrl: 'https://gahtorisudarshansingh.github.io/SAI-MEHR/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/SAI-MEHR',
  },
  {
    index: '04',
    title: 'The Green Builders',
    category: 'websites',
    meta: 'Construction & interiors · JavaScript',
    monogram: 'GB',
    toneA: '#314230',
    toneB: '#1b261b',
    liveUrl: 'https://gahtorisudarshansingh.github.io/The-Green-Builders/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/The-Green-Builders',
  },
  {
    index: '05',
    title: 'The Cynosure Bakery & Patisserie',
    category: 'websites',
    meta: 'Bakery & patisserie · HTML',
    monogram: 'CB',
    toneA: '#5a2340',
    toneB: '#2d1020',
    image: '/src/assets/images/work/cynosure.webp',
    liveUrl: 'https://gahtorisudarshansingh.github.io/The-Cynosure-Bakery-and-Patissery/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/The-Cynosure-Bakery-and-Patissery',
  },
  {
    index: '06',
    title: 'Pushpa Hand Tools',
    category: 'websites',
    meta: 'Industrial tools · TypeScript',
    monogram: 'PH',
    toneA: '#4b3524',
    toneB: '#2a1b10',
    codeUrl: 'https://github.com/gahtorisudarshansingh/Pushpa-Hand-Tools',
  },
  {
    index: '07',
    title: 'Pushpa Hand Tools 2',
    category: 'websites',
    meta: 'Industrial tools · JavaScript',
    monogram: 'P2',
    toneA: '#3d2c1e',
    toneB: '#1f150d',
    image: '/src/assets/images/work/pushpa-2.webp',
    liveUrl: 'https://gahtorisudarshansingh.github.io/Pushpa-HandTools-2/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/Pushpa-HandTools-2',
  },
  {
    index: '08',
    title: 'Pushpa Hand Tools 3',
    category: 'websites',
    meta: 'No build published · Repository only',
    monogram: 'P3',
    toneA: '#3f3a34',
    toneB: '#231f1b',
    codeUrl: 'https://github.com/gahtorisudarshansingh/Pushpa-HandTools-3',
    repoOnly: true,
  },
  {
    index: '09',
    title: 'Sai MEHR — Alternate Build',
    category: 'websites',
    meta: 'Home & lifestyle · TypeScript',
    monogram: 'SM',
    toneA: '#4a3a2a',
    toneB: '#291e14',
    liveUrl: 'https://gahtorisudarshansingh.github.io/Sai-MEHR-/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/Sai-MEHR-',
  },
  {
    index: '10',
    title: 'Bernoulli’s Theorem Virtual Lab',
    category: 'labs',
    meta: 'Physics · Virtual lab · CSS',
    monogram: 'B',
    toneA: '#273b42',
    toneB: '#142328',
    liveUrl: 'https://gahtorisudarshansingh.github.io/Bernoulli-s-Theorem-Virtual-Lab/',
    codeUrl: 'https://github.com/gahtorisudarshansingh/Bernoulli-s-Theorem-Virtual-Lab',
  },
  {
    index: '11',
    title: 'VIRTUAL-LAB-BERNOULLI-S-THEOREM',
    category: 'labs',
    meta: 'Physics · Virtual lab · CSS',
    monogram: 'VL',
    toneA: '#2a3440',
    toneB: '#151c23',
    codeUrl: 'https://github.com/gahtorisudarshansingh/VIRTUAL-LAB-BERNOULLI-S-THEOREM',
  },
  {
    index: '12',
    title: 'FM_VIRTUAL_LAB',
    category: 'labs',
    meta: 'Fluid mechanics · Virtual lab · CSS',
    monogram: 'FM',
    toneA: '#2b3c3b',
    toneB: '#142221',
    codeUrl: 'https://github.com/gahtorisudarshansingh/FM_VIRTUAL_LAB',
  },
  {
    index: '13',
    title: 'FM_LAB_PROJECT',
    category: 'labs',
    meta: 'No build published · Repository only',
    monogram: 'FM',
    toneA: '#3e3630',
    toneB: '#211c18',
    codeUrl: 'https://github.com/gahtorisudarshansingh/FM_LAB_PROJECT',
    repoOnly: true,
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'svc-instagram',
    index: '01',
    title: 'Instagram & Social Media Handling',
    hint: 'Strategy + Grid + Community',
    description:
      'Complete monthly handling for brands and creators who want a cohesive feed, consistent Reel publishing, clear captions, and active community management without juggling multiple freelancers.',
    deliverables: [
      'Content calendars',
      'Grid & bio styling',
      'Carousels & Stories',
      'Caption & hashtag SEO',
      'Monthly insights review',
    ],
    briefKey: 'Instagram Handling',
  },
  {
    id: 'svc-pinterest-yt',
    index: '02',
    title: 'Pinterest & YouTube Channel Handling',
    hint: 'Visual SEO + Packaging',
    description:
      'Hands-on account growth across evergreen visual search (Pinterest boards, vertical pins, keyword SEO) and video discovery (YouTube Shorts publishing, channel layout, titles, descriptions, and thumbnail direction).',
    deliverables: [
      'Pinterest board & pin SEO',
      '2:3 vertical pin design',
      'YouTube Shorts workflow',
      'Title & metadata optimization',
      'Playlist & channel branding',
    ],
    briefKey: 'Pinterest & YouTube Handling',
  },
  {
    id: 'svc-video',
    index: '03',
    title: 'Reels & YouTube Shorts Video Editing',
    hint: '9:16 Retention Cuts',
    description:
      'Engaging vertical edits crafted for scroll-stopping retention — sharp 3-second hooks, rhythmic jump cuts, kinetic captions, clean dialogue audio, subtle SFX, and cohesive color grading.',
    deliverables: [
      'Hook-first storytelling',
      'Kinetic captions',
      'Beat-synced transitions',
      'Audio cleanup & SFX',
      'Color grading & covers',
    ],
    briefKey: 'Reels & Shorts Video Editing',
  },
  {
    id: 'svc-web',
    index: '04',
    title: 'Website Development',
    hint: 'Design + Build',
    description:
      'Fast, responsive, accessible websites — from a single conversion landing page to a multi-page brand storefront. I handle the layout, front-end build, SEO foundations, and launch.',
    deliverables: [
      'Responsive builds',
      'Accessibility',
      'Performance tuning',
      'SEO foundations',
      'Deployment & handoff',
    ],
    briefKey: 'Website Development',
  },
  {
    id: 'svc-product',
    index: '05',
    title: 'Product & UI Design',
    hint: 'UX + Interfaces',
    description:
      'Turning complex product ideas into interfaces people can navigate naturally. Structure first, surface second, with reusable UI systems that scale cleanly.',
    deliverables: [
      'User flows',
      'Wireframes',
      'Interface systems',
      'Interactive prototypes',
      'Design QA',
    ],
    briefKey: 'Product & UI Design',
  },
  {
    id: 'svc-decks',
    index: '06',
    title: 'Professional Presentation Design',
    hint: 'Story + Slides',
    description:
      'The deck is not the deliverable — the room is. I build the narrative arc, design sharp slides with clear data visuals, and hand over editable files plus speaker notes.',
    deliverables: [
      'Narrative structuring',
      'Executive slide design',
      'Charts & diagrams',
      'Speaker notes',
      'Editable handoff files',
    ],
    briefKey: 'Presentations',
  },
];

export const ENGAGEMENT_PACKAGES: EngagementPackage[] = [
  {
    id: 'pkg-social',
    index: '01',
    name: 'Monthly Social Media Retainer',
    cadence: 'Ongoing monthly',
    idealFor: 'Brands & creators scaling Instagram, Pinterest, or YouTube',
    highlights: [
      'Channel strategy & monthly content calendar',
      'End-to-end posting across 1–3 platforms',
      'Curated Reels, Carousels, Pins & Shorts packaging',
      'Monthly retention & growth review call',
    ],
    briefServices: ['Instagram Handling', 'Pinterest Handling', 'YouTube Handling'],
  },
  {
    id: 'pkg-video',
    index: '02',
    name: 'Short-Form Video Editing Pack',
    cadence: 'Batch or weekly',
    idealFor: 'Founders, educators & businesses publishing Reels and Shorts',
    highlights: [
      'Hook-first 9:16 vertical cuts (1080×1920 60fps)',
      'Kinetic subtitles, audio cleanup & beat-synced pacing',
      'Consistent color grade + matching cover frames',
      'Fast 48–72 hour turnaround per edit batch',
    ],
    briefServices: ['Reels & Shorts Video Editing'],
  },
  {
    id: 'pkg-web',
    index: '03',
    name: 'Website & Brand Presence Sprint',
    cadence: 'Fixed scope',
    idealFor: 'Businesses launching a website + aligned social launch kit',
    highlights: [
      'Custom responsive website designed & coded end to end',
      'Matching Instagram/Pinterest launch visual templates',
      'Clean SEO foundations & live deployment',
      'Post-launch support & documented handoff',
    ],
    briefServices: ['Website Development', 'Instagram Handling'],
  },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Discover',
    description:
      'We get clear on your audience, platform goals, brand tone, and what real momentum looks like before touching a timeline or line of code.',
  },
  {
    index: '02',
    title: 'Plan & Script',
    description:
      'Content pillars, Reel hooks, Pinterest board keywords, wireframes, or slide narratives—reviewed early so direction stays sharp.',
  },
  {
    index: '03',
    title: 'Design, Edit & Build',
    description:
      'Hands-on execution: tight 9:16 edits, cohesive visual grids, accessible web builds, or executive decks reviewed directly with you.',
  },
  {
    index: '04',
    title: 'Publish & Refine',
    description:
      'Consistent publishing, clean handoffs, and reviewing watch-time or conversion signals so every cycle outperforms the last.',
  },
];

export const BRIEF_SERVICE_OPTIONS = [
  'Instagram Handling',
  'Pinterest Handling',
  'YouTube Handling',
  'Reels & Shorts Video Editing',
  'Website Development',
  'Product & UI Design',
  'Presentations',
] as const;
