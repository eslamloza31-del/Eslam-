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
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'education', label: 'EDUCATION', href: '#education' },
  { id: 'languages', label: 'LANGUAGES', href: '#languages' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
] as const;

export const NAV_LINKS = NAV_ITEMS.map((item) => item.label);

export type ProjectFilterId =
  | 'ALL'
  | 'HOSPITALITY'
  | 'BRANDING'
  | 'PHOTOGRAPHY'
  | 'DESIGN'
  | 'UXUI'
  | 'LOGO'
  | 'MENU'
  | 'FLYER';

export interface ProjectMediaSlot {
  readonly id: string;
  readonly kind: 'image' | 'video';
  readonly label: string;
  readonly aspect: 'landscape' | 'portrait' | 'square';
  readonly src?: string;
  readonly fallbackSrc?: string;
  readonly poster?: string;
  readonly duration?: string;
  readonly alt?: string;
}

export const BRANDING_PROJECT_IMAGES = [
  {
    id: 'branding-slot-1',
    code: '01',
    src: '/assets/aistudio/D1C037FE-B28C-4A71-ACF9-62ABE66A1474_afa72539.jpeg',
    alt: 'Brand identity system presentation — front editorial view',
  },
  {
    id: 'branding-slot-2',
    code: '02',
    src: '/assets/aistudio/6BF77F69-E971-4A5A-91A2-EB27707B2590_584e3ec3.jpeg',
    alt: 'Brand identity system presentation — angled editorial view',
  },
  {
    id: 'branding-slot-3',
    code: '03',
    src: '/assets/aistudio/761B6C77-17C9-4126-8DA0-8FD887102465_f59441be.jpeg',
    alt: 'Bitez | Food Delivery brand identity board featuring burgundy palette and spiral symbol',
    title: {
      en: 'Bitez | Food Delivery',
      ar: 'Bitez | Food Delivery',
    },
    challenge: {
      en: 'Stand out in a crowded market.',
      ar: 'التميز في سوق مزدحم وتنافسي.',
    },
    solution: {
      en: 'A bold burgundy palette and a memorable spiral symbol.',
      ar: 'لوحة ألوان عنابية جريئة مع رمز حلزوني مميز وسهل التذكر.',
    },
    aspect: 'portrait' as const,
  },
  {
    id: 'branding-slot-4',
    code: '04',
    src: '/assets/aistudio/1E9D5AE0-E0C5-4784-88A6-A73522B309E6_fb5af899.jpeg',
    alt: 'Velo | Delivery Services brand identity board featuring a consistent green visual system from mobile app to delivery vehicles',
    title: {
      en: 'Velo | Delivery Services',
      ar: 'Velo | Delivery Services',
    },
    challenge: {
      en: 'Build trust and reliability.',
      ar: 'بناء الثقة والموثوقية لدى العملاء.',
    },
    solution: {
      en: 'A consistent green system, from app to vehicles.',
      ar: 'نظام هوية خضراء متناسق يمتد من التطبيق إلى مركبات التوصيل.',
    },
    aspect: 'portrait' as const,
  },
  {
    id: 'branding-slot-5',
    code: '05',
    src: '/assets/aistudio/A4E99034-3400-4A94-9354-C5E97D339AFC_17171c42.jpeg',
    alt: 'Sunny Soul | Family Photography brand identity board featuring playful lettering, family submark illustration, and warm red, blue, and cream palette',
    title: {
      en: 'Sunny Soul | Family Photography',
      ar: 'Sunny Soul | Family Photography',
    },
    challenge: {
      en: 'Capture warmth and connection.',
      ar: 'إبراز الدفء والترابط العائلي.',
    },
    solution: {
      en: 'Playful lettering and family illustrations.',
      ar: 'خطوط مرحة ورسوم توضيحية عائلية.',
    },
    aspect: 'portrait' as const,
  },
  {
    id: 'branding-slot-6',
    code: '06',
    src: '/assets/aistudio/9F9382E7-C8AE-4784-A624-538C29241E07_56952232.jpeg',
    alt: 'Flour Fold | Bakery & Coffee brand identity board featuring a smiling walking croissant mascot, playful royal blue lettering, and warm bakery palette',
    title: {
      en: 'Flour Fold | Bakery & Coffee',
      ar: 'Flour Fold | Bakery & Coffee',
    },
    challenge: {
      en: 'Give the brand a friendly personality.',
      ar: 'منح العلامة التجارية شخصية ودودة وقريبة من الناس.',
    },
    solution: {
      en: 'A smiling, walking croissant mascot.',
      ar: 'شخصية كرواسون مبتسمة وماشية تمثّل العلامة.',
    },
    aspect: 'portrait' as const,
  },
  {
    id: 'branding-slot-7',
    code: '07',
    src: '/assets/aistudio/95742439-1E90-426B-938A-70F35303F78D_9cebca33.jpeg',
    alt: 'Nordic | Creative Studio brand identity board featuring a minimalist wave symbol, calm olive and stone palette, brand guidelines, tote bag, and social presence',
    title: {
      en: 'Nordic | Creative Studio',
      ar: 'Nordic | Creative Studio',
    },
    challenge: {
      en: 'Express clarity through simplicity.',
      ar: 'التعبير عن الوضوح من خلال البساطة.',
    },
    solution: {
      en: 'A wave symbol and calm, natural colors.',
      ar: 'رمز موجة مع ألوان طبيعية وهادئة.',
    },
    aspect: 'portrait' as const,
  },
  {
    id: 'branding-slot-8',
    code: '08',
    src: '/assets/aistudio/A3FA4E94-946A-48B4-BEB0-FEF723A4F017_b333af49.jpeg',
    alt: 'Sola Roast | Coffee Roastery brand identity board featuring a coffee bean integrated into the logotype with deep forest green and cream packaging',
    title: {
      en: 'Sola Roast | Coffee Roastery',
      ar: 'Sola Roast | Coffee Roastery',
    },
    challenge: {
      en: 'Make coffee the heart of the identity.',
      ar: 'جعل القهوة قلب الهوية البصرية وجوهرها.',
    },
    solution: {
      en: 'A coffee bean built into the logotype.',
      ar: 'دمج حبة قهوة داخل تصميم الشعار النصي.',
    },
    aspect: 'portrait' as const,
  },
  {
    id: 'branding-slot-9',
    code: '09',
    src: '/assets/aistudio/96290D22-BD8D-47D0-BD03-8BC32F150F72_4b74ff78.jpeg',
    alt: 'Verna Studio | Design Studio brand identity board featuring fluid hand-lettered typography with high-contrast deep forest green, amber gold, and cream',
    title: {
      en: 'Verna Studio | Design Studio',
      ar: 'Verna Studio | Design Studio',
    },
    challenge: {
      en: 'Showcase creative energy.',
      ar: 'إبراز الطاقة الإبداعية للعلامة.',
    },
    solution: {
      en: 'Fluid lettering and high-contrast colors.',
      ar: 'خطوط انسيابية وألوان عالية التباين.',
    },
    aspect: 'portrait' as const,
  },
  {
    id: 'branding-slot-10',
    code: '10',
    src: '/assets/aistudio/2F712179-4E73-4612-9BA8-7EA8DEC5FDF8_54edb9a1.jpeg',
    alt: 'Clara M | Clinical Psychologist brand identity board featuring earthy chocolate and cream tones, soft flowing monogram, and calm editorial stationery',
    title: {
      en: 'Clara M | Clinical Psychologist',
      ar: 'Clara M | Clinical Psychologist',
    },
    challenge: {
      en: 'Create a sense of safety and calm.',
      ar: 'خلق إحساس بالأمان والهدوء.',
    },
    solution: {
      en: 'Earthy tones and soft, flowing lines.',
      ar: 'درجات ألوان ترابية وخطوط ناعمة وانسيابية.',
    },
    aspect: 'portrait' as const,
  },
  {
    id: 'branding-slot-11',
    code: '11',
    src: '/assets/aistudio/9556AE40-4C3E-4082-8DF5-9F9A165A3306_c3eced73.jpeg',
    alt: 'Raw Truth | Fashion Brand Identity board featuring interlocking RT monogram, shield badge, denim jacket, bucket hat, perfume bottle, outdoor billboard, and deep red and denim color palette',
    title: {
      en: 'Raw Truth | Fashion Brand Identity',
      ar: 'Raw Truth | Fashion Brand Identity',
    },
    overview: {
      en: 'A visual identity for a denim-inspired fashion brand built on honesty, confidence and boldness.',
      ar: 'هوية بصرية لعلامة أزياء مستوحاة من الدنيم، تقوم على الصدق والثقة والجرأة.',
    },
    challenge: {
      en: 'Create a strong, recognizable identity that stays consistent across clothing, fragrance and advertising.',
      ar: 'إنشاء هوية قوية وسهلة التمييز تحافظ على تناسقها عبر الملابس والعطور والإعلانات.',
    },
    solution: {
      en: 'An interlocking RT monogram, supported by a shield badge and expressive script lettering.',
      ar: 'مونوغرام RT متداخل مدعوم بشارة درع وخط يدوي معبّر.',
    },
    palette: [
      { hex: '#D11A2A', name: { en: 'Deep Red', ar: 'أحمر داكن' } },
      { hex: '#1A080C', name: { en: 'Dark Burgundy', ar: 'عنابي غامق' } },
      { hex: '#E8ECF2', name: { en: 'Off-White', ar: 'أبيض مائل للرمادي' } },
      { hex: '#162942', name: { en: 'Navy Denim', ar: 'كحلي دنيم' } },
      { hex: '#516A8C', name: { en: 'Washed Blue', ar: 'أزرق مغسول' } },
    ],
    applications: {
      en: 'Denim jacket, bucket hat, perfume bottle and billboard.',
      ar: 'جاكيت دنيم، قبعة بوكيت، زجاجة عطر، ولوحة إعلانية.',
    },
    scope: {
      en: 'Logo Design · Visual Identity · Apparel · Packaging',
      ar: 'تصميم الشعار · الهوية البصرية · الملابس · التغليف',
    },
    aspect: 'portrait' as const,
  },
] as const;

export type GraphicDesignCategoryId = 'tourism' | 'arabic-typography' | 'art-editorial';

export interface GraphicDesignCategoryDef {
  readonly id: GraphicDesignCategoryId;
  readonly code: string;
  readonly title: { readonly en: string; readonly ar: string };
}

export interface GraphicDesignPosterDef {
  readonly id: string;
  readonly code: string;
  readonly categoryId: GraphicDesignCategoryId;
  readonly src: string;
  readonly aspect: 'portrait' | 'landscape' | 'square';
  readonly title: { readonly en: string; readonly ar: string };
  readonly description: { readonly en: string; readonly ar: string };
  readonly alt: { readonly en: string; readonly ar: string };
}

export const GRAPHIC_DESIGN_CATEGORIES: readonly GraphicDesignCategoryDef[] = [
  {
    id: 'tourism',
    code: '01',
    title: {
      en: 'Tourism & Destinations',
      ar: 'السياحة والوجهات',
    },
  },
  {
    id: 'arabic-typography',
    code: '02',
    title: {
      en: 'Arabic Typography',
      ar: 'التايبوجرافي العربي',
    },
  },
  {
    id: 'art-editorial',
    code: '03',
    title: {
      en: 'Art & Editorial Posters',
      ar: 'البوسترات الفنية والتحريرية',
    },
  },
] as const;

export const GRAPHIC_DESIGN_POSTERS: readonly GraphicDesignPosterDef[] = [
  {
    id: 'gd-01-visit-siwa',
    code: '01',
    categoryId: 'tourism',
    src: '/assets/aistudio/IMG_7302_5542842a.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Visit Siwa',
      ar: 'Visit Siwa',
    },
    description: {
      en: 'A visual identity inspired by Egypt’s hidden oasis.',
      ar: 'هوية بصرية مستوحاة من واحة مصر الخفية.',
    },
    alt: {
      en: 'Visit Siwa travel poster featuring golden desert typography behind an oasis gate and lone traveler',
      ar: 'بوستر Visit Siwa السياحي بخطوط صحراوية ذهبية خلف بوابة الواحة ومسافر في الرمال',
    },
  },
  {
    id: 'gd-02-visit-fayoum',
    code: '02',
    categoryId: 'tourism',
    src: '/assets/aistudio/64003412-1B1B-4931-BE7D-46E45D73FA6D_5a79ffb5.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Visit Fayoum',
      ar: 'Visit Fayoum',
    },
    description: {
      en: 'Nature, craft and heritage in one scene.',
      ar: 'الطبيعة والحرف والتراث في مشهد واحد.',
    },
    alt: {
      en: 'Visit Fayoum travel poster blending pottery artisans, oasis domes, lake sailboats, and warm terracotta display typography',
      ar: 'بوستر Visit Fayoum السياحي يجمع بين صانعي الفخار والقباب الطينية والبحيرة والقوارب الشراعية مع عنوان برتقالي دافئ',
    },
  },
  {
    id: 'gd-03-egypt',
    code: '03',
    categoryId: 'tourism',
    src: '/assets/aistudio/D8AF2A00-6DC3-40E3-892B-6CC722003429_a456ca63.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Egypt',
      ar: 'Egypt',
    },
    description: {
      en: 'Giza’s landmarks built into bold typography.',
      ar: 'معالم الجيزة مدمجة داخل حروف طباعية جريئة.',
    },
    alt: {
      en: 'Egypt typographic poster weaving the Great Pyramid and Sphinx of Giza into monumental sand-toned lettering',
      ar: 'بوستر Egypt الطباعي يدمج أهرامات الجيزة وأبو الهول داخل حروف ضخمة بلون الرمال',
    },
  },
  {
    id: 'gd-04-sharm-el-sheikh',
    code: '04',
    categoryId: 'tourism',
    src: '/assets/aistudio/IMG_7306_b9c08218.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Sharm El-Sheikh',
      ar: 'Sharm El-Sheikh',
    },
    description: {
      en: 'An elegant travel poster where desert meets sea.',
      ar: 'بوستر سياحي أنيق يلتقي فيه الصحراء بالبحر.',
    },
    alt: {
      en: 'Sharm El-Sheikh travel poster with calm Red Sea waters, golden desert mountains at sunset, and refined serif typography',
      ar: 'بوستر Sharm El-Sheikh السياحي يظهر مياه البحر الأحمر الهادئة وجبال الصحراء عند الغروب مع تايبوجرافي أنيق',
    },
  },
  {
    id: 'gd-05-jeddah',
    code: '05',
    categoryId: 'tourism',
    src: '/assets/aistudio/IMG_7308_933f12af.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Jeddah',
      ar: 'Jeddah',
    },
    description: {
      en: 'Al-Balad’s architecture woven into giant letters.',
      ar: 'عمارة جدة التاريخية (البلد) منسوجة داخل حروف عملاقة.',
    },
    alt: {
      en: 'Jeddah Al-Balad historic district poster intertwining ornate wooden roshan balconies with monumental architectural lettering',
      ar: 'بوستر Jeddah لمنطقة البلد التاريخية يدمج الرواشين الخشبية التراثية داخل حروف معمارية ضخمة',
    },
  },
  {
    id: 'gd-06-jewel-of-jordan',
    code: '06',
    categoryId: 'arabic-typography',
    src: '/assets/aistudio/2D3C67E4-B3BF-4D5B-BF0D-59D32D62A857_bd571f60.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Jewel of Jordan',
      ar: 'Jewel of Jordan',
    },
    description: {
      en: 'Flowing Arabic lettering celebrating Petra.',
      ar: 'خط عربي انسيابي يحتفي بمدينة البتراء الوردية.',
    },
    alt: {
      en: 'Jewel of Jordan poster featuring flowing white Arabic calligraphy layered over the rose-red facade of Petra',
      ar: 'بوستر Jewel of Jordan بخط عربي أبيض انسيابي متداخل مع واجهة الخزنة الوردية في البتراء',
    },
  },
  {
    id: 'gd-07-royal-heritage',
    code: '07',
    categoryId: 'arabic-typography',
    src: '/assets/aistudio/8779B240-4164-4EE0-A716-001C35351030_aab951dc.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Royal Heritage',
      ar: 'Royal Heritage',
    },
    description: {
      en: 'Modern lettering against historic architecture.',
      ar: 'حروف عربية حديثة تتناغم مع العمارة التاريخية.',
    },
    alt: {
      en: 'Royal Heritage Saudi Arabia poster with sculptural modern Arabic calligraphy sweeping across a desert stone fortress',
      ar: 'بوستر Royal Heritage للتراث الملكي السعودي بخط عربي حديث ينساب فوق قلعة حجرية تاريخية',
    },
  },
  {
    id: 'gd-08-soaring-cavalier',
    code: '08',
    categoryId: 'art-editorial',
    src: '/assets/aistudio/8DCE9F0E-BE6A-4D68-A4F9-0F3660D00BBC_28bd50fd.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Dream of the Soaring Cavalier',
      ar: 'Dream of the Soaring Cavalier',
    },
    description: {
      en: 'A surreal, upside-down world.',
      ar: 'عالم سريالي مقلوب رأساً على عقب.',
    },
    alt: {
      en: 'Dream of the Soaring Cavalier surreal editorial poster depicting a rider and white horse suspended upside down in a warm patterned room',
      ar: 'بوستر Dream of the Soaring Cavalier السريالي يظهر فارسة وحصاناً أبيض مقلوبَين رأساً على عقب داخل غرفة تراثية دافئة',
    },
  },
  {
    id: 'gd-09-wilderness',
    code: '09',
    categoryId: 'art-editorial',
    src: '/assets/aistudio/BA3ADC49-016C-4C7E-8E45-1C1C5975FC56_a138bc82.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Wilderness',
      ar: 'Wilderness',
    },
    description: {
      en: 'Layered type and nature photography.',
      ar: 'تراكب بين الطباعة الجريئة وتصوير الطبيعة.',
    },
    alt: {
      en: 'Wilderness editorial poster layering deep forest green textured typography behind a stag walking through reflective water',
      ar: 'بوستر Wilderness التحريري يدمج حروفاً خضراء داكنة ذات ملمس بارز خلف أيل يعبر مياهاً عاكسة',
    },
  },
  {
    id: 'gd-10-nostalgia',
    code: '10',
    categoryId: 'art-editorial',
    src: '/assets/aistudio/5E4A95B0-E6B6-480B-B47B-A63ACAE8089C_496e83ce.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Nostalgia',
      ar: 'Nostalgia',
    },
    description: {
      en: 'A tribute to the cassette era.',
      ar: 'تحية بصرية لحقبة أشرطة الكاسيت.',
    },
    alt: {
      en: 'Nostalgia editorial poster showcasing sneakers standing on a vintage boombox above warm coral display typography',
      ar: 'بوستر Nostalgia التحريري يظهر حذاءً كلاسيكياً فوق مسجّل كاسيت قديم مع عنوان مرجاني دافئ',
    },
  },
  {
    id: 'gd-11-listen',
    code: '11',
    categoryId: 'art-editorial',
    src: '/assets/aistudio/66F88BB7-084F-44F6-9C32-A4C352418E24_be0a77c8.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Listen',
      ar: 'Listen',
    },
    description: {
      en: 'A bold retro halftone composition.',
      ar: 'تكوين ريترو جريء بتقنية النقاط الطباعية (Halftone).',
    },
    alt: {
      en: 'Listen bold retro poster featuring a halftone hand holding a cassette tape against a vivid crimson background',
      ar: 'بوستر Listen الجريء بأسلوب ريترو يظهر يداً بتقنية الهالفتون تحمل شريط كاسيت على خلفية حمراء زاهية',
    },
  },
  {
    id: 'gd-12-chill',
    code: '12',
    categoryId: 'art-editorial',
    src: '/assets/aistudio/99584D71-AAB1-4731-B9F6-DD351F83F9A7_519cd893.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Chill',
      ar: 'Chill',
    },
    description: {
      en: 'A playful coffee culture poster.',
      ar: 'بوستر مرح يحتفي بثقافة القهوة والاسترخاء.',
    },
    alt: {
      en: 'Chill coffee culture poster pairing bold orange display type with a relaxed coffee drinker, retro checkerboard, and Coffee Club badge',
      ar: 'بوستر Chill المرح لثقافة القهوة يجمع بين عنوان برتقالي جريء وشاب يستمتع بقهوته مع نقشة شطرنج ريترو',
    },
  },
] as const;

export interface LogoDesignItemDef {
  readonly id: string;
  readonly code: string;
  readonly src: string;
  readonly aspect: 'portrait' | 'landscape' | 'square';
  readonly title: { readonly en: string; readonly ar: string };
  readonly description: { readonly en: string; readonly ar: string };
  readonly alt: { readonly en: string; readonly ar: string };
}

export const LOGO_DESIGN_ITEMS: readonly LogoDesignItemDef[] = [
  {
    id: 'logo-01-asala',
    code: '01',
    src: '/assets/aistudio/57AC08AC-1E69-4811-96C6-959FD3F78E1E_bd983a0b.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Asala',
      ar: 'Asala',
    },
    description: {
      en: 'An arch and Arabic calligraphy inspired by heritage.',
      ar: 'قوس معماري وخط عربي مستوحى من التراث والأصالة.',
    },
    alt: {
      en: 'Asala logo featuring a golden arch framing Arabic calligraphy alongside bilingual wordmarks over a warm dark brown textured backdrop',
      ar: 'شعار أصالة (Asala) يضم قوساً ذهبياً يحتضن خطاً عربياً مع اسم العلامة بالعربية والإنجليزية على خلفية بنية دافئة',
    },
  },
  {
    id: 'logo-02-yasmina',
    code: '02',
    src: '/assets/aistudio/EA3235B3-E21E-4870-8CD0-058F09A78A22_fbef5500.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Yasmina',
      ar: 'Yasmina',
    },
    description: {
      en: 'A portrait framed by geometric ornament.',
      ar: 'بورتريه أنيق مؤطّر بزخرفة هندسية تراثية.',
    },
    alt: {
      en: 'Yasmina logo placing a refined illustrated profile inside an ornate circular geometric medallion above gold bilingual typography on deep navy',
      ar: 'شعار ياسمينة (Yasmina) يضع بورتريهاً جانبياً داخل ميدالية زخرفية هندسية دائرية فوق تايبوجرافي ذهبي على خلفية كحلية داكنة',
    },
  },
  {
    id: 'logo-03-zamara',
    code: '03',
    src: '/assets/aistudio/373BE24B-94F4-4C9D-AE63-48B26FB50E75_27963da8.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Zamara | Rooftop & Bar',
      ar: 'Zamara | Rooftop & Bar',
    },
    description: {
      en: 'Tropical nature drawn in fine lines.',
      ar: 'طبيعة استوائية مرسومة بخطوط دقيقة ومتقنة.',
    },
    alt: {
      en: 'Zamara Rooftop & Bar logo featuring a fine-line square tropical emblem with a jaguar, toucan, palm tree, and waterfall on deep emerald green',
      ar: 'شعار Zamara | Rooftop & Bar يتميز برمز مربع مرسوم بخطوط دقيقة لطبيعة استوائية تضم نمراً وطائر طوقان ونخلة وشلالاً على خلفية خضراء داكنة',
    },
  },
  {
    id: 'logo-04-elixir',
    code: '04',
    src: '/assets/aistudio/87F046A8-C80D-4E79-81AA-BAE54FDCACF8_64fa0803.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Elixir | Bistro',
      ar: 'Elixir | Bistro',
    },
    description: {
      en: 'A golden star emblem with classic type.',
      ar: 'شعار نجمة ذهبية مع تايبوجرافي كلاسيكي راقٍ.',
    },
    alt: {
      en: 'Elixir Bistro & Aperitivo logo showcasing a geometric golden star emblem and classic serif typography set inside a lit fluted wood architectural arch',
      ar: 'شعار Elixir | Bistro يعرض رمز نجمة ذهبية هندسية مع خط سيريف كلاسيكي داخل قوس معماري خشبي مضاء',
    },
  },
  {
    id: 'logo-05-harmony',
    code: '05',
    src: '/assets/aistudio/1077067A-91FD-4EDF-BED4-FCFDC3CD38DC_82b1b2a2.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Harmony | Animal Behaviourist',
      ar: 'Harmony | Animal Behaviourist',
    },
    description: {
      en: 'Organic symbols reflecting balance with nature.',
      ar: 'رموز عضوية تعكس التوازن والانسجام مع الطبيعة.',
    },
    alt: {
      en: 'Harmony animal behaviourist logo featuring a four-quadrant organic symbol mark and soft rounded wordmark overlaid on a sunlit forest path',
      ar: 'شعار Harmony يجمع أربعة رموز عضوية متناغمة مع خط ناعم فوق مشهد طبيعي مضاء بأشعة الشمس في الغابة',
    },
  },
  {
    id: 'logo-06-zaya',
    code: '06',
    src: '/assets/aistudio/46E490AA-857B-4490-8583-40CDCEEEB762_82a59305.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Zaya',
      ar: 'Zaya',
    },
    description: {
      en: 'Flowing letters paired with nature icons.',
      ar: 'حروف انسيابية متناغمة مع أيقونات مستوحاة من الطبيعة.',
    },
    alt: {
      en: 'Zaya logo combining expressive flowing lowercase lettering with five delicate line-drawn nature icons on a warm terracotta linen texture',
      ar: 'شعار Zaya يجمع بين حروف انسيابية دافئة وخمس أيقونات طبيعية دقيقة على خلفية تيراكوتا بنسيج الكتان',
    },
  },
] as const;

export interface MenuDesignItemDef {
  readonly id: string;
  readonly code: string;
  readonly src: string;
  readonly aspect: 'portrait' | 'landscape' | 'square';
  readonly title: { readonly en: string; readonly ar: string };
  readonly description: { readonly en: string; readonly ar: string };
  readonly alt: { readonly en: string; readonly ar: string };
}

export const MENU_DESIGN_ITEMS: readonly MenuDesignItemDef[] = [
  {
    id: 'menu-01-fast-food',
    code: '01',
    src: '/assets/aistudio/0CFFC68A-A9AE-4F6D-8CFC-DA31BF031880_f2ac29fc.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Fast Food Menu',
      ar: 'Fast Food Menu',
    },
    description: {
      en: 'A bold, playful layout with vivid colors and clearly organized food categories.',
      ar: 'تصميم جريء ومرح بألوان حيوية وفئات طعام منظّمة بوضوح.',
    },
    alt: {
      en: 'Fast Food Restaurant menu featuring bold orange typography, checkered accents, burgers, shawarma, pizza, rolls, sides, and drinks',
      ar: 'قائمة مطعم وجبات سريعة بخطوط برتقالية جريئة ونقشة شطرنج وأقسام منظمة للبرجر والشاورما والبيتزا والرولز والمشروبات',
    },
  },
  {
    id: 'menu-02-artisan-pizza',
    code: '02',
    src: '/assets/aistudio/CEF54A34-6DFE-4DF2-8A69-A1C1DB4E3BED_10158683.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Artisan Pizza Menu',
      ar: 'Artisan Pizza Menu',
    },
    description: {
      en: 'A warm design where appetizing imagery and clear pricing take center stage.',
      ar: 'تصميم دافئ تتصدره الصور الشهية والأسعار الواضحة.',
    },
    alt: {
      en: 'Artisan wood-fired pizza menu pairing warm cream watercolor paper and clear prices with a top-down pepperoni basil pizza',
      ar: 'قائمة بيتزا حطب دافئة على خلفية كريمية بألوان مائية ناعمة مع أسعار واضحة وصورة علوية شهية للبيتزا',
    },
  },
  {
    id: 'menu-03-snacks',
    code: '03',
    src: '/assets/aistudio/BDE4A5F5-AD8F-4404-8EE6-4ED381282CB5_31718f63.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Snacks Menu',
      ar: 'Snacks Menu',
    },
    description: {
      en: 'A light, clean layout that makes browsing quick and easy.',
      ar: 'تخطيط خفيف ومنظّم يجعل تصفّح الأصناف سريعاً وسهلاً.',
    },
    alt: {
      en: 'Clean light snacks food menu displaying fries, wraps, loaded nachos, and nuggets with crisp categorized pricing',
      ar: 'قائمة سناكس خفيفة ومنظمة تعرض البطاطس والراب والناشوز والناجتس بأسعار واضحة',
    },
  },
  {
    id: 'menu-04-lolivo',
    code: '04',
    src: '/assets/aistudio/04B0005B-C4FF-4B82-9419-2627AB69207B_75d12a9b.jpeg',
    aspect: 'portrait',
    title: {
      en: 'L’Olivo | Mediterranean Kitchen',
      ar: 'L’Olivo | Mediterranean Kitchen',
    },
    description: {
      en: 'An elegant menu with soft neutral tones and olive branch details.',
      ar: 'قائمة طعام أنيقة بدرجات محايدة هادئة وتفاصيل أغصان الزيتون.',
    },
    alt: {
      en: 'Open double-spread menu for L’Olivo Mediterranean Kitchen with soft neutral cream pages, serif typography, and delicate olive branch illustrations',
      ar: 'قائمة مطعم L’Olivo Mediterranean Kitchen مفتوحة بصفحات كريمية محايدة وخط سيريف أنيق ورسوم أغصان الزيتون',
    },
  },
  {
    id: 'menu-05-the-green-basil',
    code: '05',
    src: '/assets/aistudio/C7A4A141-D198-4E02-9D54-0C09A286157B_c2b6a2df.jpeg',
    aspect: 'portrait',
    title: {
      en: 'The Green Basil | Bistro & Kitchen',
      ar: 'The Green Basil | Bistro & Kitchen',
    },
    description: {
      en: 'A refined botanical design in deep green and gold.',
      ar: 'تصميم نباتي راقٍ باللونين الأخضر الداكن والذهبي.',
    },
    alt: {
      en: 'Multi-panel menu presentation for The Green Basil Bistro & Kitchen combining deep forest green covers, fine gold botanical linework, and cream interior spread',
      ar: 'عرض متعدد اللوحات لقائمة The Green Basil Bistro & Kitchen يجمع اللون الأخضر الداكن والزخارف النباتية الذهبية مع صفحة داخلية كريمية',
    },
  },
  {
    id: 'menu-06-thyme-and-hearth',
    code: '06',
    src: '/assets/aistudio/8088994B-1776-4215-9480-3C8A32231A32_ec8f4807.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Thyme & Hearth',
      ar: 'Thyme & Hearth',
    },
    description: {
      en: 'A cozy menu identity with expressive lettering and illustrated patterns.',
      ar: 'هوية قائمة طعام دافئة بحروف معبّرة وأنماط مرسومة يدوياً.',
    },
    alt: {
      en: 'Thyme & Hearth four-panel menu identity featuring wavy gold stripes, expressive warm lettering, clean inner menu page, and hand-drawn food doodle pattern',
      ar: 'هوية قائمة Thyme & Hearth بأربع لوحات تجمع الخطوط الذهبية المتموجة والخط الدافئ والصفحة الداخلية ونمط الرسوم اليدوية',
    },
  },
  {
    id: 'menu-07-la-trinchera',
    code: '07',
    src: '/assets/aistudio/27CD3D34-D0F6-4C1D-8B41-16F479C38A88_e56dc3b0.jpeg',
    aspect: 'portrait',
    title: {
      en: 'La Trinchera | Burgers',
      ar: 'La Trinchera | Burgers',
    },
    description: {
      en: 'A multi-page menu with a rustic, energetic street food style.',
      ar: 'قائمة متعددة الصفحات بطابع أطعمة الشارع الريفي والحيوي.',
    },
    alt: {
      en: 'La Trinchera multi-page burger menu showcasing dark cover badge and four rustic kraft and warm-orange energetic street food interior pages',
      ar: 'قائمة La Trinchera للبرجر متعددة الصفحات بشعار غلاف داكن وأربع صفحات داخلية بطابع أطعمة الشارع الحيوي',
    },
  },
  {
    id: 'menu-08-brasa-and-alma',
    code: '08',
    src: '/assets/aistudio/D3687397-FB8A-45C6-9F8F-C338D6DE2774_afa02e87.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Brasa & Alma | Grill',
      ar: 'Brasa & Alma | Grill',
    },
    description: {
      en: 'A charcoal and cream menu inspired by the character of flame grilling.',
      ar: 'قائمة بألوان الفحمي والكريمي مستوحاة من طابع الشواء على اللهب.',
    },
    alt: {
      en: 'Brasa & Alma flame-grill multi-page menu pairing a charcoal flame emblem cover with four cream and charcoal structured food pages',
      ar: 'قائمة Brasa & Alma للمشويات على اللهب متعددة الصفحات بغلاف فحمي بشعار الشعلة وأربع صفحات داخلية باللونين الكريمي والفحمي',
    },
  },
  {
    id: 'menu-09-fresh-dishes',
    code: '09',
    src: '/assets/aistudio/EEEE0725-84CE-4B5F-9802-A5322F12BF39_86c10fa2.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Fresh Dishes Menu',
      ar: 'Fresh Dishes Menu',
    },
    description: {
      en: 'A rich, image-led layout presenting a wide variety of dishes.',
      ar: 'تخطيط غني تقوده الصور لاستعراض تشكيلة متنوعة من الأطباق.',
    },
    alt: {
      en: 'Rich image-led food menu titled Delicious Fresh Dishes showcasing steak, burger, pizza, tacos, salads, sides, bowls, and desserts',
      ar: 'قائمة طعام غنية بالصور بعنوان Delicious Fresh Dishes تعرض الستيك والبرجر والبيتزا والتاكو والسلطات والأطباق الجانبية والحلويات',
    },
  },
] as const;

export type FlyerDesignCategoryId = 'nightlife-events' | 'art-campaigns';

export interface FlyerDesignCategoryDef {
  readonly id: FlyerDesignCategoryId;
  readonly code: string;
  readonly title: { readonly en: string; readonly ar: string };
}

export interface FlyerDesignItemDef {
  readonly id: string;
  readonly code: string;
  readonly categoryId: FlyerDesignCategoryId;
  readonly src: string;
  readonly aspect: 'portrait' | 'landscape' | 'square';
  readonly title: { readonly en: string; readonly ar: string };
  readonly description: { readonly en: string; readonly ar: string };
  readonly alt: { readonly en: string; readonly ar: string };
}

export const FLYER_DESIGN_CATEGORIES: readonly FlyerDesignCategoryDef[] = [
  {
    id: 'nightlife-events',
    code: '01',
    title: {
      en: 'Nightlife & Events',
      ar: 'السهر والفعاليات',
    },
  },
  {
    id: 'art-campaigns',
    code: '02',
    title: {
      en: 'Art & Campaigns',
      ar: 'الفن والحملات',
    },
  },
] as const;

export const FLYER_DESIGN_ITEMS: readonly FlyerDesignItemDef[] = [
  {
    id: 'flyer-01-sync-sundays',
    code: '01',
    categoryId: 'nightlife-events',
    src: '/assets/aistudio/0387DB7B-4853-4749-AF15-991619A8857E_55bfe6bd.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Sync Sundays',
      ar: 'Sync Sundays',
    },
    description: {
      en: 'An energetic club flyer using motion blur and warm lighting.',
      ar: 'فلاير نادي ليلي مفعم بالطاقة يوظّف تمويه الحركة والإضاءة الدافئة.',
    },
    alt: {
      en: 'Sync Sundays Dubai club flyer featuring a crowded dance floor bathed in warm red and amber lights with radial motion blur',
      ar: 'فلاير فعالية Sync Sundays في دبي يظهر حشداً في حلبة الرقص بإضاءة حمراء وعنبرية دافئة مع تمويه حركة دائري',
    },
  },
  {
    id: 'flyer-02-holiday-party',
    code: '02',
    categoryId: 'nightlife-events',
    src: '/assets/aistudio/2F74BABE-6291-4A34-BF0A-AAC44BC61173_2a0f2dc5.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Holiday Party',
      ar: 'Holiday Party',
    },
    description: {
      en: 'A vibrant neon design capturing the joy of celebration.',
      ar: 'تصميم نيون حيوي يجسّد بهجة الاحتفال والأجواء الصاخبة.',
    },
    alt: {
      en: 'Third Annual Holiday Party flyer drenched in neon magenta and cyan tones with joyful partygoers and bold display typography',
      ar: 'فلاير Third Annual Holiday Party بألوان نيون أرجوانية وزرقاء مع لقطة احتفالية مبهجة وخطوط جريئة',
    },
  },
  {
    id: 'flyer-03-viernes',
    code: '03',
    categoryId: 'nightlife-events',
    src: '/assets/aistudio/3EAFAAE0-0AE1-499F-81C4-51D3B432C2EC_54c1f9ad.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Viernes',
      ar: 'Viernes',
    },
    description: {
      en: 'A bold red composition with striking oversized type.',
      ar: 'تكوين أحمر جريء مع تايبوجرافي ضخم ولافت للنظر.',
    },
    alt: {
      en: 'Viernes nightlife flyer pairing towering crimson condensed lettering with a glossy red lollipop, metallic crown, and grainy dark backdrop',
      ar: 'فلاير سهرة Viernes يجمع حروفاً حمراء ضخمة وممدودة مع مصاصة حمراء لامعة وتاج معدني على خلفية داكنة محبّبة',
    },
  },
  {
    id: 'flyer-04-friday-11th',
    code: '04',
    categoryId: 'nightlife-events',
    src: '/assets/aistudio/5A31F984-2E16-43BC-B1C8-E7C2D8851D7F_646f86fd.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Friday 11th',
      ar: 'Friday 11th',
    },
    description: {
      en: 'An atmospheric sunset artwork built around a silhouette.',
      ar: 'عمل فني شاعري بأجواء الغروب مبني حول ظلّ شخصية محورية.',
    },
    alt: {
      en: 'Friday 11th event flyer depicting a silhouetted profile framed inside a glowing solar halo and textured amber-crimson sun rays',
      ar: 'فلاير فعالية Friday 11th يعرض ظل بورتريه جانبي داخل هالة شمسية مضيئة وأشعة برتقالية وحمراء دافئة',
    },
  },
  {
    id: 'flyer-05-chill-out',
    code: '05',
    categoryId: 'nightlife-events',
    src: '/assets/aistudio/ABF66C6D-F918-4635-BE7C-C7157E6166F4_7726a7b4.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Chill Out',
      ar: 'Chill Out',
    },
    description: {
      en: 'A lively flyer with bright color and patterned fashion.',
      ar: 'فلاير حيوي بألوان مشرقة وأزياء منقوشة لافتة.',
    },
    alt: {
      en: 'Chill Out party flyer featuring a vibrant red-orange gradient backdrop, bold white lettering, and a smiling portrait wearing orange sunglasses and a patterned jacket',
      ar: 'فلاير حفلة Chill Out بخلفية متدرجة بين الأحمر والبرتقالي وخط أبيض جريء وبورتريه مبتسم بنظارات برتقالية وسترة منقوشة',
    },
  },
  {
    id: 'flyer-06-creative-conference',
    code: '06',
    categoryId: 'nightlife-events',
    src: '/assets/aistudio/IMG_7380_428a3594.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Creative Conference',
      ar: 'Creative Conference',
    },
    description: {
      en: 'A minimal announcement framed by a crowd and giant screen.',
      ar: 'إعلان بسيط ومؤثّر مؤطّر بحشد الجمهور وشاشة عملاقة.',
    },
    alt: {
      en: 'Creative Conf. 2K25 announcement flyer looking over dark silhouetted audience hands holding phones toward a massive glowing orange projection screen reading 22.NOV',
      ar: 'فلاير إعلان Creative Conf. 2K25 يظهر حشداً مظللاً يرفع الهواتف نحو شاشة عرض برتقالية عملاقة تحمل تاريخ 22.NOV',
    },
  },
  {
    id: 'flyer-07-tyler-color',
    code: '07',
    categoryId: 'art-campaigns',
    src: '/assets/aistudio/7CB2D7F0-5FBF-40C6-979C-1C59CB989366_30f5cfb9.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Tyler: A New Era of Color',
      ar: 'Tyler: A New Era of Color',
    },
    description: {
      en: 'An expressive poster mixing geometric portraiture and vivid color.',
      ar: 'بوستر تعبيري يمزج بين البورتريه الهندسي والألوان الحيوية.',
    },
    alt: {
      en: 'Tyler: A New Era of Color art poster combining a faceted geometric paper-cut portrait with gradient display type and bold cobalt, teal, and coral shapes',
      ar: 'بوستر فني بعنوان Tyler: A New Era of Color يدمج بورتريهاً هندسياً بأسلوب القصّ الورقي مع تايبوجرافي متدرج وألوان زرقاء وتركوازية ومرجانية زاهية',
    },
  },
  {
    id: 'flyer-08-the-corporate',
    code: '08',
    categoryId: 'art-campaigns',
    src: '/assets/aistudio/IMG_7376_55fb9367.jpeg',
    aspect: 'portrait',
    title: {
      en: 'The Corporate',
      ar: 'The Corporate',
    },
    description: {
      en: 'A conceptual visual about work pressure and protecting your peace.',
      ar: 'عمل بصري مفاهيمي عن ضغوط العمل وأهمية حماية هدوئك النفسي.',
    },
    alt: {
      en: 'The Corporate conceptual campaign poster showing an overwhelmed professional surrounded by red corded phones and sticky notes with the message to focus, prioritize, and protect your peace',
      ar: 'بوستر حملة مفاهيمية بعنوان The Corporate يظهر موظفة محاصرة بهواتف حمراء وملاحظات لاصقة مع رسالة للتركيز وحماية الهدوء الشخصي',
    },
  },
  {
    id: 'flyer-09-peugeot-504',
    code: '09',
    categoryId: 'art-campaigns',
    src: '/assets/aistudio/934B93DB-0323-4F7B-8D42-A69B2EA5EC90_a63cae09.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Peugeot 504',
      ar: 'Peugeot 504',
    },
    description: {
      en: 'A nostalgic tribute to an icon of Upper Egypt’s streets.',
      ar: 'تحية بصرية حالمة لأيقونة شوارع الصعيد في مصر.',
    },
    alt: {
      en: 'Peugeot 504 tribute poster featuring a classic olive green sedan surrounded by wooden cafe chairs beneath bold yellow Arabic calligraphy on a dark green backdrop',
      ar: 'بوستر تكريمي لسيارة Peugeot 504 يظهر السيارة الخضراء الكلاسيكية محاطة بكراسي مقهى خشبية تحت خط عربي أصفر عريض على خلفية خضراء داكنة',
    },
  },
] as const;

export const BRANDING_PROJECT_PLACEHOLDER = {
  title: 'ivy Hotel',
  description: '',
} as const;

export const UX_UI_CASE_STUDY = {
  id: 'ivy-hotel-os',
  code: '07',
  eyebrow: 'Digital Guest Concierge',
  sectionTitle: 'IVY HOTEL OS',
  subtitle: 'Hospitality Product Case Study — UX / UI Design',
  description:
    'A mobile-first hospitality experience designed to resolve guest needs before they become public complaints.',
  pdfUrl: '/assets/aistudio/IVY-Hotel-OS-revised_5c944b91.pdf',
  slides: [
    {
      id: 'ux-slide-01',
      code: '01',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-01.jpg',
      enTitle: 'Cover — Digital Guest Concierge',
      arTitle: 'الغلاف — خدمة الضيوف الرقمية',
    },
    {
      id: 'ux-slide-02',
      code: '02',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-02.jpg',
      enTitle: 'The Gap — Help Often Arrives Too Late',
      arTitle: 'الفجوة — المساعدة قد تصل متأخرة',
    },
    {
      id: 'ux-slide-03',
      code: '03',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-03.jpg',
      enTitle: 'One Concierge for the Entire Stay',
      arTitle: 'كونسيرج واحد طوال فترة الإقامة',
    },
    {
      id: 'ux-slide-04',
      code: '04',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-04.jpg',
      enTitle: 'A Frictionless Guest Journey',
      arTitle: 'رحلة ضيف سلسة بدون تعقيد',
    },
    {
      id: 'ux-slide-05',
      code: '05',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-05.jpg',
      enTitle: 'Personalised from the First Tap',
      arTitle: 'تجربة مخصّصة من أول لمسة',
    },
    {
      id: 'ux-slide-06',
      code: '06',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-06.jpg',
      enTitle: 'Service Discovery Without the Friction',
      arTitle: 'اكتشاف الخدمات الفندقية بسلاسة',
    },
    {
      id: 'ux-slide-07',
      code: '07',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-07.jpg',
      enTitle: 'Menus That Turn Browsing Into Action',
      arTitle: 'صفحات المطاعم والقوائم التفاعلية',
    },
    {
      id: 'ux-slide-08',
      code: '08',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-08.jpg',
      enTitle: 'Feedback While the Hotel Can Still Help',
      arTitle: 'التقييم والمتابعة الفورية أثناء الإقامة',
    },
    {
      id: 'ux-slide-09',
      code: '09',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-09.jpg',
      enTitle: 'A Luxury Interface System',
      arTitle: 'نظام واجهات فاخر',
    },
    {
      id: 'ux-slide-10',
      code: '10',
      src: '/assets/aistudio/ivy-hotel-os-revised/page-10.jpg',
      enTitle: 'Value for Guests and Hotel Teams',
      arTitle: 'القيمة للضيوف وفريق الفندق',
    },
  ],
} as const;

export type UxUiCategoryId = 'mobile-apps' | 'web-design';

export interface UxUiCategoryDef {
  readonly id: UxUiCategoryId;
  readonly code: string;
  readonly title: { readonly en: string; readonly ar: string };
}

export interface UxUiProjectDef {
  readonly id: string;
  readonly code: string;
  readonly categoryId: UxUiCategoryId;
  readonly src: string;
  readonly aspect: 'portrait' | 'landscape' | 'square';
  readonly title: { readonly en: string; readonly ar: string };
  readonly description: { readonly en: string; readonly ar: string };
  readonly alt: { readonly en: string; readonly ar: string };
}

export const UX_UI_CATEGORIES: readonly UxUiCategoryDef[] = [
  {
    id: 'mobile-apps',
    code: '01',
    title: {
      en: 'Mobile Apps',
      ar: 'تطبيقات الجوال',
    },
  },
  {
    id: 'web-design',
    code: '02',
    title: {
      en: 'Web Design',
      ar: 'تصميم المواقع',
    },
  },
] as const;

export const UX_UI_PROJECTS: readonly UxUiProjectDef[] = [
  {
    id: 'ux-01-ivy-hotels-app',
    code: '01',
    categoryId: 'mobile-apps',
    src: '/assets/aistudio/2D980A58-96D6-4F1D-9B20-07A882ACA2FA_7f0d22b6.jpeg',
    aspect: 'portrait',
    title: {
      en: 'IVY Hotels & Resorts',
      ar: 'IVY Hotels & Resorts',
    },
    description: {
      en: 'A guest app covering hotel selection, services, activities and feedback.',
      ar: 'تطبيق للنزلاء يغطي اختيار الفندق والخدمات والأنشطة والتقييمات.',
    },
    alt: {
      en: 'IVY Hotels & Resorts dark luxury mobile app showcase presenting hotel selection, welcome flow, guest services, daily activities, requests, and feedback screens',
      ar: 'عرض شاشات تطبيق IVY Hotels & Resorts الفاخر باللون الداكن، ويشمل اختيار الفندق وخدمات النزلاء والأنشطة اليومية والطلبات والتقييمات',
    },
  },
  {
    id: 'ux-02-nest-and-co',
    code: '02',
    categoryId: 'mobile-apps',
    src: '/assets/aistudio/BC18DA53-35B9-4030-8055-A9FB6766144E_6c94fc7b.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Nest & Co. | Real Estate',
      ar: 'Nest & Co. | Real Estate',
    },
    description: {
      en: 'An elegant experience for discovering homes and offices.',
      ar: 'تجربة أنيقة لاكتشاف المنازل والمكاتب والمساحات الفاخرة.',
    },
    alt: {
      en: 'Nest & Co. real estate mobile app mockup with deep sage green and cream screens for browsing luxury residences, flats, and offices',
      ar: 'عرض تصميم تطبيق Nest & Co. العقاري بواجهات أنيقة باللون الأخضر الداكن والكريمي لاستكشاف الشقق والوحدات والمكاتب',
    },
  },
  {
    id: 'ux-03-glow-beauty',
    code: '03',
    categoryId: 'mobile-apps',
    src: '/assets/aistudio/84A2E787-D9CB-48F9-A023-8AD0446AF4D3_0c4bf749.jpeg',
    aspect: 'portrait',
    title: {
      en: 'GLOW° | Beauty Studio',
      ar: 'GLOW° | Beauty Studio',
    },
    description: {
      en: 'A booking app with stylist selection and inspiration boards.',
      ar: 'تطبيق حجز مواعيد يتيح اختيار المختصّة ولوحات الإلهام البصري.',
    },
    alt: {
      en: 'GLOW° Beauty Studio mobile booking app featuring deep plum and soft blush screens for appointment confirmation, stylist selection, and saved inspiration boards',
      ar: 'تصميم تطبيق GLOW° Beauty Studio لحجز مواعيد التجميل بألوان العنابي الداكن والوردي الهادئ مع اختيار المختصّة ولوحات الإلهام',
    },
  },
  {
    id: 'ux-04-zencha-matcha',
    code: '04',
    categoryId: 'mobile-apps',
    src: '/assets/aistudio/805B227E-D7CE-49CC-BD70-3DF6A6B89057_e00c39cd.jpeg',
    aspect: 'portrait',
    title: {
      en: 'ZENCHA | Matcha Store',
      ar: 'ZENCHA | Matcha Store',
    },
    description: {
      en: 'A calm shopping journey from browsing to checkout.',
      ar: 'رحلة تسوّق هادئة ومتكاملة من التصفّح حتى إتمام الطلب.',
    },
    alt: {
      en: 'ZENCHA Matcha & Botanicals four-screen mobile store mockup featuring splash, home collections, ceremonial matcha catalog, and calm checkout flow',
      ar: 'عرض أربع شاشات لتطبيق متجر ZENCHA للماتشا تشمل شاشة البداية والمجموعات وكتالوج المنتجات وصفحة الدفع الهادئة',
    },
  },
  {
    id: 'ux-05-floravibe-plants',
    code: '05',
    categoryId: 'mobile-apps',
    src: '/assets/aistudio/D74BD616-ABBB-44A5-A828-37F4C4237E39_6970b94f.jpeg',
    aspect: 'portrait',
    title: {
      en: 'FloraVibe | Plant Store',
      ar: 'FloraVibe | Plant Store',
    },
    description: {
      en: 'A nature-inspired app with plant care details and easy shopping.',
      ar: 'تطبيق مستوحى من الطبيعة يجمع تفاصيل العناية بالنباتات وتجربة تسوّق سهلة.',
    },
    alt: {
      en: 'FloraVibe plant store mobile app showcasing botanical onboarding, category browsing, Snake Plant care details, and cart checkout screens',
      ar: 'تصميم تطبيق FloraVibe لمتجر النباتات يعرض الواجهة الترحيبية وتصفّح الفئات وإرشادات العناية بالنباتات وسلة التسوّق',
    },
  },
  {
    id: 'ux-06-velvet-cup',
    code: '06',
    categoryId: 'mobile-apps',
    src: '/assets/aistudio/5ACFBF9C-C04D-4374-9171-BF4318ED35E6_db74d550.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Velvet Cup | Coffee',
      ar: 'Velvet Cup | Coffee',
    },
    description: {
      en: 'A smooth ordering flow with drink customization.',
      ar: 'تجربة طلب سلسة مع خيارات مخصّصة لتعديل المشروبات.',
    },
    alt: {
      en: 'Velvet Cup artisan coffee ordering app presenting onboarding, menu grid, Iced Velvet Latte size/milk/sweetness customization, and cart screens',
      ar: 'تصميم تطبيق Velvet Cup لطلب القهوة يضم شاشة الترحيب وقائمة المشروبات وتخصيص الحجم والحليب والحلاوة وسلة الشراء',
    },
  },
  {
    id: 'ux-07-coffee-ordering-app',
    code: '07',
    categoryId: 'mobile-apps',
    src: '/assets/aistudio/IMG_7395_1efd9fdc.jpeg',
    aspect: 'portrait',
    title: {
      en: 'Coffee Ordering App',
      ar: 'Coffee Ordering App',
    },
    description: {
      en: 'A warm, minimal interface for quick and simple orders.',
      ar: 'واجهة دافئة وبسيطة لطلبات قهوة سريعة ومريحة.',
    },
    alt: {
      en: 'Warm beige and espresso brown coffee ordering mobile app mockup displaying welcome screen, drink catalog, Iced Latte customization, and streamlined checkout',
      ar: 'تصميم تطبيق طلب قهوة بألوان بيج دافئة وبني إسبريسو يعرض الشاشة الرئيسية وكتالوج المشروبات وتخصيص الطلب والسلة',
    },
  },
  {
    id: 'ux-08-vora-fashion',
    code: '08',
    categoryId: 'web-design',
    src: '/assets/aistudio/EA4654B8-035B-49BD-9B5A-E3ABB432113E_24ba6698.jpeg',
    aspect: 'portrait',
    title: {
      en: 'VORA | Fashion Store',
      ar: 'VORA | Fashion Store',
    },
    description: {
      en: 'A bold, editorial e-commerce homepage.',
      ar: 'صفحة رئيسية جريئة بطابع تحريري لمتجر أزياء إلكتروني.',
    },
    alt: {
      en: 'VORA fashion e-commerce homepage design with monumental background typography, men/women/kids category strip, editorial campaign banner, and best sellers grid',
      ar: 'تصميم الصفحة الرئيسية لمتجر الأزياء VORA بتايبوجرافي ضخم وشريط فئات الرجال والنساء والأطفال وبانر تحريري وشبكة الأكثر مبيعاً',
    },
  },
  {
    id: 'ux-09-larome-restaurant',
    code: '09',
    categoryId: 'web-design',
    src: '/assets/aistudio/459B0BA4-A289-4129-A0BC-7A2D8A8F0D16_c23b4dff.jpeg',
    aspect: 'portrait',
    title: {
      en: 'L’Arôme | Restaurant',
      ar: 'L’Arôme | Restaurant',
    },
    description: {
      en: 'A refined website showcasing dishes and table reservations.',
      ar: 'موقع إلكتروني راقٍ يستعرض الأطباق المميزة وحجز الطاولات.',
    },
    alt: {
      en: 'L’Arôme modern restaurant website design pairing forest green and warm cream panels with signature dish photography, story sections, and table reservation CTA',
      ar: 'تصميم موقع مطعم L’Arôme العصري بالأخضر الداكن والكريمي مع عرض الأطباق المميزة وقصة المطعم وزر حجز الطاولة',
    },
  },
] as const;

export interface ProjectCaseStudy {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: string;
  readonly filter: Exclude<ProjectFilterId, 'ALL'>;
  readonly role?: string;
  readonly overview?: string;
  readonly challenge?: string;
  readonly approach?: string;
  readonly verifiedResult?: string;
  readonly mediaSlots: readonly ProjectMediaSlot[];
}

export const PROJECT_FILTERS: readonly { id: ProjectFilterId; label: string }[] = [
  { id: 'ALL', label: 'ALL' },
  { id: 'HOSPITALITY', label: 'HOSPITALITY' },
  { id: 'BRANDING', label: 'BRANDING' },
  { id: 'PHOTOGRAPHY', label: 'PHOTO & FILM' },
  { id: 'DESIGN', label: 'GRAPHIC DESIGN' },
  { id: 'UXUI', label: 'UX / UI' },
  { id: 'LOGO', label: 'LOGO DESIGN' },
  { id: 'MENU', label: 'MENU DESIGN' },
  { id: 'FLYER', label: 'FLYER DESIGN' },
] as const;

export const SELECTED_PROJECTS: readonly ProjectCaseStudy[] = [
  {
    id: 'ivy-cyrene-hotels',
    code: '01',
    title: 'Ivy Cyrene Hotels',
    category: 'Hospitality Campaign',
    filter: 'HOSPITALITY',
    role: 'Graphic Design, Photography, Videography & Digital Marketing',
    mediaSlots: [
      {
        id: 'ivy-slot-2',
        kind: 'video',
        label: 'Ivy Cyrene Sharm Hotel | Cinematic Hotel Promotional Video',
        aspect: 'landscape',
        src: 'https://youtu.be/18NJYHtFNeI',
        poster: '/assets/aistudio/ivy-cyrene-sharm-poster.jpg',
        alt: 'Ivy Cyrene Sharm Hotel — Cinematic Hotel Promotional Video',
      },
      {
        id: 'ivy-slot-3',
        kind: 'video',
        label: 'Ivy Cyrene Island Resort | Cinematic Hotel Promotional Video',
        aspect: 'landscape',
        src: 'https://youtu.be/BIicOwX70us',
        poster: '/assets/aistudio/ivy-cyrene-island-poster.jpg',
        alt: 'Ivy Cyrene Island Resort — Cinematic Hotel Promotional Video',
      },
    ],
  },
  {
    id: 'branding-visual-identity',
    code: '04',
    title: 'Branding & Visual Identity',
    category: 'Identity Systems Collection',
    filter: 'BRANDING',
    mediaSlots: [
      {
        id: BRANDING_PROJECT_IMAGES[0].id,
        kind: 'image',
        label: BRANDING_PROJECT_PLACEHOLDER.title,
        aspect: 'landscape',
        src: BRANDING_PROJECT_IMAGES[0].src,
        alt: BRANDING_PROJECT_IMAGES[0].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[1].id,
        kind: 'image',
        label: BRANDING_PROJECT_PLACEHOLDER.title,
        aspect: 'landscape',
        src: BRANDING_PROJECT_IMAGES[1].src,
        alt: BRANDING_PROJECT_IMAGES[1].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[2].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[2].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[2].src,
        alt: BRANDING_PROJECT_IMAGES[2].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[3].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[3].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[3].src,
        alt: BRANDING_PROJECT_IMAGES[3].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[4].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[4].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[4].src,
        alt: BRANDING_PROJECT_IMAGES[4].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[5].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[5].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[5].src,
        alt: BRANDING_PROJECT_IMAGES[5].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[6].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[6].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[6].src,
        alt: BRANDING_PROJECT_IMAGES[6].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[7].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[7].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[7].src,
        alt: BRANDING_PROJECT_IMAGES[7].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[8].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[8].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[8].src,
        alt: BRANDING_PROJECT_IMAGES[8].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[9].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[9].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[9].src,
        alt: BRANDING_PROJECT_IMAGES[9].alt,
      },
      {
        id: BRANDING_PROJECT_IMAGES[10].id,
        kind: 'image',
        label: BRANDING_PROJECT_IMAGES[10].title.en,
        aspect: 'portrait',
        src: BRANDING_PROJECT_IMAGES[10].src,
        alt: BRANDING_PROJECT_IMAGES[10].alt,
      },
    ],
  },
  {
    id: 'photography-filmmaking-collection',
    code: '05',
    title: 'Photography & Filmmaking Collection',
    category: 'Visual Storytelling Archive',
    filter: 'PHOTOGRAPHY',
    mediaSlots: [
      {
        id: 'photo-slot-2',
        kind: 'video',
        label: 'Back to Ivy — Ivy Hotels & Resorts',
        aspect: 'landscape',
        src: '/assets/aistudio/ivy-hotels-film.mp4',
        poster: '/assets/aistudio/ivy-hotels-film-poster.jpg',
        alt: 'Back to Ivy — Ivy Hotels & Resorts film',
        duration: '00:21',
      },
      {
        id: 'photo-slot-3',
        kind: 'video',
        label: 'Halloween Is Coming Soon — Ivy Hotels & Resorts',
        aspect: 'portrait',
        src: '/assets/aistudio/ivy-halloween-reel.mp4',
        poster: '/assets/aistudio/ivy-halloween-reel-poster.jpg',
        alt: 'Halloween Is Coming Soon — Ivy Hotels & Resorts reel',
        duration: '00:32',
      },
    ],
  },
  {
    id: 'graphic-design-collection',
    code: '06',
    title: 'Graphic Design Collection',
    category: 'Editorial & Visual Design Archive',
    filter: 'DESIGN',
    mediaSlots: GRAPHIC_DESIGN_POSTERS.map((poster) => ({
      id: poster.id,
      kind: 'image' as const,
      label: poster.title.en,
      aspect: poster.aspect,
      src: poster.src,
      alt: poster.alt.en,
    })),
  },
] as const;

export interface AchievementItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly context: string;
}

export const EDITABLE_ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    id: 'youtube-views',
    value: '20M+',
    label: 'TOTAL CHANNEL VIEWS',
    context:
      'Over 20 million all-time views on original content by Eslam Essam.',
  },
  {
    id: 'youtube-subscribers',
    value: '~41K',
    label: 'YouTube Subscribers',
    context: 'Approximately 41,000 YouTube channel subscribers.',
  },
] as const;

export const SOCIAL_REACH_DATA = {
  instagram: {
    platform: 'Instagram',
    handle: '@eslamessssam',
    profileUrl: 'https://www.instagram.com/eslamessssam/',
    metric: {
      target: 103,
      prefix: '~',
      suffix: 'K',
      label: 'Single Instagram Reel Views',
      accuracyNote:
        'Approximately 103,000 views on ONE Instagram Reel — not total account views.',
    },
  },
  youtube: {
    platform: 'YouTube',
    handle: 'YouTube Channel',
    profileUrl: 'https://youtube.com/@eslamessssam',
    metrics: [
      {
        id: 'yt-video-views',
        target: 20,
        prefix: '',
        suffix: 'M+',
        label: 'TOTAL CHANNEL VIEWS',
        context:
          'Over 20 million all-time views on original content by Eslam Essam.',
      },
      {
        id: 'yt-subscribers',
        target: 41,
        prefix: '~',
        suffix: 'K',
        label: 'Channel Subscribers',
        context: 'Approximately 41,000 YouTube channel subscribers.',
      },
    ],
  },
} as const;

export const WHATSAPP_CONTACT = {
  displayPhone: '01146912822',
  url: 'https://wa.me/201146912822',
  heading: 'LET’S WORK TOGETHER',
  buttonLabel: 'LET’S TALK ON WHATSAPP',
} as const;

export const INSTAGRAM_CONTACT = {
  handle: '@eslamessssam',
  url: 'https://www.instagram.com/eslamessssam/',
  buttonLabel: 'INSTAGRAM',
} as const;

export const EMAIL_CONTACT = {
  address: 'eslamessammohamedd@gmail.com',
  url: 'mailto:eslamessammohamedd@gmail.com',
  buttonLabel: 'SEND AN EMAIL',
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

export interface ExperienceItem {
  readonly code: string;
  readonly organization: string;
  readonly location?: string;
  readonly period: string;
  readonly role?: string;
  readonly summary?: string;
}

export const EXPERIENCE_ITEMS: readonly ExperienceItem[] = [
  {
    code: '01',
    organization: 'Ivy Cyrene Hotels',
    location: 'Sharm El Sheikh',
    period: '2023–Present',
    role: 'Graphic Designer | Digital Marketing & Creative Content Specialist',
    summary:
      'Design, marketing materials, hotel photography, video production, social media content, advertising campaigns.',
  },
  {
    code: '02',
    organization: 'CBC',
    period: '2021–2022',
    role: 'Graphic Designer',
  },
  {
    code: '03',
    organization: 'Freelance',
    period: '2017–2022',
    summary:
      'Graphic design, web design, digital advertising, collaborations in Europe and the Gulf.',
  },
] as const;

export const SKILLS_LIST: readonly string[] = [
  'Photoshop',
  'Illustrator',
  'After Effects',
  'Premiere Pro',
  'Lightroom',
  'Cinema 4D',
  'Figma',
  'CapCut',
  'Word',
  'Excel',
  'PowerPoint',
] as const;

export interface EducationItem {
  readonly code: string;
  readonly title: string;
  readonly institution?: string;
}

export const EDUCATION_TRAINING_ITEMS: readonly EducationItem[] = [
  {
    code: '01',
    title: 'Higher Diploma in Tourism & Hotel Management',
  },
  {
    code: '02',
    title: 'Web Design Training',
    institution: 'Canadian University in Egypt',
  },
  {
    code: '03',
    title: 'Adobe Photoshop Training',
    institution: 'Adobe Campaign Egypt',
  },
  {
    code: '04',
    title: 'Graphic Design Training',
    institution: 'Russian Cultural Center',
  },
] as const;

export interface LanguageItem {
  readonly code: string;
  readonly language: string;
  readonly proficiency: string;
}

export const LANGUAGE_ITEMS: readonly LanguageItem[] = [
  {
    code: '01',
    language: 'Arabic',
    proficiency: 'Native',
  },
  {
    code: '02',
    language: 'English',
    proficiency: 'Very good speaking, good reading and writing',
  },
  {
    code: '03',
    language: 'Russian',
    proficiency: 'Good speaking',
  },
] as const;

export interface YouTubeShowcaseItem {
  readonly id: string;
  readonly code: string;
  readonly aspect: 'landscape' | 'portrait';
  readonly title: {
    readonly en: string;
    readonly ar: string;
  };
}

export const FILMMAKING_YOUTUBE_FILMS: readonly YouTubeShowcaseItem[] = [
  {
    id: '2Cn1kcdFtf4',
    code: '01',
    aspect: 'landscape',
    title: {
      en: 'Ivy Cyrene Sharm Resort in 24 Seconds',
      ar: 'منتجع Ivy Cyrene Sharm في 24 ثانية',
    },
  },
  {
    id: 'W36SEDclwag',
    code: '02',
    aspect: 'landscape',
    title: {
      en: 'See Ivy Cyrene Through Her Eyes',
      ar: 'اكتشف Ivy Cyrene من منظور آخر',
    },
  },
  {
    id: 'ASqYPZaG8MY',
    code: '03',
    aspect: 'landscape',
    title: {
      en: 'Sunrise at Ivy Cyrene Sharm Resort',
      ar: 'شروق الشمس في منتجع Ivy Cyrene Sharm',
    },
  },
] as const;

export const FILMMAKING_YOUTUBE_SHORTS: readonly YouTubeShowcaseItem[] = [
  {
    id: 'Lzid2lt7nMY',
    code: '01',
    aspect: 'portrait',
    title: {
      en: 'Halloween Party at Ivy Cyrene Sharm Resort',
      ar: 'حفل الهالوين في منتجع Ivy Cyrene Sharm',
    },
  },
  {
    id: 'SWetsYt4bk4',
    code: '02',
    aspect: 'portrait',
    title: {
      en: 'If You Feel Sad, Call Your Best Friend',
      ar: 'إن شعرت بالحزن اتصل بصديقك المقرّب',
    },
  },
  {
    id: 'ac4-e-Vszmc',
    code: '03',
    aspect: 'portrait',
    title: {
      en: 'Food Preparation at Ivy Cyrene Sharm Resort',
      ar: 'تحضير الطعام في منتجع Ivy Cyrene Sharm',
    },
  },
  {
    id: 'E9h3YHofcIQ',
    code: '04',
    aspect: 'portrait',
    title: {
      en: 'Live Entertainment & Party Night',
      ar: 'عروض حية وليلة احتفالية في Ivy Cyrene Sharm',
    },
  },
  {
    id: '91v1ks-F8GM',
    code: '05',
    aspect: 'portrait',
    title: {
      en: 'A Tour Inside Ivy Cyrene Sharm Resort',
      ar: 'جولة داخل منتجع Ivy Cyrene Sharm',
    },
  },
  {
    id: 'tk-OukC3rIs',
    code: '06',
    aspect: 'portrait',
    title: {
      en: 'Italian Restaurant Experience',
      ar: 'تجربة المطعم الإيطالي في Ivy Cyrene Sharm',
    },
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
