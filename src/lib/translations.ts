import type { Language } from './i18n';
import type { PosterVariantId, ProjectFilterId } from './landingData';

export interface TranslatedProject {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: string;
  readonly filter: Exclude<ProjectFilterId, 'ALL'>;
  readonly role?: string;
  readonly overview?: string;
  readonly verifiedResult?: string;
  readonly mediaLabel: string;
}

export interface SiteTranslations {
  readonly documentTitle: string;
  readonly brandName: string;
  readonly logoAria: string;
  readonly openMenuAria: string;
  readonly closeMenuAria: string;
  readonly primaryNavAria: string;
  readonly mobileNavAria: string;
  readonly mobileMenuFooter: string;
  readonly switchToLabel: string;
  readonly switchToAria: string;
  readonly nav: Record<
    | 'about'
    | 'work'
    | 'achievements'
    | 'services'
    | 'experience'
    | 'skills'
    | 'education'
    | 'languages'
    | 'contact',
    string
  >;
  readonly hero: {
    readonly ariaLabel: string;
    readonly topLeft: string;
    readonly topRight: string;
    readonly disciplineLine: string;
    readonly inspectPortraitAria: string;
    readonly fullPosterBadge: string;
    readonly viewFullPoster: string;
    readonly scrollLabel: string;
  };
  readonly posterVariants: Record<PosterVariantId, { readonly label: string; readonly alt: string }>;
  readonly lightbox: {
    readonly dialogAria: string;
    readonly closeAria: string;
    readonly switchTablistAria: string;
  };
  readonly about: {
    readonly eyebrow: string;
    readonly title: string;
    readonly roleLabel: string;
    readonly bio: string;
    readonly pillars: readonly { readonly label: string; readonly value: string }[];
    readonly openPosterButton: string;
    readonly posterTablistAria: string;
    readonly enlargeLabel: string;
  };
  readonly work: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly filterTablistAria: string;
    readonly filters: Record<ProjectFilterId, string>;
    readonly verifiedBadge: string;
    readonly comingSoon: string;
    readonly caseStudyCta: string;
    readonly projects: Record<
      string,
      {
        readonly title: string;
        readonly category: string;
        readonly role?: string;
        readonly overview?: string;
        readonly verifiedResult?: string;
      }
    >;
    readonly modal: {
      readonly closeAria: string;
      readonly roleLabel: string;
      readonly overviewLabel: string;
      readonly challengeLabel: string;
      readonly approachLabel: string;
      readonly verifiedResultsLabel: string;
      readonly mediaLabel: string;
      readonly comingSoon: string;
      readonly previousProject: string;
      readonly nextProject: string;
    };
    readonly brandingShowcase: {
      readonly eyebrow: string;
      readonly sectionTitle: string;
      readonly projectTitle: string;
      readonly projectDescription: string;
      readonly plateLabel: string;
      readonly enlargeLabel: string;
      readonly visualsCount: string;
      readonly closeAria: string;
      readonly prevAria: string;
      readonly nextAria: string;
      readonly challengeLabel: string;
      readonly solutionLabel: string;
      readonly overviewLabel: string;
      readonly paletteLabel: string;
      readonly applicationsLabel: string;
      readonly scopeLabel: string;
      readonly imageAlts: readonly string[];
    };
    readonly filmmakingShowcase: {
      readonly eyebrow: string;
      readonly sectionTitle: string;
      readonly filmLabel: string;
      readonly filmsPluralLabel: string;
      readonly playLabel: string;
      readonly videoCount: string;
      readonly twoFilmsCount: string;
      readonly filmsHeading: string;
      readonly shortsHeading: string;
      readonly filmItemLabel: string;
      readonly shortItemLabel: string;
      readonly playVideoAria: string;
      readonly closeVideoAria: string;
    };
    readonly graphicDesignShowcase: {
      readonly eyebrow: string;
      readonly sectionTitle: string;
      readonly posterLabel: string;
      readonly postersPluralLabel: string;
      readonly postersCount: string;
      readonly allCategoriesLabel: string;
      readonly enlargeLabel: string;
    };
    readonly uxShowcase: {
      readonly eyebrow: string;
      readonly sectionTitle: string;
      readonly subtitle: string;
      readonly description: string;
      readonly slideLabel: string;
      readonly slidesCount: string;
      readonly enlargeLabel: string;
      readonly openPdfLabel: string;
      readonly downloadPdfLabel: string;
      readonly prevSlideAria: string;
      readonly nextSlideAria: string;
      readonly viewFromServiceLabel: string;
      readonly projectsHeading: string;
      readonly projectsCount: string;
      readonly projectsPluralLabel: string;
      readonly allCategoriesLabel: string;
      readonly featuredLabel: string;
    };
    readonly logoDesignShowcase: {
      readonly eyebrow: string;
      readonly sectionTitle: string;
      readonly logoLabel: string;
      readonly logosPluralLabel: string;
      readonly logosCount: string;
      readonly enlargeLabel: string;
    };
    readonly menuDesignShowcase: {
      readonly eyebrow: string;
      readonly sectionTitle: string;
      readonly menuLabel: string;
      readonly menusPluralLabel: string;
      readonly menusCount: string;
      readonly enlargeLabel: string;
    };
    readonly flyerDesignShowcase: {
      readonly eyebrow: string;
      readonly sectionTitle: string;
      readonly flyerLabel: string;
      readonly flyersPluralLabel: string;
      readonly flyersCount: string;
      readonly allCategoriesLabel: string;
      readonly enlargeLabel: string;
    };
  };
  readonly achievements: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2: string;
    readonly watermark: string;
    readonly subtitle: string;
    readonly instagramLabel: string;
    readonly instagramAccuracy: string;
    readonly visitProfile: string;
    readonly youtubeChannelName: string;
    readonly youtubeViewsLabel: string;
    readonly youtubeViewsContext: string;
    readonly youtubeSubsLabel: string;
    readonly youtubeSubsContext: string;
    readonly visitChannel: string;
  };
  readonly services: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly items: Record<string, { readonly title: string; readonly summary: string }>;
  };
  readonly experience: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: Record<
      string,
      {
        readonly organization: string;
        readonly location?: string;
        readonly period: string;
        readonly role?: string;
        readonly summary?: string;
      }
    >;
  };
  readonly skills: {
    readonly eyebrow: string;
    readonly title: string;
  };
  readonly education: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: Record<string, { readonly title: string; readonly institution?: string }>;
  };
  readonly languages: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: Record<string, { readonly language: string; readonly proficiency: string }>;
  };
  readonly contact: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subtitle: string;
    readonly whatsappPhoneLabel: string;
    readonly whatsappButton: string;
    readonly emailLabel: string;
    readonly emailButton: string;
    readonly instagramLabel: string;
    readonly instagramButton: string;
    readonly backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  en: {
    documentTitle: 'Eslam Essam — Digital Marketing, Filmmaking & Graphic Design',
    brandName: 'ESLAM ESSAM',
    logoAria: 'Eslam Essam Home',
    openMenuAria: 'Open menu',
    closeMenuAria: 'Close menu',
    primaryNavAria: 'Primary navigation',
    mobileNavAria: 'Mobile navigation',
    mobileMenuFooter: 'Eslam Essam — Portfolio',
    switchToLabel: 'عربي',
    switchToAria: 'Switch language to Arabic',
    nav: {
      about: 'WHO I AM',
      work: 'SELECTED WORK',
      achievements: 'ACHIEVEMENTS',
      services: 'SERVICES',
      experience: 'EXPERIENCE',
      skills: 'SKILLS',
      education: 'EDUCATION',
      languages: 'LANGUAGES',
      contact: 'CONTACT',
    },
    hero: {
      ariaLabel: 'Hero — Eslam Essam',
      topLeft: 'Editorial Portfolio',
      topRight: 'Cinematic Direction & Visual Craft',
      disciplineLine: 'DIGITAL MARKETING • FILMMAKER • GRAPHIC DESIGNER',
      inspectPortraitAria: 'Inspect full-resolution Eslam Essam portrait poster',
      fullPosterBadge: 'Full Poster',
      viewFullPoster: 'View Full Poster',
      scrollLabel: 'Scroll',
    },
    posterVariants: {
      clean: {
        label: 'Clean Portrait',
        alt: 'Eslam Essam clean black-and-white portrait with unobstructed facial features',
      },
      outlined: {
        label: 'Outlined Poster',
        alt: 'Eslam Essam signature editorial poster with outlined typography overlay',
      },
    },
    lightbox: {
      dialogAria: 'Eslam Essam portrait poster',
      closeAria: 'Close portrait',
      switchTablistAria: 'Switch full-resolution poster',
    },
    about: {
      eyebrow: 'Profile',
      title: 'WHO I AM',
      roleLabel: 'Digital Marketing & Creative Technology Specialist',
      bio: 'I’m Eslam Essam, a multidisciplinary creative professional working across digital marketing, graphic design, branding, photography, filmmaking, web design and UX/UI. I combine creative thinking, visual storytelling and technology to develop meaningful visual and digital experiences.',
      pillars: [
        { label: 'Approach', value: 'Strategy led by visual clarity' },
        { label: 'Mediums', value: 'Marketing, Film, Design & Web' },
        { label: 'Aesthetic', value: 'Cinematic & editorial minimalism' },
      ],
      openPosterButton: 'Open Full Poster Reference',
      posterTablistAria: 'Poster version',
      enlargeLabel: 'Enlarge',
    },
    work: {
      eyebrow: 'Case Studies & Collections',
      title: 'SELECTED WORK',
      subtitle: 'Selected projects and collections.',
      filterTablistAria: 'Filter projects by category',
      filters: {
        ALL: 'ALL',
        HOSPITALITY: 'HOSPITALITY',
        BRANDING: 'BRANDING',
        PHOTOGRAPHY: 'PHOTO & FILM',
        DESIGN: 'GRAPHIC DESIGN',
        UXUI: 'UX / UI',
        LOGO: 'LOGO DESIGN',
        MENU: 'MENU DESIGN',
        FLYER: 'FLYER DESIGN',
      },
      verifiedBadge: 'Verified Result',
      comingSoon: 'Coming soon',
      caseStudyCta: 'Case Study',
      projects: {
        'ivy-cyrene-hotels': {
          title: 'Ivy Cyrene Hotels',
          category: 'Hospitality Campaign',
          role: 'Graphic Design, Photography, Videography & Digital Marketing',
        },
        'branding-visual-identity': {
          title: 'Branding & Visual Identity',
          category: 'Identity Systems Collection',
        },
        'photography-filmmaking-collection': {
          title: 'Photography & Filmmaking Collection',
          category: 'Visual Storytelling Archive',
        },
        'graphic-design-collection': {
          title: 'Graphic Design Collection',
          category: 'Editorial & Visual Design Archive',
        },
      },
      modal: {
        closeAria: 'Close case study',
        roleLabel: 'Role',
        overviewLabel: 'Overview',
        challengeLabel: 'Challenge',
        approachLabel: 'Creative Approach',
        verifiedResultsLabel: 'Verified Results',
        mediaLabel: 'Media',
        comingSoon: 'Coming soon',
        previousProject: 'Previous Project',
        nextProject: 'Next Project',
      },
      brandingShowcase: {
        eyebrow: 'Selected Presentation',
        sectionTitle: 'BRANDING & VISUAL IDENTITY',
        projectTitle: 'ivy Hotel',
        projectDescription: '',
        plateLabel: 'Visual',
        enlargeLabel: 'View Larger',
        visualsCount: '11 Visuals',
        closeAria: 'Close image viewer',
        prevAria: 'Previous image',
        nextAria: 'Next image',
        challengeLabel: 'Challenge',
        solutionLabel: 'Solution',
        overviewLabel: 'Overview',
        paletteLabel: 'Color Palette',
        applicationsLabel: 'Applications',
        scopeLabel: 'Scope',
        imageAlts: [
          'Brand identity system presentation — front editorial view',
          'Brand identity system presentation — angled editorial view',
          'Bitez | Food Delivery brand identity board featuring burgundy palette and spiral symbol',
          'Velo | Delivery Services brand identity board featuring a consistent green visual system from mobile app to delivery vehicles',
          'Sunny Soul | Family Photography brand identity board featuring playful lettering, family submark illustration, and warm red, blue, and cream palette',
          'Flour Fold | Bakery & Coffee brand identity board featuring a smiling walking croissant mascot, playful royal blue lettering, and warm bakery palette',
          'Nordic | Creative Studio brand identity board featuring a minimalist wave symbol, calm olive and stone palette, brand guidelines, tote bag, and social presence',
          'Sola Roast | Coffee Roastery brand identity board featuring a coffee bean integrated into the logotype with deep forest green and cream packaging',
          'Verna Studio | Design Studio brand identity board featuring fluid hand-lettered typography with high-contrast deep forest green, amber gold, and cream',
          'Clara M | Clinical Psychologist brand identity board featuring earthy chocolate and cream tones, soft flowing monogram, and calm editorial stationery',
          'Raw Truth | Fashion Brand Identity board featuring interlocking RT monogram, shield badge, denim jacket, bucket hat, perfume bottle, outdoor billboard, and deep red and denim color palette',
        ],
      },
      filmmakingShowcase: {
        eyebrow: 'Visual Storytelling Archive',
        sectionTitle: 'PHOTOGRAPHY & FILMMAKING COLLECTION',
        filmLabel: 'Film',
        filmsPluralLabel: 'Films',
        playLabel: 'Watch Film',
        videoCount: '1 Film',
        twoFilmsCount: '2 Films',
        filmsHeading: 'Films',
        shortsHeading: 'Shorts',
        filmItemLabel: 'Film',
        shortItemLabel: 'Short',
        playVideoAria: 'Play video',
        closeVideoAria: 'Close video player',
      },
      graphicDesignShowcase: {
        eyebrow: 'Editorial & Visual Design Archive',
        sectionTitle: 'GRAPHIC DESIGN',
        posterLabel: 'Poster',
        postersPluralLabel: 'Posters',
        postersCount: '12 Posters',
        allCategoriesLabel: 'All',
        enlargeLabel: 'View Larger',
      },
      uxShowcase: {
        eyebrow: 'UX / UI — Digital Guest Concierge',
        sectionTitle: 'IVY HOTEL OS',
        subtitle: 'Hospitality Product Case Study',
        description:
          'A mobile-first hospitality experience designed to resolve guest needs before they become public complaints.',
        slideLabel: 'Slide',
        slidesCount: '10 Slides',
        enlargeLabel: 'View Larger',
        openPdfLabel: 'Open PDF',
        downloadPdfLabel: 'Download PDF',
        prevSlideAria: 'Previous slide',
        nextSlideAria: 'Next slide',
        viewFromServiceLabel: 'View Case Study',
        projectsHeading: 'MOBILE APPS & WEB DESIGN',
        projectsCount: '9 Interfaces',
        projectsPluralLabel: 'Interfaces',
        allCategoriesLabel: 'All',
        featuredLabel: 'Featured Interface',
      },
      logoDesignShowcase: {
        eyebrow: 'Brand Marks & Symbols',
        sectionTitle: 'LOGO DESIGN',
        logoLabel: 'Logo',
        logosPluralLabel: 'Logos',
        logosCount: '6 Logos',
        enlargeLabel: 'View Larger',
      },
      menuDesignShowcase: {
        eyebrow: 'Restaurant & Hospitality Print',
        sectionTitle: 'MENU DESIGN',
        menuLabel: 'Menu',
        menusPluralLabel: 'Menus',
        menusCount: '9 Menus',
        enlargeLabel: 'View Larger',
      },
      flyerDesignShowcase: {
        eyebrow: 'Events, Nightlife & Campaigns',
        sectionTitle: 'FLYER DESIGN',
        flyerLabel: 'Flyer',
        flyersPluralLabel: 'Flyers',
        flyersCount: '9 Flyers',
        allCategoriesLabel: 'All',
        enlargeLabel: 'View Larger',
      },
    },
    achievements: {
      eyebrow: 'Digital Reach',
      titleLine1: 'SOCIAL MEDIA &',
      titleLine2: 'DIGITAL REACH',
      watermark: 'REACH',
      subtitle: 'Selected reach figures from Instagram and YouTube.',
      instagramLabel: 'Single Instagram Reel Views',
      instagramAccuracy:
        'Approximately 103,000 views on ONE Instagram Reel — not total account views.',
      visitProfile: 'Visit Profile',
      youtubeChannelName: 'YouTube Channel',
      youtubeViewsLabel: 'TOTAL CHANNEL VIEWS',
      youtubeViewsContext:
        'Over 20 million all-time views on original content by Eslam Essam.',
      youtubeSubsLabel: 'Channel Subscribers',
      youtubeSubsContext: 'Approximately 41,000 YouTube channel subscribers.',
      visitChannel: 'Visit YouTube Channel',
    },
    services: {
      eyebrow: 'Capabilities',
      title: 'SERVICES',
      subtitle:
        'Eight creative and digital disciplines combining strategic clarity, editorial craft, and production discipline.',
      items: {
        '01': {
          title: 'Digital Marketing',
          summary:
            'Structured campaign direction, audience positioning, and creative strategy built for clear digital reach.',
        },
        '02': {
          title: 'Graphic Design',
          summary:
            'Editorial compositions, campaign visuals, posters, and print-ready assets guided by typographic discipline.',
        },
        '03': {
          title: 'Branding',
          summary:
            'Cohesive visual identity systems, tone direction, and art guidelines designed for long-term consistency.',
        },
        '04': {
          title: 'Photography',
          summary:
            'Editorial, portrait, and commercial photography focused on natural lighting, texture, and authenticity.',
        },
        '05': {
          title: 'Videography & Filmmaking',
          summary:
            'Concept development, camera direction, filming, and narrative editing for high-retention visual stories.',
        },
        '06': {
          title: 'Web Design',
          summary:
            'Modern responsive websites balancing sculptural visual presence with fast performance on desktop and mobile.',
        },
        '07': {
          title: 'UX/UI Design',
          summary:
            'Clear information architecture, thoughtful interaction flows, and refined interface systems for digital products.',
        },
        '08': {
          title: 'Creative Content Production',
          summary:
            'End-to-end visual production aligning story, design, motion, and distribution strategy under one direction.',
        },
      },
    },
    experience: {
      eyebrow: 'Experience',
      title: 'EXPERIENCE',
      items: {
        '01': {
          organization: 'Ivy Cyrene Hotels',
          location: 'Sharm El Sheikh',
          period: '2023–Present',
          role: 'Graphic Designer | Digital Marketing & Creative Content Specialist',
          summary:
            'Design, marketing materials, hotel photography, video production, social media content, advertising campaigns.',
        },
        '02': {
          organization: 'CBC',
          period: '2021–2022',
          role: 'Graphic Designer',
        },
        '03': {
          organization: 'Freelance',
          period: '2017–2022',
          summary:
            'Graphic design, web design, digital advertising, collaborations in Europe and the Gulf.',
        },
      },
    },
    skills: {
      eyebrow: 'Tools & Software',
      title: 'SKILLS',
    },
    education: {
      eyebrow: 'Credentials',
      title: 'EDUCATION & TRAINING',
      items: {
        '01': {
          title: 'Higher Diploma in Tourism & Hotel Management',
        },
        '02': {
          title: 'Web Design Training',
          institution: 'Canadian University in Egypt',
        },
        '03': {
          title: 'Adobe Photoshop Training',
          institution: 'Adobe Campaign Egypt',
        },
        '04': {
          title: 'Graphic Design Training',
          institution: 'Russian Cultural Center',
        },
      },
    },
    languages: {
      eyebrow: 'Communication',
      title: 'LANGUAGES',
      items: {
        '01': {
          language: 'Arabic',
          proficiency: 'Native',
        },
        '02': {
          language: 'English',
          proficiency: 'Very good speaking, good reading and writing',
        },
        '03': {
          language: 'Russian',
          proficiency: 'Good speaking',
        },
      },
    },
    contact: {
      eyebrow: 'Direct Contact',
      heading: 'LET’S WORK TOGETHER',
      subtitle:
        'Available for digital marketing, branding, graphic design, photography, filmmaking, web design, and UX/UI collaborations.',
      whatsappPhoneLabel: 'WhatsApp Phone',
      whatsappButton: 'LET’S TALK ON WHATSAPP',
      emailLabel: 'Email',
      emailButton: 'SEND AN EMAIL',
      instagramLabel: 'Instagram',
      instagramButton: 'INSTAGRAM',
      backToTop: 'Back to Top',
    },
  },
  ar: {
    documentTitle: 'إسلام عصام — التسويق الرقمي، صناعة الأفلام والتصميم الجرافيكي',
    brandName: 'إسلام عصام',
    logoAria: 'الرئيسية — إسلام عصام',
    openMenuAria: 'فتح القائمة',
    closeMenuAria: 'إغلاق القائمة',
    primaryNavAria: 'التنقل الرئيسي',
    mobileNavAria: 'قائمة الجوال',
    mobileMenuFooter: 'إسلام عصام — ملف الأعمال',
    switchToLabel: 'EN',
    switchToAria: 'Switch language to English',
    nav: {
      about: 'من أنا',
      work: 'أعمال مختارة',
      achievements: 'الإنجازات',
      services: 'الخدمات',
      experience: 'الخبرات',
      skills: 'المهارات',
      education: 'التعليم',
      languages: 'اللغات',
      contact: 'تواصل معي',
    },
    hero: {
      ariaLabel: 'الواجهة الرئيسية — إسلام عصام',
      topLeft: 'ملف أعمال تحريري',
      topRight: 'إخراج سينمائي وحرفية بصرية',
      disciplineLine: 'تسويق رقمي • صناعة أفلام • تصميم جرافيك',
      inspectPortraitAria: 'عرض صورة إسلام عصام بالدقة الكاملة',
      fullPosterBadge: 'البوستر الكامل',
      viewFullPoster: 'عرض البوستر الكامل',
      scrollLabel: 'اسحب للأسفل',
    },
    posterVariants: {
      clean: {
        label: 'الصورة الشخصية',
        alt: 'صورة شخصية بالأبيض والأسود لإسلام عصام بملامح واضحة',
      },
      outlined: {
        label: 'بوستر الخطوط',
        alt: 'البوستر التحريري المميز لإسلام عصام مع خطوط الكتابة',
      },
    },
    lightbox: {
      dialogAria: 'بوستر إسلام عصام الشخصي',
      closeAria: 'إغلاق الصورة',
      switchTablistAria: 'التبديل بين نسخ البوستر',
    },
    about: {
      eyebrow: 'نبذة عني',
      title: 'من أنا',
      roleLabel: 'متخصص تسويق رقمي وتكنولوجيا إبداعية',
      bio: 'أنا إسلام عصام، مبدع متعدد التخصصات أعمل في مجالات التسويق الرقمي والتصميم الجرافيكي والهوية البصرية والتصوير الفوتوغرافي وصناعة الأفلام وتصميم المواقع وتجربة وواجهة المستخدم (UX/UI). أجمع بين التفكير الإبداعي والسرد البصري والتكنولوجيا لتقديم تجارب بصرية ورقمية هادفة.',
      pillars: [
        { label: 'النهج', value: 'استراتيجية يقودها الوضوح البصري' },
        { label: 'المجالات', value: 'تسويق، أفلام، تصميم وويب' },
        { label: 'الأسلوب', value: 'بساطة سينمائية وتحريرية' },
      ],
      openPosterButton: 'فتح البوستر الكامل',
      posterTablistAria: 'نسخة البوستر',
      enlargeLabel: 'تكبير',
    },
    work: {
      eyebrow: 'دراسات حالة ومجموعات',
      title: 'أعمال مختارة',
      subtitle: 'مشاريع ومجموعات مختارة.',
      filterTablistAria: 'تصفية المشاريع حسب الفئة',
      filters: {
        ALL: 'الكل',
        HOSPITALITY: 'الضيافة',
        BRANDING: 'الهوية البصرية',
        PHOTOGRAPHY: 'تصوير وأفلام',
        DESIGN: 'تصميم جرافيك',
        UXUI: 'تجربة المستخدم UX/UI',
        LOGO: 'تصميم الشعارات',
        MENU: 'تصميم المنيوهات',
        FLYER: 'تصميم الفلايرات',
      },
      verifiedBadge: 'نتيجة موثّقة',
      comingSoon: 'قريباً',
      caseStudyCta: 'تفاصيل المشروع',
      projects: {
        'ivy-cyrene-hotels': {
          title: 'Ivy Cyrene Hotels',
          category: 'حملة ضيافة',
          role: 'التصميم الجرافيكي، التصوير الفوتوغرافي، تصوير الفيديو والتسويق الرقمي',
        },
        'branding-visual-identity': {
          title: 'الهوية البصرية والعلامة التجارية',
          category: 'مجموعة أنظمة هوية',
        },
        'photography-filmmaking-collection': {
          title: 'مجموعة التصوير وصناعة الأفلام',
          category: 'أرشيف السرد البصري',
        },
        'graphic-design-collection': {
          title: 'مجموعة التصميم الجرافيكي',
          category: 'أرشيف التصميم التحريري والبصري',
        },
      },
      modal: {
        closeAria: 'إغلاق تفاصيل المشروع',
        roleLabel: 'الدور',
        overviewLabel: 'نظرة عامة',
        challengeLabel: 'التحدي',
        approachLabel: 'المنهج الإبداعي',
        verifiedResultsLabel: 'النتائج الموثّقة',
        mediaLabel: 'الوسائط',
        comingSoon: 'قريباً',
        previousProject: 'المشروع السابق',
        nextProject: 'المشروع التالي',
      },
      brandingShowcase: {
        eyebrow: 'عرض مختار',
        sectionTitle: 'الهوية البصرية والعلامة التجارية',
        projectTitle: 'ivy Hotel',
        projectDescription: '',
        plateLabel: 'صورة',
        enlargeLabel: 'عرض بالحجم الكامل',
        visualsCount: '11 صور',
        closeAria: 'إغلاق عارض الصور',
        prevAria: 'الصورة السابقة',
        nextAria: 'الصورة التالية',
        challengeLabel: 'التحدي',
        solutionLabel: 'الحل',
        overviewLabel: 'نظرة عامة',
        paletteLabel: 'لوحة الألوان',
        applicationsLabel: 'التطبيقات',
        scopeLabel: 'نطاق العمل',
        imageAlts: [
          'عرض نظام الهوية البصرية — منظور أمامي تحريري',
          'عرض نظام الهوية البصرية — منظور مائل تحريري',
          'لوحة الهوية البصرية لمشروع Bitez | Food Delivery باللون العنابي والرمز الحلزوني',
          'لوحة الهوية البصرية لمشروع Velo | Delivery Services بنظام ألوان أخضر متناسق من التطبيق إلى مركبات التوصيل',
          'لوحة الهوية البصرية لمشروع Sunny Soul | Family Photography بخطوط مرحة ورسوم عائلية ولوحة ألوان دافئة بالأحمر والأزرق والكريمي',
          'لوحة الهوية البصرية لمشروع Flour Fold | Bakery & Coffee بشخصية كرواسون مبتسمة وماشية وخطوط زرقاء مرحة ولوحة ألوان دافئة',
          'لوحة الهوية البصرية لمشروع Nordic | Creative Studio برمز موجة بسيط ولوحة ألوان طبيعية هادئة من الزيتوني والحجري مع دليل الهوية وتطبيقات العلامة',
          'لوحة الهوية البصرية لمشروع Sola Roast | Coffee Roastery مع دمج حبة القهوة داخل الشعار النصي وتغليف باللون الأخضر الداكن والكريمي',
          'لوحة الهوية البصرية لمشروع Verna Studio | Design Studio بخطوط انسيابية وألوان عالية التباين تجمع الأخضر الداكن والعنبري الدافئ والكريمي',
          'لوحة الهوية البصرية لمشروع Clara M | Clinical Psychologist بدرجات ألوان ترابية دافئة وخطوط انسيابية ناعمة مع مطبوعات هادئة',
          'لوحة الهوية البصرية لمشروع Raw Truth | Fashion Brand Identity بمونوغرام RT متداخل وشارة درع وجاكيت دنيم وقبعة بوكيت وزجاجة عطر ولوحة إعلانية ولوحة ألوان الأحمر الداكن والدنيم',
        ],
      },
      filmmakingShowcase: {
        eyebrow: 'أرشيف السرد البصري',
        sectionTitle: 'مجموعة التصوير وصناعة الأفلام',
        filmLabel: 'فيلم',
        filmsPluralLabel: 'أفلام',
        playLabel: 'مشاهدة الفيديو',
        videoCount: 'فيديو واحد',
        twoFilmsCount: 'فيديوهان',
        filmsHeading: 'الأفلام',
        shortsHeading: 'الشورتس',
        filmItemLabel: 'فيلم',
        shortItemLabel: 'شورت',
        playVideoAria: 'تشغيل الفيديو',
        closeVideoAria: 'إغلاق مشغل الفيديو',
      },
      graphicDesignShowcase: {
        eyebrow: 'أرشيف التصميم التحريري والبصري',
        sectionTitle: 'التصميم الجرافيكي',
        posterLabel: 'بوستر',
        postersPluralLabel: 'بوسترات',
        postersCount: '12 بوستر',
        allCategoriesLabel: 'الكل',
        enlargeLabel: 'عرض بالحجم الكامل',
      },
      uxShowcase: {
        eyebrow: 'تجربة وواجهة المستخدم (UX/UI) — خدمة الضيوف الرقمية',
        sectionTitle: 'IVY HOTEL OS',
        subtitle: 'دراسة حالة منتج ضيافة رقمي',
        description:
          'تجربة ضيافة موجّهة للهاتف مصممة لمعالجة احتياجات النزلاء قبل تحوّلها إلى شكاوى عامة.',
        slideLabel: 'شريحة',
        slidesCount: '10 شرائح',
        enlargeLabel: 'عرض بالحجم الكامل',
        openPdfLabel: 'فتح ملف PDF',
        downloadPdfLabel: 'تحميل PDF',
        prevSlideAria: 'الشريحة السابقة',
        nextSlideAria: 'الشريحة التالية',
        viewFromServiceLabel: 'عرض دراسة الحالة',
        projectsHeading: 'تطبيقات الجوال وتصميم المواقع',
        projectsCount: '9 تصاميم',
        projectsPluralLabel: 'تصاميم',
        allCategoriesLabel: 'الكل',
        featuredLabel: 'مشروع مميّز',
      },
      logoDesignShowcase: {
        eyebrow: 'العلامات والرموز البصرية',
        sectionTitle: 'تصميم الشعارات',
        logoLabel: 'شعار',
        logosPluralLabel: 'شعارات',
        logosCount: '6 شعارات',
        enlargeLabel: 'عرض بالحجم الكامل',
      },
      menuDesignShowcase: {
        eyebrow: 'تصميم قوائم المطاعم والضيافة',
        sectionTitle: 'تصميم المنيوهات',
        menuLabel: 'منيو',
        menusPluralLabel: 'منيوهات',
        menusCount: '9 منيوهات',
        enlargeLabel: 'عرض بالحجم الكامل',
      },
      flyerDesignShowcase: {
        eyebrow: 'الفعاليات والحملات الفنية',
        sectionTitle: 'تصميم الفلايرات',
        flyerLabel: 'فلاير',
        flyersPluralLabel: 'فلايرات',
        flyersCount: '9 فلايرات',
        allCategoriesLabel: 'الكل',
        enlargeLabel: 'عرض بالحجم الكامل',
      },
    },
    achievements: {
      eyebrow: 'الوصول الرقمي',
      titleLine1: 'وسائل التواصل',
      titleLine2: 'والوصول الرقمي',
      watermark: 'الوصول',
      subtitle: 'أرقام وصول مختارة من Instagram وYouTube.',
      instagramLabel: 'مشاهدات Reel واحد على Instagram',
      instagramAccuracy:
        'حوالي 103,000 مشاهدة على Reel واحد فقط على Instagram — وليس إجمالي مشاهدات الحساب.',
      visitProfile: 'زيارة الحساب',
      youtubeChannelName: 'قناة YouTube',
      youtubeViewsLabel: 'إجمالي مشاهدات القناة',
      youtubeViewsContext:
        'أكثر من 20 مليون مشاهدة على المحتوى الأصلي لإسلام عصام.',
      youtubeSubsLabel: 'مشتركو القناة',
      youtubeSubsContext: 'حوالي 41,000 مشترك على قناة YouTube.',
      visitChannel: 'زيارة قناة اليوتيوب',
    },
    services: {
      eyebrow: 'التخصصات',
      title: 'الخدمات',
      subtitle: 'ثمانية تخصصات إبداعية ورقمية تجمع بين الوضوح الاستراتيجي والحرفية التحريرية والانضباط الإنتاجي.',
      items: {
        '01': {
          title: 'التسويق الرقمي',
          summary: 'توجيه حملات منظم وتحديد موقع الجمهور واستراتيجية إبداعية لتحقيق وصول رقمي واضح.',
        },
        '02': {
          title: 'التصميم الجرافيكي',
          summary: 'تكوينات تحريرية وتصميمات حملات وملصقات ومواد جاهزة للطباعة وفق انضباط طباعي دقيق.',
        },
        '03': {
          title: 'الهوية البصرية',
          summary: 'أنظمة هوية بصرية متماسكة وتوجيه نبرة وأدلة فنية مصممة للاستمرارية طويلة الأمد.',
        },
        '04': {
          title: 'التصوير الفوتوغرافي',
          summary: 'تصوير تحريري وشخصي وتجاري يركز على الإضاءة الطبيعية والملمس والأصالة.',
        },
        '05': {
          title: 'تصوير الفيديو وصناعة الأفلام',
          summary: 'تطوير الفكرة وإخراج الكاميرا والتصوير والمونتاج السردي لقصص بصرية جذابة.',
        },
        '06': {
          title: 'تصميم المواقع',
          summary: 'مواقع حديثة متجاوبة توازن بين الحضور البصري اللافت والأداء السريع على الكمبيوتر والجوال.',
        },
        '07': {
          title: 'تصميم UX/UI',
          summary: 'هيكلة معلومات واضحة وتدفقات تفاعل مدروسة وأنظمة واجهات متقنة للمنتجات الرقمية.',
        },
        '08': {
          title: 'إنتاج المحتوى الإبداعي',
          summary: 'إنتاج بصري متكامل يوحّد القصة والتصميم والحركة واستراتيجية النشر تحت رؤية واحدة.',
        },
      },
    },
    experience: {
      eyebrow: 'الخبرات',
      title: 'الخبرات العملية',
      items: {
        '01': {
          organization: 'Ivy Cyrene Hotels',
          location: 'شرم الشيخ',
          period: '2023–حتى الآن',
          role: 'مصمم جرافيك | متخصص تسويق رقمي ومحتوى إبداعي',
          summary:
            'التصميم، المواد التسويقية، التصوير الفندقي، إنتاج الفيديو، محتوى منصات التواصل الاجتماعي، والحملات الإعلانية.',
        },
        '02': {
          organization: 'CBC',
          period: '2021–2022',
          role: 'مصمم جرافيك',
        },
        '03': {
          organization: 'عمل حر',
          period: '2017–2022',
          summary: 'التصميم الجرافيكي، تصميم المواقع، الإعلانات الرقمية، وتعاونات في أوروبا والخليج.',
        },
      },
    },
    skills: {
      eyebrow: 'الأدوات والبرامج',
      title: 'المهارات',
    },
    education: {
      eyebrow: 'المؤهلات',
      title: 'التعليم والتدريب',
      items: {
        '01': {
          title: 'دبلوم عالٍ في السياحة والفنادق',
        },
        '02': {
          title: 'تدريب تصميم المواقع',
          institution: 'الجامعة الكندية في مصر',
        },
        '03': {
          title: 'تدريب Adobe Photoshop',
          institution: 'Adobe Campaign Egypt',
        },
        '04': {
          title: 'تدريب التصميم الجرافيكي',
          institution: 'المركز الثقافي الروسي',
        },
      },
    },
    languages: {
      eyebrow: 'التواصل',
      title: 'اللغات',
      items: {
        '01': {
          language: 'العربية',
          proficiency: 'اللغة الأم',
        },
        '02': {
          language: 'الإنجليزية',
          proficiency: 'تحدث جيد جداً، قراءة وكتابة جيدتان',
        },
        '03': {
          language: 'الروسية',
          proficiency: 'تحدث جيد',
        },
      },
    },
    contact: {
      eyebrow: 'تواصل مباشر',
      heading: 'لنعمل معاً',
      subtitle:
        'متاح للتعاون في التسويق الرقمي والهوية البصرية والتصميم الجرافيكي والتصوير الفوتوغرافي وصناعة الأفلام وتصميم المواقع وUX/UI.',
      whatsappPhoneLabel: 'رقم WhatsApp',
      whatsappButton: 'تواصل معي عبر WhatsApp',
      emailLabel: 'البريد الإلكتروني',
      emailButton: 'أرسل بريداً إلكترونياً',
      instagramLabel: 'Instagram',
      instagramButton: 'Instagram',
      backToTop: 'العودة للأعلى',
    },
  },
};
