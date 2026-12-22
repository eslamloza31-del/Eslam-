export const HERO_CLEAN_PORTRAIT_SRC =
  '/assets/aistudio/797D41BC-4D99-4EB5-88AA-78CF0AF17B67_f24dde78.jpeg';
export const HERO_POSTER_SRC = '/assets/aistudio/IMG_7191_66111481.png';

export const POSTER_VARIANTS = [
  {
    id: 'clean',
    label: 'Clean Portrait',
    src: HERO_CLEAN_PORTRAIT_SRC,
    alt: 'Eslam Essam clean black-and-white portrait with unobstructed facial features',
  },
  {
    id: 'outlined',
    label: 'Outlined Poster',
    src: HERO_POSTER_SRC,
    alt: 'Eslam Essam signature editorial poster with outlined typography overlay',
  },
] as const;

export type PosterVariantId = (typeof POSTER_VARIANTS)[number]['id'];

export const HERO_TITLE_LINES = ['ESLAM', 'ESSAM'] as const;
export const HERO_DISCIPLINE_LINE =
  'DIGITAL MARKETING • FILMMAKER • GRAPHIC DESIGNER';

export const ABOUT_TITLE = 'WHO I AM';
export const ABOUT_ROLE_LABEL = 'Digital Marketing & Creative Technology Specialist';
export const ABOUT_TEXT =
  'I’m Eslam Essam, a multidisciplinary creative professional working across digital marketing, graphic design, branding, photography, filmmaking, web design and UX/UI. I combine creative thinking, visual storytelling and technology to develop meaningful visual and digital experiences.';

export const NAV_ITEMS = [
  { id: 'about', label: 'WHO I AM', href: '#about' },
  { id: 'work', label: 'SELECTED WORK', href: '#work' },
  { id: 'achievements', label: 'ACHIEVEMENTS', href: '#achievements' },
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
] as const;

export const NAV_LINKS = NAV_ITEMS.map((item) => item.label);

export type ProjectFilterId =
  | 'ALL'
  | 'HOSPITALITY'
  | 'VIDEO'
  | 'PLATFORM'
  | 'BRANDING'
  | 'PHOTOGRAPHY'
  | 'DESIGN';

export interface ProjectMediaSlot {
  readonly id: string;
  readonly kind: 'image' | 'video';
  readonly label: string;
  readonly aspect: 'landscape' | 'portrait' | 'square';
}

export interface ProjectCaseStudy {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: string;
  readonly filter: Exclude<ProjectFilterId, 'ALL'>;
  readonly role: string;
  readonly overview: string;
  readonly challenge: string;
  readonly approach: string;
  readonly verifiedResult?: string;
  readonly mediaSlots: readonly ProjectMediaSlot[];
}

export const PROJECT_FILTERS: readonly { id: ProjectFilterId; label: string }[] = [
  { id: 'ALL', label: 'ALL' },
  { id: 'HOSPITALITY', label: 'HOSPITALITY' },
  { id: 'VIDEO', label: 'VIDEO' },
  { id: 'PLATFORM', label: 'DIGITAL PLATFORM' },
  { id: 'BRANDING', label: 'BRANDING' },
  { id: 'PHOTOGRAPHY', label: 'PHOTO & FILM' },
  { id: 'DESIGN', label: 'GRAPHIC DESIGN' },
] as const;

export const SELECTED_PROJECTS: readonly ProjectCaseStudy[] = [
  {
    id: 'ivy-cyrene-hotels',
    code: '01',
    title: 'Ivy Cyrene Hotels',
    category: 'Hospitality Campaign',
    filter: 'HOSPITALITY',
    role: 'Graphic Design, Photography, Videography & Digital Marketing',
    overview:
      'Visual communication, hospitality photography, video production, and digital marketing crafted to elevate guest-facing storytelling across digital touchpoints.',
    challenge:
      'Unifying atmosphere-driven hospitality visuals with structured promotional campaigns while maintaining consistent brand quality across photography, film, and design.',
    approach:
      'Combined on-location visual direction across still photography and motion with cohesive graphic design templates and targeted campaign communication.',
    mediaSlots: [
      {
        id: 'ivy-slot-1',
        kind: 'image',
        label: 'Reserved for Original Hotel Photography',
        aspect: 'landscape',
      },
      {
        id: 'ivy-slot-2',
        kind: 'video',
        label: 'Reserved for Original Property Film / Reel',
        aspect: 'landscape',
      },
      {
        id: 'ivy-slot-3',
        kind: 'image',
        label: 'Reserved for Original Campaign Graphic Design',
        aspect: 'square',
      },
    ],
  },
  {
    id: '11m-video-project',
    code: '02',
    title: '11M+ Video Project',
    category: 'Original Video Production',
    filter: 'VIDEO',
    role: 'Original Video Production, Filming & Editing',
    overview:
      'An original video production conceived, filmed, and edited by Eslam Essam that achieved over 11 million views on YouTube.',
    challenge:
      'Sustaining viewer attention from the opening frame through pacing, framing, sound rhythm, and clear visual storytelling.',
    approach:
      'Directed intentional shot sequencing, tight editorial rhythm, and story-first post-production to maximize organic watchability and share appeal.',
    verifiedResult:
      'Over 11,000,000 YouTube views (channel approx. 41,000 subscribers, as provided).',
    mediaSlots: [
      {
        id: 'video-slot-1',
        kind: 'video',
        label: 'Reserved for Original Master Video / Embed',
        aspect: 'landscape',
      },
      {
        id: 'video-slot-2',
        kind: 'image',
        label: 'Reserved for Behind-the-Scenes / Production Frame',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'adawati',
    code: '03',
    title: 'Adawati',
    category: 'Digital Tools Platform',
    filter: 'PLATFORM',
    role: 'Digital Product Direction, Web & UX/UI',
    overview:
      'A digital tools platform structured around clarity, approachable workflows, and focused utility across desktop and mobile screens.',
    challenge:
      'Organizing multiple practical digital utilities inside a clean, calm interface that keeps navigation immediate and friction-free.',
    approach:
      'Prioritized clear information hierarchy, responsive interface patterns, and streamlined task flows designed for repeat everyday use.',
    mediaSlots: [
      {
        id: 'adawati-slot-1',
        kind: 'image',
        label: 'Reserved for Original Platform Interface Screen',
        aspect: 'landscape',
      },
      {
        id: 'adawati-slot-2',
        kind: 'image',
        label: 'Reserved for Original UX/UI Flow Preview',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'branding-visual-identity',
    code: '04',
    title: 'Branding & Visual Identity',
    category: 'Identity Systems Collection',
    filter: 'BRANDING',
    role: 'Brand Strategy, Art Direction & Graphic Design',
    overview:
      'A curated collection slot for original brand identity projects covering typography, visual language, art direction, and system guidelines.',
    challenge:
      'Translating distinct brand positioning into timeless, adaptable visual systems that remain recognizable across print and digital environments.',
    approach:
      'Built disciplined typographic pairings, restrained color palettes, and modular layout frameworks ready for real-world brand deployment.',
    mediaSlots: [
      {
        id: 'branding-slot-1',
        kind: 'image',
        label: 'Reserved for Original Logo & Identity System',
        aspect: 'landscape',
      },
      {
        id: 'branding-slot-2',
        kind: 'image',
        label: 'Reserved for Original Brand Guidelines Spread',
        aspect: 'square',
      },
    ],
  },
  {
    id: 'photography-filmmaking-collection',
    code: '05',
    title: 'Photography & Filmmaking Collection',
    category: 'Visual Storytelling Archive',
    filter: 'PHOTOGRAPHY',
    role: 'Photography, Videography & Post-Production',
    overview:
      'Dedicated gallery space for original monochrome and color photography, visual portraits, and cinematic short-form productions.',
    challenge:
      'Conveying mood, texture, and authentic human presence through deliberate lighting, framing, and post-production restraint.',
    approach:
      'Applied film-inspired contrast, disciplined composition, and clean narrative editing across still frames and moving sequences.',
    mediaSlots: [
      {
        id: 'photo-slot-1',
        kind: 'image',
        label: 'Reserved for Original Still Photography',
        aspect: 'portrait',
      },
      {
        id: 'photo-slot-2',
        kind: 'video',
        label: 'Reserved for Original Showreel / Film Excerpt',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'graphic-design-collection',
    code: '06',
    title: 'Graphic Design Collection',
    category: 'Editorial & Visual Design Archive',
    filter: 'DESIGN',
    role: 'Graphic Design & Visual Systems',
    overview:
      'An organized archive for original posters, social campaign visuals, editorial layouts, and typographic compositions.',
    challenge:
      'Balancing bold visual impact with readability, hierarchy, and clean composition across diverse formats and aspect ratios.',
    approach:
      'Paired brutalist editorial typography with deliberate negative space and crisp grid systems tailored to each communication goal.',
    mediaSlots: [
      {
        id: 'design-slot-1',
        kind: 'image',
        label: 'Reserved for Original Poster / Editorial Artwork',
        aspect: 'portrait',
      },
      {
        id: 'design-slot-2',
        kind: 'image',
        label: 'Reserved for Original Campaign Visual Set',
        aspect: 'square',
      },
    ],
  },
] as const;

export interface AchievementItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly context: string;
  readonly editableNote: string;
}

/**
 * Editable achievement milestones — update values here as verified figures change.
 * Only user-provided figures are listed; no links or additional metrics are invented.
 */
export const EDITABLE_ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    id: 'youtube-views',
    value: '11M+',
    label: 'YouTube Video Views',
    context:
      'Single original video produced, filmed, and edited by Eslam Essam surpassing 11 million views on YouTube.',
    editableNote: 'Editable figure · User-provided milestone',
  },
  {
    id: 'youtube-subscribers',
    value: '~41K',
    label: 'YouTube Subscribers',
    context:
      'Channel audience of approximately 41,000 subscribers, based on figures provided directly by Eslam Essam.',
    editableNote: 'Editable figure · Approximate count',
  },
] as const;

export const SOCIAL_REACH_DATA = {
  instagram: {
    platform: 'Instagram',
    handle: '@eslamessssam',
    profileUrl: 'https://www.instagram.com/eslamessssam/',
    metric: {
      target: 103,
      prefix: '',
      suffix: 'K+',
      label: 'Single Instagram Reel Views',
      accuracyNote:
        'Approximately 103,000 views on ONE Instagram Reel — not total account views.',
    },
    editableNote: 'Editable figure · Single Reel milestone',
  },
  youtube: {
    platform: 'YouTube',
    handle: 'YouTube Channel',
    // Set this URL when Eslam Essam provides the official YouTube channel link.
    profileUrl: '',
    metrics: [
      {
        id: 'yt-video-views',
        target: 11,
        prefix: '',
        suffix: 'M+',
        label: 'Single Video Views',
        context:
          'One original video produced, filmed, and edited by Eslam Essam achieving over 11 million views.',
      },
      {
        id: 'yt-subscribers',
        target: 41,
        prefix: '~',
        suffix: 'K',
        label: 'Channel Subscribers',
        context:
          'Approximately 41,000 subscribers, based on figures provided directly by Eslam Essam.',
      },
    ],
    editableNote: 'Editable figures & channel URL pending',
  },
} as const;

export const WHATSAPP_CONTACT = {
  displayPhone: '01146912822',
  url: 'https://wa.me/201146912822',
  heading: 'LET’S WORK TOGETHER',
  buttonLabel: 'LET’S TALK ON WHATSAPP',
} as const;

export interface ServiceItem {
  readonly code: string;
  readonly title: string;
  readonly summary: string;
}

export const SERVICE_ITEMS: readonly ServiceItem[] = [
  {
    code: '01',
    title: 'Digital Marketing',
    summary:
      'Structured campaign direction, audience positioning, and creative strategy built for clear digital reach.',
  },
  {
    code: '02',
    title: 'Graphic Design',
    summary:
      'Editorial compositions, campaign visuals, posters, and print-ready assets guided by typographic discipline.',
  },
  {
    code: '03',
    title: 'Branding',
    summary:
      'Cohesive visual identity systems, tone direction, and art guidelines designed for long-term consistency.',
  },
  {
    code: '04',
    title: 'Photography',
    summary:
      'Editorial, portrait, and commercial photography focused on natural lighting, texture, and authenticity.',
  },
  {
    code: '05',
    title: 'Videography & Filmmaking',
    summary:
      'Concept development, camera direction, filming, and narrative editing for high-retention visual stories.',
  },
  {
    code: '06',
    title: 'Web Design',
    summary:
      'Modern responsive websites balancing sculptural visual presence with fast performance on desktop and mobile.',
  },
  {
    code: '07',
    title: 'UX/UI Design',
    summary:
      'Clear information architecture, thoughtful interaction flows, and refined interface systems for digital products.',
  },
  {
    code: '08',
    title: 'Creative Content Production',
    summary:
      'End-to-end visual production aligning story, design, motion, and distribution strategy under one direction.',
  },
] as const;

export function filterProjects(
  projects: readonly ProjectCaseStudy[],
  filter: ProjectFilterId,
): readonly ProjectCaseStudy[] {
  if (filter === 'ALL') return projects;
  return projects.filter((project) => project.filter === filter);
}

export function getMenuLinkTransitionDelay(index: number, isOpen: boolean): string {
  return isOpen ? `${80 + index * 50}ms` : '0ms';
}

export function validateContactForm(input: {
  name: string;
  email: string;
  message: string;
}): string {
  if (!input.name.trim()) {
    return 'Please enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.email.trim())) {
    return 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 10) {
    return 'Please include a short message (at least 10 characters).';
  }
  return '';
}
