import {
  ABOUT_ROLE_LABEL,
  ABOUT_TEXT,
  BRANDING_PROJECT_IMAGES,
  EDUCATION_TRAINING_ITEMS,
  EMAIL_CONTACT,
  EXPERIENCE_ITEMS,
  FLYER_DESIGN_CATEGORIES,
  FLYER_DESIGN_ITEMS,
  GRAPHIC_DESIGN_CATEGORIES,
  GRAPHIC_DESIGN_POSTERS,
  INSTAGRAM_CONTACT,
  LANGUAGE_ITEMS,
  LOGO_DESIGN_ITEMS,
  MENU_DESIGN_ITEMS,
  SELECTED_PROJECTS,
  SKILLS_LIST,
  SOCIAL_REACH_DATA,
  UX_UI_CASE_STUDY,
  UX_UI_CATEGORIES,
  UX_UI_PROJECTS,
  WHATSAPP_CONTACT,
} from './landingData.ts';
import { TRANSLATIONS } from './translations.ts';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface PortfolioBrandSwatch {
  hex: string;
  name: LocalizedText;
}

export interface PortfolioBrandingImage {
  id: string;
  code: string;
  src: string;
  alt: LocalizedText;
  title?: LocalizedText;
  overview?: LocalizedText;
  challenge?: LocalizedText;
  solution?: LocalizedText;
  palette?: PortfolioBrandSwatch[];
  applications?: LocalizedText;
  scope?: LocalizedText;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface PortfolioBranding {
  eyebrow: LocalizedText;
  sectionTitle: LocalizedText;
  projectTitle: LocalizedText;
  projectDescription: LocalizedText;
  images: PortfolioBrandingImage[];
}

export interface PortfolioAbout {
  roleLabel: LocalizedText;
  bio: LocalizedText;
}

export interface PortfolioVideoItem {
  id: string;
  code: string;
  title: LocalizedText;
  src: string;
  fallbackSrc?: string;
  poster?: string;
  duration?: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface PortfolioProjectRecord {
  id: string;
  code: string;
  title: LocalizedText;
  category: LocalizedText;
  role?: LocalizedText;
  overview?: LocalizedText;
  verifiedResult?: LocalizedText;
  videos?: PortfolioVideoItem[];
}

export interface PortfolioReach {
  instagramHandle: string;
  instagramUrl: string;
  instagramReelTarget: number;
  instagramReelAccuracy: LocalizedText;
  youtubeUrl: string;
  youtubeViewsTarget: number;
  youtubeViewsContext: LocalizedText;
  youtubeSubsTarget: number;
  youtubeSubsContext: LocalizedText;
}

export interface PortfolioExperienceRecord {
  code: string;
  organization: LocalizedText;
  location?: LocalizedText;
  period: LocalizedText;
  role?: LocalizedText;
  summary?: LocalizedText;
}

export interface PortfolioEducationRecord {
  code: string;
  title: LocalizedText;
  institution?: LocalizedText;
}

export interface PortfolioLanguageRecord {
  code: string;
  language: LocalizedText;
  proficiency: LocalizedText;
}

export interface PortfolioContact {
  displayPhone: string;
  whatsappUrl: string;
  emailAddress: string;
  instagramHandle: string;
  instagramUrl: string;
}

export interface PortfolioUxSlide {
  id: string;
  code: string;
  src: string;
  title: LocalizedText;
}

export interface PortfolioUxCategory {
  id: string;
  code: string;
  title: LocalizedText;
}

export interface PortfolioUxProject {
  id: string;
  code: string;
  categoryId: string;
  src: string;
  aspect: 'portrait' | 'landscape' | 'square';
  title: LocalizedText;
  description: LocalizedText;
  alt: LocalizedText;
}

export interface PortfolioUxCaseStudy {
  eyebrow: LocalizedText;
  sectionTitle: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  pdfUrl: string;
  slides: PortfolioUxSlide[];
  categories?: PortfolioUxCategory[];
  projects?: PortfolioUxProject[];
}

export interface PortfolioGraphicDesignCategory {
  id: string;
  code: string;
  title: LocalizedText;
}

export interface PortfolioGraphicDesignPoster {
  id: string;
  code: string;
  categoryId: string;
  src: string;
  aspect: 'portrait' | 'landscape' | 'square';
  title: LocalizedText;
  description: LocalizedText;
  alt: LocalizedText;
}

export interface PortfolioGraphicDesign {
  eyebrow: LocalizedText;
  sectionTitle: LocalizedText;
  categories: PortfolioGraphicDesignCategory[];
  posters: PortfolioGraphicDesignPoster[];
}

export interface PortfolioLogoDesignItem {
  id: string;
  code: string;
  src: string;
  aspect: 'portrait' | 'landscape' | 'square';
  title: LocalizedText;
  description: LocalizedText;
  alt: LocalizedText;
}

export interface PortfolioLogoDesign {
  eyebrow: LocalizedText;
  sectionTitle: LocalizedText;
  logos: PortfolioLogoDesignItem[];
}

export interface PortfolioMenuDesignItem {
  id: string;
  code: string;
  src: string;
  aspect: 'portrait' | 'landscape' | 'square';
  title: LocalizedText;
  description: LocalizedText;
  alt: LocalizedText;
}

export interface PortfolioMenuDesign {
  eyebrow: LocalizedText;
  sectionTitle: LocalizedText;
  menus: PortfolioMenuDesignItem[];
}

export interface PortfolioFlyerDesignCategory {
  id: string;
  code: string;
  title: LocalizedText;
}

export interface PortfolioFlyerDesignItem {
  id: string;
  code: string;
  categoryId: string;
  src: string;
  aspect: 'portrait' | 'landscape' | 'square';
  title: LocalizedText;
  description: LocalizedText;
  alt: LocalizedText;
}

export interface PortfolioFlyerDesign {
  eyebrow: LocalizedText;
  sectionTitle: LocalizedText;
  categories: PortfolioFlyerDesignCategory[];
  flyers: PortfolioFlyerDesignItem[];
}

export interface PortfolioState {
  branding: PortfolioBranding;
  about: PortfolioAbout;
  projects: PortfolioProjectRecord[];
  reach: PortfolioReach;
  experience: PortfolioExperienceRecord[];
  skills: string[];
  education: PortfolioEducationRecord[];
  languages: PortfolioLanguageRecord[];
  contact: PortfolioContact;
  graphicDesign?: PortfolioGraphicDesign;
  logoDesign?: PortfolioLogoDesign;
  menuDesign?: PortfolioMenuDesign;
  flyerDesign?: PortfolioFlyerDesign;
  uxCaseStudy?: PortfolioUxCaseStudy;
  updatedAt: string;
}

export const MAX_TEXT_LENGTH = 2000;
export const MAX_SHORT_TEXT_LENGTH = 240;
export const MAX_LIST_ITEMS = 40;

export function createDefaultPortfolioState(): PortfolioState {
  const en = TRANSLATIONS.en;
  const ar = TRANSLATIONS.ar;

  return {
    branding: {
      eyebrow: {
        en: en.work.brandingShowcase.eyebrow,
        ar: ar.work.brandingShowcase.eyebrow,
      },
      sectionTitle: {
        en: en.work.brandingShowcase.sectionTitle,
        ar: ar.work.brandingShowcase.sectionTitle,
      },
      projectTitle: {
        en: en.work.brandingShowcase.projectTitle,
        ar: ar.work.brandingShowcase.projectTitle,
      },
      projectDescription: {
        en: en.work.brandingShowcase.projectDescription,
        ar: ar.work.brandingShowcase.projectDescription,
      },
      images: BRANDING_PROJECT_IMAGES.map((img, idx) => {
        const entry: PortfolioBrandingImage = {
          id: img.id,
          code: img.code,
          src: img.src,
          alt: {
            en: en.work.brandingShowcase.imageAlts[idx] ?? img.alt,
            ar: ar.work.brandingShowcase.imageAlts[idx] ?? img.alt,
          },
        };
        if ('title' in img && img.title) {
          entry.title = { en: img.title.en, ar: img.title.ar };
        }
        if ('overview' in img && img.overview) {
          entry.overview = { en: img.overview.en, ar: img.overview.ar };
        }
        if ('challenge' in img && img.challenge) {
          entry.challenge = { en: img.challenge.en, ar: img.challenge.ar };
        }
        if ('solution' in img && img.solution) {
          entry.solution = { en: img.solution.en, ar: img.solution.ar };
        }
        if ('palette' in img && img.palette) {
          entry.palette = img.palette.map((sw) => ({
            hex: sw.hex,
            name: { en: sw.name.en, ar: sw.name.ar },
          }));
        }
        if ('applications' in img && img.applications) {
          entry.applications = { en: img.applications.en, ar: img.applications.ar };
        }
        if ('scope' in img && img.scope) {
          entry.scope = { en: img.scope.en, ar: img.scope.ar };
        }
        if ('aspect' in img && img.aspect) {
          entry.aspect = img.aspect;
        }
        return entry;
      }),
    },
    about: {
      roleLabel: { en: ABOUT_ROLE_LABEL, ar: ar.about.roleLabel },
      bio: { en: ABOUT_TEXT, ar: ar.about.bio },
    },
    projects: SELECTED_PROJECTS.map((project) => {
      const enProj = en.work.projects[project.id];
      const arProj = ar.work.projects[project.id];
      const record: PortfolioProjectRecord = {
        id: project.id,
        code: project.code,
        title: {
          en: enProj?.title ?? project.title,
          ar: arProj?.title ?? project.title,
        },
        category: {
          en: enProj?.category ?? project.category,
          ar: arProj?.category ?? project.category,
        },
      };
      if (enProj?.role || arProj?.role || project.role) {
        record.role = {
          en: enProj?.role ?? project.role ?? '',
          ar: arProj?.role ?? project.role ?? '',
        };
      }
      if (enProj?.overview || arProj?.overview || project.overview) {
        record.overview = {
          en: enProj?.overview ?? project.overview ?? '',
          ar: arProj?.overview ?? project.overview ?? '',
        };
      }
      if (enProj?.verifiedResult || arProj?.verifiedResult || project.verifiedResult) {
        record.verifiedResult = {
          en: enProj?.verifiedResult ?? project.verifiedResult ?? '',
          ar: arProj?.verifiedResult ?? project.verifiedResult ?? '',
        };
      }
      const seededVideos = project.mediaSlots
        .filter((slot) => slot.kind === 'video' && Boolean(slot.src))
        .map((slot, vIdx) => ({
          id: slot.id,
          code: String(vIdx + 1).padStart(2, '0'),
          title: {
            en: slot.label,
            ar: slot.label,
          },
          src: slot.src as string,
          ...(slot.fallbackSrc ? { fallbackSrc: slot.fallbackSrc } : {}),
          ...(slot.poster ? { poster: slot.poster } : {}),
          ...(slot.duration ? { duration: slot.duration } : {}),
          ...(slot.aspect ? { aspect: slot.aspect } : {}),
        }));
      if (seededVideos.length > 0) {
        record.videos = seededVideos;
      }
      return record;
    }),
    reach: {
      instagramHandle: SOCIAL_REACH_DATA.instagram.handle,
      instagramUrl: SOCIAL_REACH_DATA.instagram.profileUrl,
      instagramReelTarget: SOCIAL_REACH_DATA.instagram.metric.target,
      instagramReelAccuracy: {
        en: en.achievements.instagramAccuracy,
        ar: ar.achievements.instagramAccuracy,
      },
      youtubeUrl: SOCIAL_REACH_DATA.youtube.profileUrl,
      youtubeViewsTarget: SOCIAL_REACH_DATA.youtube.metrics[0].target,
      youtubeViewsContext: {
        en: en.achievements.youtubeViewsContext,
        ar: ar.achievements.youtubeViewsContext,
      },
      youtubeSubsTarget: SOCIAL_REACH_DATA.youtube.metrics[1].target,
      youtubeSubsContext: {
        en: en.achievements.youtubeSubsContext,
        ar: ar.achievements.youtubeSubsContext,
      },
    },
    experience: EXPERIENCE_ITEMS.map((item) => {
      const enExp = en.experience.items[item.code];
      const arExp = ar.experience.items[item.code];
      const record: PortfolioExperienceRecord = {
        code: item.code,
        organization: {
          en: enExp?.organization ?? item.organization,
          ar: arExp?.organization ?? item.organization,
        },
        period: {
          en: enExp?.period ?? item.period,
          ar: arExp?.period ?? item.period,
        },
      };
      if (enExp?.location || arExp?.location || item.location) {
        record.location = {
          en: enExp?.location ?? item.location ?? '',
          ar: arExp?.location ?? item.location ?? '',
        };
      }
      if (enExp?.role || arExp?.role || item.role) {
        record.role = {
          en: enExp?.role ?? item.role ?? '',
          ar: arExp?.role ?? item.role ?? '',
        };
      }
      if (enExp?.summary || arExp?.summary || item.summary) {
        record.summary = {
          en: enExp?.summary ?? item.summary ?? '',
          ar: arExp?.summary ?? item.summary ?? '',
        };
      }
      return record;
    }),
    skills: [...SKILLS_LIST],
    education: EDUCATION_TRAINING_ITEMS.map((item) => {
      const enEdu = en.education.items[item.code];
      const arEdu = ar.education.items[item.code];
      const record: PortfolioEducationRecord = {
        code: item.code,
        title: {
          en: enEdu?.title ?? item.title,
          ar: arEdu?.title ?? item.title,
        },
      };
      if (enEdu?.institution || arEdu?.institution || item.institution) {
        record.institution = {
          en: enEdu?.institution ?? item.institution ?? '',
          ar: arEdu?.institution ?? item.institution ?? '',
        };
      }
      return record;
    }),
    languages: LANGUAGE_ITEMS.map((item) => {
      const enLang = en.languages.items[item.code];
      const arLang = ar.languages.items[item.code];
      return {
        code: item.code,
        language: {
          en: enLang?.language ?? item.language,
          ar: arLang?.language ?? item.language,
        },
        proficiency: {
          en: enLang?.proficiency ?? item.proficiency,
          ar: arLang?.proficiency ?? item.proficiency,
        },
      };
    }),
    contact: {
      displayPhone: WHATSAPP_CONTACT.displayPhone,
      whatsappUrl: WHATSAPP_CONTACT.url,
      emailAddress: EMAIL_CONTACT.address,
      instagramHandle: INSTAGRAM_CONTACT.handle,
      instagramUrl: INSTAGRAM_CONTACT.url,
    },
    graphicDesign: {
      eyebrow: {
        en: en.work.graphicDesignShowcase.eyebrow,
        ar: ar.work.graphicDesignShowcase.eyebrow,
      },
      sectionTitle: {
        en: en.work.graphicDesignShowcase.sectionTitle,
        ar: ar.work.graphicDesignShowcase.sectionTitle,
      },
      categories: GRAPHIC_DESIGN_CATEGORIES.map((cat) => ({
        id: cat.id,
        code: cat.code,
        title: { en: cat.title.en, ar: cat.title.ar },
      })),
      posters: GRAPHIC_DESIGN_POSTERS.map((poster) => ({
        id: poster.id,
        code: poster.code,
        categoryId: poster.categoryId,
        src: poster.src,
        aspect: poster.aspect,
        title: { en: poster.title.en, ar: poster.title.ar },
        description: { en: poster.description.en, ar: poster.description.ar },
        alt: { en: poster.alt.en, ar: poster.alt.ar },
      })),
    },
    logoDesign: {
      eyebrow: {
        en: en.work.logoDesignShowcase.eyebrow,
        ar: ar.work.logoDesignShowcase.eyebrow,
      },
      sectionTitle: {
        en: en.work.logoDesignShowcase.sectionTitle,
        ar: ar.work.logoDesignShowcase.sectionTitle,
      },
      logos: LOGO_DESIGN_ITEMS.map((logo) => ({
        id: logo.id,
        code: logo.code,
        src: logo.src,
        aspect: logo.aspect,
        title: { en: logo.title.en, ar: logo.title.ar },
        description: { en: logo.description.en, ar: logo.description.ar },
        alt: { en: logo.alt.en, ar: logo.alt.ar },
      })),
    },
    menuDesign: {
      eyebrow: {
        en: en.work.menuDesignShowcase.eyebrow,
        ar: ar.work.menuDesignShowcase.eyebrow,
      },
      sectionTitle: {
        en: en.work.menuDesignShowcase.sectionTitle,
        ar: ar.work.menuDesignShowcase.sectionTitle,
      },
      menus: MENU_DESIGN_ITEMS.map((menu) => ({
        id: menu.id,
        code: menu.code,
        src: menu.src,
        aspect: menu.aspect,
        title: { en: menu.title.en, ar: menu.title.ar },
        description: { en: menu.description.en, ar: menu.description.ar },
        alt: { en: menu.alt.en, ar: menu.alt.ar },
      })),
    },
    flyerDesign: {
      eyebrow: {
        en: en.work.flyerDesignShowcase.eyebrow,
        ar: ar.work.flyerDesignShowcase.eyebrow,
      },
      sectionTitle: {
        en: en.work.flyerDesignShowcase.sectionTitle,
        ar: ar.work.flyerDesignShowcase.sectionTitle,
      },
      categories: FLYER_DESIGN_CATEGORIES.map((cat) => ({
        id: cat.id,
        code: cat.code,
        title: { en: cat.title.en, ar: cat.title.ar },
      })),
      flyers: FLYER_DESIGN_ITEMS.map((flyer) => ({
        id: flyer.id,
        code: flyer.code,
        categoryId: flyer.categoryId,
        src: flyer.src,
        aspect: flyer.aspect,
        title: { en: flyer.title.en, ar: flyer.title.ar },
        description: { en: flyer.description.en, ar: flyer.description.ar },
        alt: { en: flyer.alt.en, ar: flyer.alt.ar },
      })),
    },
    uxCaseStudy: {
      eyebrow: {
        en: en.work.uxShowcase.eyebrow,
        ar: ar.work.uxShowcase.eyebrow,
      },
      sectionTitle: {
        en: en.work.uxShowcase.sectionTitle,
        ar: ar.work.uxShowcase.sectionTitle,
      },
      subtitle: {
        en: en.work.uxShowcase.subtitle,
        ar: ar.work.uxShowcase.subtitle,
      },
      description: {
        en: en.work.uxShowcase.description,
        ar: ar.work.uxShowcase.description,
      },
      pdfUrl: UX_UI_CASE_STUDY.pdfUrl,
      slides: UX_UI_CASE_STUDY.slides.map((slide) => ({
        id: slide.id,
        code: slide.code,
        src: slide.src,
        title: {
          en: slide.enTitle,
          ar: slide.arTitle,
        },
      })),
      categories: UX_UI_CATEGORIES.map((cat) => ({
        id: cat.id,
        code: cat.code,
        title: { en: cat.title.en, ar: cat.title.ar },
      })),
      projects: UX_UI_PROJECTS.map((proj) => ({
        id: proj.id,
        code: proj.code,
        categoryId: proj.categoryId,
        src: proj.src,
        aspect: proj.aspect,
        title: { en: proj.title.en, ar: proj.title.ar },
        description: { en: proj.description.en, ar: proj.description.ar },
        alt: { en: proj.alt.en, ar: proj.alt.ar },
      })),
    },
    updatedAt: new Date(0).toISOString(),
  };
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateSafeUrl(raw: string, allowEmpty = false): boolean {
  const trimmed = raw.trim();
  if (trimmed === '') return allowEmpty;
  if (trimmed.length > 500) return false;
  if (trimmed.startsWith('/assets/')) {
    return !trimmed.includes('..') && !trimmed.includes('\\');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function readString(
  value: unknown,
  field: string,
  maxLength = MAX_SHORT_TEXT_LENGTH,
  allowEmpty = true,
): { ok: true; value: string } | { ok: false; error: string } {
  if (typeof value !== 'string') {
    return { ok: false, error: `Invalid string for ${field}` };
  }
  const trimmed = value.trim();
  if (!allowEmpty && trimmed.length === 0) {
    return { ok: false, error: `${field} cannot be empty` };
  }
  if (trimmed.length > maxLength) {
    return { ok: false, error: `${field} exceeds maximum length` };
  }
  return { ok: true, value: trimmed };
}

function readLocalized(
  value: unknown,
  field: string,
  maxLength = MAX_SHORT_TEXT_LENGTH,
  allowEmpty = true,
): { ok: true; value: LocalizedText } | { ok: false; error: string } {
  if (!isPlainObject(value)) {
    return { ok: false, error: `Invalid localized text for ${field}` };
  }
  const enRes = readString(value.en, `${field}.en`, maxLength, allowEmpty);
  if (!enRes.ok) return enRes;
  const arRes = readString(value.ar, `${field}.ar`, maxLength, allowEmpty);
  if (!arRes.ok) return arRes;
  return { ok: true, value: { en: enRes.value, ar: arRes.value } };
}

function readNonNegativeInt(
  value: unknown,
  field: string,
  max = 100000,
): { ok: true; value: number } | { ok: false; error: string } {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > max) {
    return { ok: false, error: `Invalid number for ${field}` };
  }
  return { ok: true, value: Math.round(value) };
}

export function validatePortfolioUpdate(
  raw: unknown,
): { ok: true; data: PortfolioState } | { ok: false; error: string } {
  if (!isPlainObject(raw)) {
    return { ok: false, error: 'Payload must be an object' };
  }

  // Branding
  if (!isPlainObject(raw.branding)) return { ok: false, error: 'Missing branding section' };
  const bEyebrow = readLocalized(raw.branding.eyebrow, 'branding.eyebrow');
  if (!bEyebrow.ok) return bEyebrow;
  const bSectionTitle = readLocalized(raw.branding.sectionTitle, 'branding.sectionTitle', 160, false);
  if (!bSectionTitle.ok) return bSectionTitle;
  const bProjTitle = readLocalized(raw.branding.projectTitle, 'branding.projectTitle', 160);
  if (!bProjTitle.ok) return bProjTitle;
  const bProjDesc = readLocalized(raw.branding.projectDescription, 'branding.projectDescription', 600);
  if (!bProjDesc.ok) return bProjDesc;

  if (!Array.isArray(raw.branding.images) || raw.branding.images.length === 0 || raw.branding.images.length > 24) {
    return { ok: false, error: 'Invalid branding.images list' };
  }
  const images: PortfolioBrandingImage[] = [];
  for (let i = 0; i < raw.branding.images.length; i++) {
    const img = raw.branding.images[i];
    if (!isPlainObject(img)) return { ok: false, error: `Invalid branding image ${i}` };
    const id = readString(img.id, `branding.images[${i}].id`, 80, false);
    if (!id.ok) return id;
    const code = readString(img.code, `branding.images[${i}].code`, 16, false);
    if (!code.ok) return code;
    const src = readString(img.src, `branding.images[${i}].src`, 500, false);
    if (!src.ok) return src;
    if (!validateSafeUrl(src.value, false)) {
      return { ok: false, error: `Unsafe URL in branding.images[${i}].src` };
    }
    const alt = readLocalized(img.alt, `branding.images[${i}].alt`, 300);
    if (!alt.ok) return alt;
    const item: PortfolioBrandingImage = {
      id: id.value,
      code: code.value,
      src: src.value,
      alt: alt.value,
    };
    if (img.title !== undefined) {
      const title = readLocalized(img.title, `branding.images[${i}].title`, 180);
      if (!title.ok) return title;
      if (title.value.en || title.value.ar) item.title = title.value;
    }
    if (img.overview !== undefined) {
      const overview = readLocalized(img.overview, `branding.images[${i}].overview`, 600);
      if (!overview.ok) return overview;
      if (overview.value.en || overview.value.ar) item.overview = overview.value;
    }
    if (img.challenge !== undefined) {
      const challenge = readLocalized(img.challenge, `branding.images[${i}].challenge`, 600);
      if (!challenge.ok) return challenge;
      if (challenge.value.en || challenge.value.ar) item.challenge = challenge.value;
    }
    if (img.solution !== undefined) {
      const solution = readLocalized(img.solution, `branding.images[${i}].solution`, 600);
      if (!solution.ok) return solution;
      if (solution.value.en || solution.value.ar) item.solution = solution.value;
    }
    if (img.palette !== undefined) {
      if (!Array.isArray(img.palette) || img.palette.length > 12) {
        return { ok: false, error: `Invalid palette in branding.images[${i}].palette` };
      }
      const swatches: PortfolioBrandSwatch[] = [];
      for (let s = 0; s < img.palette.length; s++) {
        const sw = img.palette[s];
        if (!isPlainObject(sw)) {
          return { ok: false, error: `Invalid swatch ${s} in branding.images[${i}].palette` };
        }
        const hex = readString(sw.hex, `branding.images[${i}].palette[${s}].hex`, 16, false);
        if (!hex.ok) return hex;
        if (!/^#[0-9A-Fa-f]{6}$/.test(hex.value)) {
          return { ok: false, error: `Invalid hex color in branding.images[${i}].palette[${s}].hex` };
        }
        const name = readLocalized(sw.name, `branding.images[${i}].palette[${s}].name`, 80, false);
        if (!name.ok) return name;
        swatches.push({ hex: hex.value.toUpperCase(), name: name.value });
      }
      if (swatches.length > 0) item.palette = swatches;
    }
    if (img.applications !== undefined) {
      const applications = readLocalized(img.applications, `branding.images[${i}].applications`, 400);
      if (!applications.ok) return applications;
      if (applications.value.en || applications.value.ar) item.applications = applications.value;
    }
    if (img.scope !== undefined) {
      const scope = readLocalized(img.scope, `branding.images[${i}].scope`, 240);
      if (!scope.ok) return scope;
      if (scope.value.en || scope.value.ar) item.scope = scope.value;
    }
    if (img.aspect !== undefined) {
      if (img.aspect !== 'landscape' && img.aspect !== 'portrait' && img.aspect !== 'square') {
        return { ok: false, error: `Invalid aspect in branding.images[${i}].aspect` };
      }
      item.aspect = img.aspect;
    }
    images.push(item);
  }

  // About
  if (!isPlainObject(raw.about)) return { ok: false, error: 'Missing about section' };
  const aboutRole = readLocalized(raw.about.roleLabel, 'about.roleLabel', 200, false);
  if (!aboutRole.ok) return aboutRole;
  const aboutBio = readLocalized(raw.about.bio, 'about.bio', MAX_TEXT_LENGTH, false);
  if (!aboutBio.ok) return aboutBio;

  // Projects
  if (!Array.isArray(raw.projects) || raw.projects.length > MAX_LIST_ITEMS) {
    return { ok: false, error: 'Invalid projects list' };
  }
  const projects: PortfolioProjectRecord[] = [];
  for (let i = 0; i < raw.projects.length; i++) {
    const p = raw.projects[i];
    if (!isPlainObject(p)) return { ok: false, error: `Invalid project ${i}` };
    const id = readString(p.id, `projects[${i}].id`, 80, false);
    if (!id.ok) return id;
    const code = readString(p.code, `projects[${i}].code`, 16, false);
    if (!code.ok) return code;
    const title = readLocalized(p.title, `projects[${i}].title`, 180, false);
    if (!title.ok) return title;
    const category = readLocalized(p.category, `projects[${i}].category`, 180, false);
    if (!category.ok) return category;
    const rec: PortfolioProjectRecord = {
      id: id.value,
      code: code.value,
      title: title.value,
      category: category.value,
    };
    if (p.role !== undefined) {
      const role = readLocalized(p.role, `projects[${i}].role`, 400);
      if (!role.ok) return role;
      if (role.value.en || role.value.ar) rec.role = role.value;
    }
    if (p.overview !== undefined) {
      const ov = readLocalized(p.overview, `projects[${i}].overview`, MAX_TEXT_LENGTH);
      if (!ov.ok) return ov;
      if (ov.value.en || ov.value.ar) rec.overview = ov.value;
    }
    if (p.verifiedResult !== undefined) {
      const vr = readLocalized(p.verifiedResult, `projects[${i}].verifiedResult`, 400);
      if (!vr.ok) return vr;
      if (vr.value.en || vr.value.ar) rec.verifiedResult = vr.value;
    }
    if (p.videos !== undefined) {
      if (!Array.isArray(p.videos) || p.videos.length > 20) {
        return { ok: false, error: `Invalid videos list in projects[${i}]` };
      }
      const videos: PortfolioVideoItem[] = [];
      for (let v = 0; v < p.videos.length; v++) {
        const vid = p.videos[v];
        if (!isPlainObject(vid)) return { ok: false, error: `Invalid video ${v} in projects[${i}]` };
        const vidId = readString(vid.id, `projects[${i}].videos[${v}].id`, 80, false);
        if (!vidId.ok) return vidId;
        const vidCode = readString(vid.code, `projects[${i}].videos[${v}].code`, 16, false);
        if (!vidCode.ok) return vidCode;
        const vidTitle = readLocalized(vid.title, `projects[${i}].videos[${v}].title`, 200);
        if (!vidTitle.ok) return vidTitle;
        const vidSrc = readString(vid.src, `projects[${i}].videos[${v}].src`, 500, false);
        if (!vidSrc.ok) return vidSrc;
        if (!validateSafeUrl(vidSrc.value, false)) {
          return { ok: false, error: `Unsafe video URL in projects[${i}].videos[${v}].src` };
        }
        const vidItem: PortfolioVideoItem = {
          id: vidId.value,
          code: vidCode.value,
          title: vidTitle.value,
          src: vidSrc.value,
        };
        if (vid.fallbackSrc !== undefined) {
          const fb = readString(vid.fallbackSrc, `projects[${i}].videos[${v}].fallbackSrc`, 500, true);
          if (!fb.ok) return fb;
          if (fb.value) {
            if (!validateSafeUrl(fb.value, false)) {
              return { ok: false, error: `Unsafe fallback URL in projects[${i}].videos[${v}].fallbackSrc` };
            }
            vidItem.fallbackSrc = fb.value;
          }
        }
        if (vid.poster !== undefined) {
          const poster = readString(vid.poster, `projects[${i}].videos[${v}].poster`, 500, true);
          if (!poster.ok) return poster;
          if (poster.value) {
            if (!validateSafeUrl(poster.value, false)) {
              return { ok: false, error: `Unsafe poster URL in projects[${i}].videos[${v}].poster` };
            }
            vidItem.poster = poster.value;
          }
        }
        if (vid.duration !== undefined) {
          const dur = readString(vid.duration, `projects[${i}].videos[${v}].duration`, 24, true);
          if (!dur.ok) return dur;
          if (dur.value) vidItem.duration = dur.value;
        }
        if (vid.aspect !== undefined) {
          if (vid.aspect !== 'landscape' && vid.aspect !== 'portrait' && vid.aspect !== 'square') {
            return { ok: false, error: `Invalid aspect in projects[${i}].videos[${v}].aspect` };
          }
          vidItem.aspect = vid.aspect;
        }
        videos.push(vidItem);
      }
      if (videos.length > 0) rec.videos = videos;
    }
    projects.push(rec);
  }

  // Reach
  if (!isPlainObject(raw.reach)) return { ok: false, error: 'Missing reach section' };
  const igHandle = readString(raw.reach.instagramHandle, 'reach.instagramHandle', 100, false);
  if (!igHandle.ok) return igHandle;
  const igUrl = readString(raw.reach.instagramUrl, 'reach.instagramUrl', 500, true);
  if (!igUrl.ok) return igUrl;
  if (!validateSafeUrl(igUrl.value, true)) return { ok: false, error: 'Unsafe Instagram URL' };
  const igTarget = readNonNegativeInt(raw.reach.instagramReelTarget, 'reach.instagramReelTarget');
  if (!igTarget.ok) return igTarget;
  const igAcc = readLocalized(raw.reach.instagramReelAccuracy, 'reach.instagramReelAccuracy', 500, false);
  if (!igAcc.ok) return igAcc;
  const ytUrl = readString(raw.reach.youtubeUrl, 'reach.youtubeUrl', 500, true);
  if (!ytUrl.ok) return ytUrl;
  if (!validateSafeUrl(ytUrl.value, true)) return { ok: false, error: 'Unsafe YouTube URL' };
  const ytViews = readNonNegativeInt(raw.reach.youtubeViewsTarget, 'reach.youtubeViewsTarget');
  if (!ytViews.ok) return ytViews;
  const ytViewsCtx = readLocalized(raw.reach.youtubeViewsContext, 'reach.youtubeViewsContext', 500, false);
  if (!ytViewsCtx.ok) return ytViewsCtx;
  const ytSubs = readNonNegativeInt(raw.reach.youtubeSubsTarget, 'reach.youtubeSubsTarget');
  if (!ytSubs.ok) return ytSubs;
  const ytSubsCtx = readLocalized(raw.reach.youtubeSubsContext, 'reach.youtubeSubsContext', 500, false);
  if (!ytSubsCtx.ok) return ytSubsCtx;

  // Experience
  if (!Array.isArray(raw.experience) || raw.experience.length > MAX_LIST_ITEMS) {
    return { ok: false, error: 'Invalid experience list' };
  }
  const experience: PortfolioExperienceRecord[] = [];
  for (let i = 0; i < raw.experience.length; i++) {
    const item = raw.experience[i];
    if (!isPlainObject(item)) return { ok: false, error: `Invalid experience[${i}]` };
    const code = readString(item.code, `experience[${i}].code`, 16, false);
    if (!code.ok) return code;
    const org = readLocalized(item.organization, `experience[${i}].organization`, 180, false);
    if (!org.ok) return org;
    const period = readLocalized(item.period, `experience[${i}].period`, 80, false);
    if (!period.ok) return period;
    const rec: PortfolioExperienceRecord = { code: code.value, organization: org.value, period: period.value };
    if (item.location !== undefined) {
      const loc = readLocalized(item.location, `experience[${i}].location`, 160);
      if (!loc.ok) return loc;
      if (loc.value.en || loc.value.ar) rec.location = loc.value;
    }
    if (item.role !== undefined) {
      const role = readLocalized(item.role, `experience[${i}].role`, 240);
      if (!role.ok) return role;
      if (role.value.en || role.value.ar) rec.role = role.value;
    }
    if (item.summary !== undefined) {
      const sum = readLocalized(item.summary, `experience[${i}].summary`, 600);
      if (!sum.ok) return sum;
      if (sum.value.en || sum.value.ar) rec.summary = sum.value;
    }
    experience.push(rec);
  }

  // Skills
  if (!Array.isArray(raw.skills) || raw.skills.length > MAX_LIST_ITEMS) {
    return { ok: false, error: 'Invalid skills list' };
  }
  const skills: string[] = [];
  for (let i = 0; i < raw.skills.length; i++) {
    const sk = readString(raw.skills[i], `skills[${i}]`, 80, false);
    if (!sk.ok) return sk;
    skills.push(sk.value);
  }

  // Education
  if (!Array.isArray(raw.education) || raw.education.length > MAX_LIST_ITEMS) {
    return { ok: false, error: 'Invalid education list' };
  }
  const education: PortfolioEducationRecord[] = [];
  for (let i = 0; i < raw.education.length; i++) {
    const item = raw.education[i];
    if (!isPlainObject(item)) return { ok: false, error: `Invalid education[${i}]` };
    const code = readString(item.code, `education[${i}].code`, 16, false);
    if (!code.ok) return code;
    const title = readLocalized(item.title, `education[${i}].title`, 240, false);
    if (!title.ok) return title;
    const rec: PortfolioEducationRecord = { code: code.value, title: title.value };
    if (item.institution !== undefined) {
      const inst = readLocalized(item.institution, `education[${i}].institution`, 240);
      if (!inst.ok) return inst;
      if (inst.value.en || inst.value.ar) rec.institution = inst.value;
    }
    education.push(rec);
  }

  // Languages
  if (!Array.isArray(raw.languages) || raw.languages.length > MAX_LIST_ITEMS) {
    return { ok: false, error: 'Invalid languages list' };
  }
  const languages: PortfolioLanguageRecord[] = [];
  for (let i = 0; i < raw.languages.length; i++) {
    const item = raw.languages[i];
    if (!isPlainObject(item)) return { ok: false, error: `Invalid languages[${i}]` };
    const code = readString(item.code, `languages[${i}].code`, 16, false);
    if (!code.ok) return code;
    const lang = readLocalized(item.language, `languages[${i}].language`, 120, false);
    if (!lang.ok) return lang;
    const prof = readLocalized(item.proficiency, `languages[${i}].proficiency`, 240, false);
    if (!prof.ok) return prof;
    languages.push({ code: code.value, language: lang.value, proficiency: prof.value });
  }

  // Contact
  if (!isPlainObject(raw.contact)) return { ok: false, error: 'Missing contact section' };
  const phone = readString(raw.contact.displayPhone, 'contact.displayPhone', 40, false);
  if (!phone.ok) return phone;
  const waUrl = readString(raw.contact.whatsappUrl, 'contact.whatsappUrl', 300, false);
  if (!waUrl.ok) return waUrl;
  if (!validateSafeUrl(waUrl.value, false)) return { ok: false, error: 'Unsafe WhatsApp URL' };
  const email = readString(raw.contact.emailAddress, 'contact.emailAddress', 200, false);
  if (!email.ok) return email;
  const cIgHandle = readString(raw.contact.instagramHandle, 'contact.instagramHandle', 100, false);
  if (!cIgHandle.ok) return cIgHandle;
  const cIgUrl = readString(raw.contact.instagramUrl, 'contact.instagramUrl', 300, false);
  if (!cIgUrl.ok) return cIgUrl;
  if (!validateSafeUrl(cIgUrl.value, false)) return { ok: false, error: 'Unsafe contact Instagram URL' };

  // Optional Graphic Design Collection
  let graphicDesign: PortfolioGraphicDesign | undefined;
  if (raw.graphicDesign !== undefined) {
    if (!isPlainObject(raw.graphicDesign)) {
      return { ok: false, error: 'Invalid graphicDesign section' };
    }
    const gEyebrow = readLocalized(raw.graphicDesign.eyebrow, 'graphicDesign.eyebrow', 200);
    if (!gEyebrow.ok) return gEyebrow;
    const gTitle = readLocalized(raw.graphicDesign.sectionTitle, 'graphicDesign.sectionTitle', 160, false);
    if (!gTitle.ok) return gTitle;
    if (!Array.isArray(raw.graphicDesign.categories) || raw.graphicDesign.categories.length > 10) {
      return { ok: false, error: 'Invalid graphicDesign.categories list' };
    }
    const gCategories: PortfolioGraphicDesignCategory[] = [];
    for (let i = 0; i < raw.graphicDesign.categories.length; i++) {
      const c = raw.graphicDesign.categories[i];
      if (!isPlainObject(c)) return { ok: false, error: `Invalid graphicDesign category ${i}` };
      const cid = readString(c.id, `graphicDesign.categories[${i}].id`, 80, false);
      if (!cid.ok) return cid;
      const ccode = readString(c.code, `graphicDesign.categories[${i}].code`, 16, false);
      if (!ccode.ok) return ccode;
      const ctitle = readLocalized(c.title, `graphicDesign.categories[${i}].title`, 160, false);
      if (!ctitle.ok) return ctitle;
      gCategories.push({ id: cid.value, code: ccode.value, title: ctitle.value });
    }
    if (!Array.isArray(raw.graphicDesign.posters) || raw.graphicDesign.posters.length > 36) {
      return { ok: false, error: 'Invalid graphicDesign.posters list' };
    }
    const gPosters: PortfolioGraphicDesignPoster[] = [];
    for (let i = 0; i < raw.graphicDesign.posters.length; i++) {
      const p = raw.graphicDesign.posters[i];
      if (!isPlainObject(p)) return { ok: false, error: `Invalid graphicDesign poster ${i}` };
      const pid = readString(p.id, `graphicDesign.posters[${i}].id`, 80, false);
      if (!pid.ok) return pid;
      const pcode = readString(p.code, `graphicDesign.posters[${i}].code`, 16, false);
      if (!pcode.ok) return pcode;
      const pcat = readString(p.categoryId, `graphicDesign.posters[${i}].categoryId`, 80, false);
      if (!pcat.ok) return pcat;
      const psrc = readString(p.src, `graphicDesign.posters[${i}].src`, 500, false);
      if (!psrc.ok) return psrc;
      if (!validateSafeUrl(psrc.value, false)) {
        return { ok: false, error: `Unsafe poster URL in graphicDesign.posters[${i}].src` };
      }
      if (p.aspect !== 'portrait' && p.aspect !== 'landscape' && p.aspect !== 'square') {
        return { ok: false, error: `Invalid aspect in graphicDesign.posters[${i}].aspect` };
      }
      const ptitle = readLocalized(p.title, `graphicDesign.posters[${i}].title`, 180, false);
      if (!ptitle.ok) return ptitle;
      const pdesc = readLocalized(p.description, `graphicDesign.posters[${i}].description`, 400);
      if (!pdesc.ok) return pdesc;
      const palt = readLocalized(p.alt, `graphicDesign.posters[${i}].alt`, 300);
      if (!palt.ok) return palt;
      gPosters.push({
        id: pid.value,
        code: pcode.value,
        categoryId: pcat.value,
        src: psrc.value,
        aspect: p.aspect,
        title: ptitle.value,
        description: pdesc.value,
        alt: palt.value,
      });
    }
    graphicDesign = {
      eyebrow: gEyebrow.value,
      sectionTitle: gTitle.value,
      categories: gCategories,
      posters: gPosters,
    };
  }

  // Optional Logo Design Collection
  let logoDesign: PortfolioLogoDesign | undefined;
  if (raw.logoDesign !== undefined) {
    if (!isPlainObject(raw.logoDesign)) {
      return { ok: false, error: 'Invalid logoDesign section' };
    }
    const lEyebrow = readLocalized(raw.logoDesign.eyebrow, 'logoDesign.eyebrow', 200);
    if (!lEyebrow.ok) return lEyebrow;
    const lTitle = readLocalized(raw.logoDesign.sectionTitle, 'logoDesign.sectionTitle', 160, false);
    if (!lTitle.ok) return lTitle;
    if (!Array.isArray(raw.logoDesign.logos) || raw.logoDesign.logos.length > 36) {
      return { ok: false, error: 'Invalid logoDesign.logos list' };
    }
    const lItems: PortfolioLogoDesignItem[] = [];
    for (let i = 0; i < raw.logoDesign.logos.length; i++) {
      const item = raw.logoDesign.logos[i];
      if (!isPlainObject(item)) return { ok: false, error: `Invalid logoDesign logo ${i}` };
      const lid = readString(item.id, `logoDesign.logos[${i}].id`, 80, false);
      if (!lid.ok) return lid;
      const lcode = readString(item.code, `logoDesign.logos[${i}].code`, 16, false);
      if (!lcode.ok) return lcode;
      const lsrc = readString(item.src, `logoDesign.logos[${i}].src`, 500, false);
      if (!lsrc.ok) return lsrc;
      if (!validateSafeUrl(lsrc.value, false)) {
        return { ok: false, error: `Unsafe logo URL in logoDesign.logos[${i}].src` };
      }
      if (item.aspect !== 'portrait' && item.aspect !== 'landscape' && item.aspect !== 'square') {
        return { ok: false, error: `Invalid aspect in logoDesign.logos[${i}].aspect` };
      }
      const litemTitle = readLocalized(item.title, `logoDesign.logos[${i}].title`, 180, false);
      if (!litemTitle.ok) return litemTitle;
      const ldesc = readLocalized(item.description, `logoDesign.logos[${i}].description`, 400);
      if (!ldesc.ok) return ldesc;
      const lalt = readLocalized(item.alt, `logoDesign.logos[${i}].alt`, 300);
      if (!lalt.ok) return lalt;
      lItems.push({
        id: lid.value,
        code: lcode.value,
        src: lsrc.value,
        aspect: item.aspect,
        title: litemTitle.value,
        description: ldesc.value,
        alt: lalt.value,
      });
    }
    logoDesign = {
      eyebrow: lEyebrow.value,
      sectionTitle: lTitle.value,
      logos: lItems,
    };
  }

  // Optional Menu Design Collection
  let menuDesign: PortfolioMenuDesign | undefined;
  if (raw.menuDesign !== undefined) {
    if (!isPlainObject(raw.menuDesign)) {
      return { ok: false, error: 'Invalid menuDesign section' };
    }
    const mEyebrow = readLocalized(raw.menuDesign.eyebrow, 'menuDesign.eyebrow', 200);
    if (!mEyebrow.ok) return mEyebrow;
    const mTitle = readLocalized(raw.menuDesign.sectionTitle, 'menuDesign.sectionTitle', 160, false);
    if (!mTitle.ok) return mTitle;
    if (!Array.isArray(raw.menuDesign.menus) || raw.menuDesign.menus.length > 36) {
      return { ok: false, error: 'Invalid menuDesign.menus list' };
    }
    const mItems: PortfolioMenuDesignItem[] = [];
    for (let i = 0; i < raw.menuDesign.menus.length; i++) {
      const item = raw.menuDesign.menus[i];
      if (!isPlainObject(item)) return { ok: false, error: `Invalid menuDesign menu ${i}` };
      const mid = readString(item.id, `menuDesign.menus[${i}].id`, 80, false);
      if (!mid.ok) return mid;
      const mcode = readString(item.code, `menuDesign.menus[${i}].code`, 16, false);
      if (!mcode.ok) return mcode;
      const msrc = readString(item.src, `menuDesign.menus[${i}].src`, 500, false);
      if (!msrc.ok) return msrc;
      if (!validateSafeUrl(msrc.value, false)) {
        return { ok: false, error: `Unsafe menu URL in menuDesign.menus[${i}].src` };
      }
      if (item.aspect !== 'portrait' && item.aspect !== 'landscape' && item.aspect !== 'square') {
        return { ok: false, error: `Invalid aspect in menuDesign.menus[${i}].aspect` };
      }
      const mitemTitle = readLocalized(item.title, `menuDesign.menus[${i}].title`, 180, false);
      if (!mitemTitle.ok) return mitemTitle;
      const mdesc = readLocalized(item.description, `menuDesign.menus[${i}].description`, 400);
      if (!mdesc.ok) return mdesc;
      const malt = readLocalized(item.alt, `menuDesign.menus[${i}].alt`, 300);
      if (!malt.ok) return malt;
      mItems.push({
        id: mid.value,
        code: mcode.value,
        src: msrc.value,
        aspect: item.aspect,
        title: mitemTitle.value,
        description: mdesc.value,
        alt: malt.value,
      });
    }
    menuDesign = {
      eyebrow: mEyebrow.value,
      sectionTitle: mTitle.value,
      menus: mItems,
    };
  }

  // Optional Flyer Design Collection
  let flyerDesign: PortfolioFlyerDesign | undefined;
  if (raw.flyerDesign !== undefined) {
    if (!isPlainObject(raw.flyerDesign)) {
      return { ok: false, error: 'Invalid flyerDesign section' };
    }
    const fEyebrow = readLocalized(raw.flyerDesign.eyebrow, 'flyerDesign.eyebrow', 200);
    if (!fEyebrow.ok) return fEyebrow;
    const fTitle = readLocalized(raw.flyerDesign.sectionTitle, 'flyerDesign.sectionTitle', 160, false);
    if (!fTitle.ok) return fTitle;
    if (!Array.isArray(raw.flyerDesign.categories) || raw.flyerDesign.categories.length > 10) {
      return { ok: false, error: 'Invalid flyerDesign.categories list' };
    }
    const fCategories: PortfolioFlyerDesignCategory[] = [];
    for (let i = 0; i < raw.flyerDesign.categories.length; i++) {
      const c = raw.flyerDesign.categories[i];
      if (!isPlainObject(c)) return { ok: false, error: `Invalid flyerDesign category ${i}` };
      const cid = readString(c.id, `flyerDesign.categories[${i}].id`, 80, false);
      if (!cid.ok) return cid;
      const ccode = readString(c.code, `flyerDesign.categories[${i}].code`, 16, false);
      if (!ccode.ok) return ccode;
      const ctitle = readLocalized(c.title, `flyerDesign.categories[${i}].title`, 160, false);
      if (!ctitle.ok) return ctitle;
      fCategories.push({ id: cid.value, code: ccode.value, title: ctitle.value });
    }
    if (!Array.isArray(raw.flyerDesign.flyers) || raw.flyerDesign.flyers.length > 36) {
      return { ok: false, error: 'Invalid flyerDesign.flyers list' };
    }
    const fItems: PortfolioFlyerDesignItem[] = [];
    for (let i = 0; i < raw.flyerDesign.flyers.length; i++) {
      const item = raw.flyerDesign.flyers[i];
      if (!isPlainObject(item)) return { ok: false, error: `Invalid flyerDesign flyer ${i}` };
      const fid = readString(item.id, `flyerDesign.flyers[${i}].id`, 80, false);
      if (!fid.ok) return fid;
      const fcode = readString(item.code, `flyerDesign.flyers[${i}].code`, 16, false);
      if (!fcode.ok) return fcode;
      const fcat = readString(item.categoryId, `flyerDesign.flyers[${i}].categoryId`, 80, false);
      if (!fcat.ok) return fcat;
      const fsrc = readString(item.src, `flyerDesign.flyers[${i}].src`, 500, false);
      if (!fsrc.ok) return fsrc;
      if (!validateSafeUrl(fsrc.value, false)) {
        return { ok: false, error: `Unsafe flyer URL in flyerDesign.flyers[${i}].src` };
      }
      if (item.aspect !== 'portrait' && item.aspect !== 'landscape' && item.aspect !== 'square') {
        return { ok: false, error: `Invalid aspect in flyerDesign.flyers[${i}].aspect` };
      }
      const fitemTitle = readLocalized(item.title, `flyerDesign.flyers[${i}].title`, 180, false);
      if (!fitemTitle.ok) return fitemTitle;
      const fdesc = readLocalized(item.description, `flyerDesign.flyers[${i}].description`, 400);
      if (!fdesc.ok) return fdesc;
      const falt = readLocalized(item.alt, `flyerDesign.flyers[${i}].alt`, 300);
      if (!falt.ok) return falt;
      fItems.push({
        id: fid.value,
        code: fcode.value,
        categoryId: fcat.value,
        src: fsrc.value,
        aspect: item.aspect,
        title: fitemTitle.value,
        description: fdesc.value,
        alt: falt.value,
      });
    }
    flyerDesign = {
      eyebrow: fEyebrow.value,
      sectionTitle: fTitle.value,
      categories: fCategories,
      flyers: fItems,
    };
  }

  // Optional UX / UI Case Study
  let uxCaseStudy: PortfolioUxCaseStudy | undefined;
  if (raw.uxCaseStudy !== undefined) {
    if (!isPlainObject(raw.uxCaseStudy)) {
      return { ok: false, error: 'Invalid uxCaseStudy section' };
    }
    const uEyebrow = readLocalized(raw.uxCaseStudy.eyebrow, 'uxCaseStudy.eyebrow', 200);
    if (!uEyebrow.ok) return uEyebrow;
    const uTitle = readLocalized(raw.uxCaseStudy.sectionTitle, 'uxCaseStudy.sectionTitle', 160, false);
    if (!uTitle.ok) return uTitle;
    const uSubtitle = readLocalized(raw.uxCaseStudy.subtitle, 'uxCaseStudy.subtitle', 200);
    if (!uSubtitle.ok) return uSubtitle;
    const uDesc = readLocalized(raw.uxCaseStudy.description, 'uxCaseStudy.description', 800);
    if (!uDesc.ok) return uDesc;
    const uPdf = readString(raw.uxCaseStudy.pdfUrl, 'uxCaseStudy.pdfUrl', 500, true);
    if (!uPdf.ok) return uPdf;
    if (!validateSafeUrl(uPdf.value, true)) {
      return { ok: false, error: 'Unsafe PDF URL in uxCaseStudy.pdfUrl' };
    }
    if (!Array.isArray(raw.uxCaseStudy.slides) || raw.uxCaseStudy.slides.length > 30) {
      return { ok: false, error: 'Invalid uxCaseStudy.slides list' };
    }
    const uxSlides: PortfolioUxSlide[] = [];
    for (let i = 0; i < raw.uxCaseStudy.slides.length; i++) {
      const s = raw.uxCaseStudy.slides[i];
      if (!isPlainObject(s)) return { ok: false, error: `Invalid uxCaseStudy slide ${i}` };
      const sid = readString(s.id, `uxCaseStudy.slides[${i}].id`, 80, false);
      if (!sid.ok) return sid;
      const scode = readString(s.code, `uxCaseStudy.slides[${i}].code`, 16, false);
      if (!scode.ok) return scode;
      const ssrc = readString(s.src, `uxCaseStudy.slides[${i}].src`, 500, false);
      if (!ssrc.ok) return ssrc;
      if (!validateSafeUrl(ssrc.value, false)) {
        return { ok: false, error: `Unsafe slide URL in uxCaseStudy.slides[${i}].src` };
      }
      const stitle = readLocalized(s.title, `uxCaseStudy.slides[${i}].title`, 240);
      if (!stitle.ok) return stitle;
      uxSlides.push({ id: sid.value, code: scode.value, src: ssrc.value, title: stitle.value });
    }
    let uxCategories: PortfolioUxCategory[] | undefined;
    if (raw.uxCaseStudy.categories !== undefined) {
      if (!Array.isArray(raw.uxCaseStudy.categories) || raw.uxCaseStudy.categories.length > 10) {
        return { ok: false, error: 'Invalid uxCaseStudy.categories list' };
      }
      uxCategories = [];
      for (let i = 0; i < raw.uxCaseStudy.categories.length; i++) {
        const c = raw.uxCaseStudy.categories[i];
        if (!isPlainObject(c)) return { ok: false, error: `Invalid uxCaseStudy category ${i}` };
        const cid = readString(c.id, `uxCaseStudy.categories[${i}].id`, 80, false);
        if (!cid.ok) return cid;
        const ccode = readString(c.code, `uxCaseStudy.categories[${i}].code`, 16, false);
        if (!ccode.ok) return ccode;
        const ctitle = readLocalized(c.title, `uxCaseStudy.categories[${i}].title`, 160, false);
        if (!ctitle.ok) return ctitle;
        uxCategories.push({ id: cid.value, code: ccode.value, title: ctitle.value });
      }
    }
    let uxProjects: PortfolioUxProject[] | undefined;
    if (raw.uxCaseStudy.projects !== undefined) {
      if (!Array.isArray(raw.uxCaseStudy.projects) || raw.uxCaseStudy.projects.length > 36) {
        return { ok: false, error: 'Invalid uxCaseStudy.projects list' };
      }
      uxProjects = [];
      for (let i = 0; i < raw.uxCaseStudy.projects.length; i++) {
        const p = raw.uxCaseStudy.projects[i];
        if (!isPlainObject(p)) return { ok: false, error: `Invalid uxCaseStudy project ${i}` };
        const pid = readString(p.id, `uxCaseStudy.projects[${i}].id`, 80, false);
        if (!pid.ok) return pid;
        const pcode = readString(p.code, `uxCaseStudy.projects[${i}].code`, 16, false);
        if (!pcode.ok) return pcode;
        const pcat = readString(p.categoryId, `uxCaseStudy.projects[${i}].categoryId`, 80, false);
        if (!pcat.ok) return pcat;
        const psrc = readString(p.src, `uxCaseStudy.projects[${i}].src`, 500, false);
        if (!psrc.ok) return psrc;
        if (!validateSafeUrl(psrc.value, false)) {
          return { ok: false, error: `Unsafe project URL in uxCaseStudy.projects[${i}].src` };
        }
        if (p.aspect !== 'portrait' && p.aspect !== 'landscape' && p.aspect !== 'square') {
          return { ok: false, error: `Invalid aspect in uxCaseStudy.projects[${i}].aspect` };
        }
        const ptitle = readLocalized(p.title, `uxCaseStudy.projects[${i}].title`, 180, false);
        if (!ptitle.ok) return ptitle;
        const pdesc = readLocalized(p.description, `uxCaseStudy.projects[${i}].description`, 400);
        if (!pdesc.ok) return pdesc;
        const palt = readLocalized(p.alt, `uxCaseStudy.projects[${i}].alt`, 300);
        if (!palt.ok) return palt;
        uxProjects.push({
          id: pid.value,
          code: pcode.value,
          categoryId: pcat.value,
          src: psrc.value,
          aspect: p.aspect,
          title: ptitle.value,
          description: pdesc.value,
          alt: palt.value,
        });
      }
    }
    uxCaseStudy = {
      eyebrow: uEyebrow.value,
      sectionTitle: uTitle.value,
      subtitle: uSubtitle.value,
      description: uDesc.value,
      pdfUrl: uPdf.value,
      slides: uxSlides,
      ...(uxCategories ? { categories: uxCategories } : {}),
      ...(uxProjects ? { projects: uxProjects } : {}),
    };
  }

  return {
    ok: true,
    data: {
      branding: {
        eyebrow: bEyebrow.value,
        sectionTitle: bSectionTitle.value,
        projectTitle: bProjTitle.value,
        projectDescription: bProjDesc.value,
        images,
      },
      about: {
        roleLabel: aboutRole.value,
        bio: aboutBio.value,
      },
      projects,
      reach: {
        instagramHandle: igHandle.value,
        instagramUrl: igUrl.value,
        instagramReelTarget: igTarget.value,
        instagramReelAccuracy: igAcc.value,
        youtubeUrl: ytUrl.value,
        youtubeViewsTarget: ytViews.value,
        youtubeViewsContext: ytViewsCtx.value,
        youtubeSubsTarget: ytSubs.value,
        youtubeSubsContext: ytSubsCtx.value,
      },
      experience,
      skills,
      education,
      languages,
      contact: {
        displayPhone: phone.value,
        whatsappUrl: waUrl.value,
        emailAddress: email.value,
        instagramHandle: cIgHandle.value,
        instagramUrl: cIgUrl.value,
      },
      ...(graphicDesign ? { graphicDesign } : {}),
      ...(logoDesign ? { logoDesign } : {}),
      ...(menuDesign ? { menuDesign } : {}),
      ...(flyerDesign ? { flyerDesign } : {}),
      ...(uxCaseStudy ? { uxCaseStudy } : {}),
      updatedAt: new Date().toISOString(),
    },
  };
}
