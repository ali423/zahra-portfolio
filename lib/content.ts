export type Lang = 'fa' | 'en';
export type Copy = { fa: string; en: string };
export const c = (en: string, fa: string): Copy => ({ en, fa });
export type Img = { src: string; w: number; h: number; alt?: Copy };

export type Layer = { w: number; x: number; b: number; rot?: number };

export type Composition = {
  bg: string;
  word: string;
  wordColor: string;
  wordSize: number;
  wordX: number;
  wordY: number;
  wordTracking?: number;
  wordWeight?: number;
  aspect: string;
  cutout: Layer | null;
  photo?: Layer | null;
  mobile: {
    aspect: string;
    wordSize: number;
    wordX: number;
    wordY: number;
    cutout: Layer | null;
    photo?: Layer | null;
  };
};

export type Project = {
  id: string;
  index: string;
  title: Copy;
  tagline: Copy;
  description: Copy;
  scope: Copy[];
  gallery: Img[];
  composition: Composition;
  featured: boolean;
};

/* ------------------------------------------------------------------ */
/*  Site                                                               */
/* ------------------------------------------------------------------ */

export const site = {
  domain: 'https://zahragoudarzi.ir',
  name: c('Zahra Goudarzi Rad', 'زهرا گودرزی‌راد'),
  role: c('Scale Model Designer & Maker', 'طراح و سازندهٔ ماکت'),
  /* Direct contact details supplied by the owner. Social profiles are optional:
     anything left empty here is simply not rendered. */
  contact: {
    phone: '+989120748229',
    phoneDisplay: '0912 074 8229',
    email: 'zahrarad91@gmail.com',
    instagram: '',
    telegram: '',
    linkedin: '',
  },
};

/* ------------------------------------------------------------------ */
/*  Interface copy                                                     */
/* ------------------------------------------------------------------ */

export const ui = {
  skip: c('Skip to content', 'رفتن به محتوا'),
  menu: c('Menu', 'منو'),
  close: c('Close', 'بستن'),
  work: c('Work', 'آثار'),
  process: c('Process', 'فرایند'),
  about: c('About', 'درباره'),
  contact: c('Contact', 'تماس'),
  contactCta: c('Get in touch', 'تماس بگیرید'),
  backTop: c('Back to top', 'بازگشت به بالا'),
  langOther: c('فارسی', 'EN'),
  langLabel: c('Switch language', 'تغییر زبان'),
  theme: c('Switch colour theme', 'تغییر پوستهٔ رنگی'),
  heroHeading: c('Architecture and industry,\nin miniature.', 'معماری و صنعت،\nدر مقیاسی کوچک‌تر.'),
  heroLede: c(
    "I'm Zahra. I design and build physical scale models for architecture and industry.",
    'من زهرا هستم.\nبرای معماری و صنعت، ماکت طراحی می‌کنم و می‌سازم.',
  ),
  heroLink: c('See selected work', 'دیدن آثار منتخب'),
  heroScroll: c('Scroll to explore', 'اسکرول کنید'),
  introLabel: c('About the work', 'دربارهٔ کار'),
  introA: c('I turn complex systems and large spaces into ', 'سیستم‌های پیچیده و فضاهای بزرگ را '),
  introB: c('precise physical models.', 'به ماکت‌هایی دقیق و خوانا تبدیل می‌کنم.'),
  introNote: c(
    'Cooling towers, refineries, building services, apartment towers: things that are hard to picture at full size, made small enough to read in one glance.',
    'برج خنک‌کننده، پالایشگاه، تأسیسات ساختمان، برج مسکونی؛ چیزهایی که در اندازهٔ واقعی سخت دیده می‌شوند، به اندازه‌ای کوچک می‌شوند که در یک نگاه خوانده شوند.',
  ),
  workTitle: c('Selected work.', 'آثار منتخب.'),
  workCount: c('(8 projects)', '(۸ پروژه)'),
  viewProject: c('View project', 'مشاهدهٔ پروژه'),
  openProject: c('Open project', 'باز کردن پروژه'),
  processLabel: c('How a model is made', 'از ایده تا ماکت'),
  processTitleA: c('From drawing', 'از نقشه'),
  processTitleB: c('to object.', 'تا ماکت.'),
  aboutLabel: c('About', 'دربارهٔ من'),
  aboutTitleA: c('Behind every model,', 'پشت هر ماکت،'),
  aboutTitleB: c('hours of handwork.', 'ساعت‌ها کار دستی است.'),
  aboutBio: c(
    "I'm Zahra Goudarzi Rad, an Industrial Design graduate of the University of Art Tehran. I worked at Mehregan Tarh Makat on architectural and industrial models: 3D design, component preparation, laser cutting, acrylic and metal piping, fabrication and final assembly.",
    'من زهرا گودرزی‌راد هستم؛ دانش‌آموختهٔ طراحی صنعتی از دانشگاه هنر تهران. در مهرگان طرح ماکت روی ماکت‌های معماری و صنعتی کار کرده‌ام: از طراحی سه‌بعدی و آماده‌سازی قطعات تا برش لیزری، لوله‌کشی پلکسی و فلز، ساخت و مونتاژ نهایی.',
  ),
  aboutBio2: c(
    'I like the part of the job that happens at the bench — cutting, fitting, wiring, and getting a detail right at a scale where a millimetre matters.',
    'آن بخش کار که پشت میز ساخت می‌گذرد را دوست دارم: بریدن، جاانداختن، سیم‌کشی و درست‌کردن جزئیاتی که در مقیاس، یک میلی‌متر اهمیت دارد.',
  ),
  facts: [
    { label: c('Education', 'تحصیلات'), value: c('B.A. Industrial Design — University of Art Tehran', 'کارشناسی طراحی صنعتی — دانشگاه هنر تهران') },
    { label: c('Experience', 'تجربه'), value: c('Mehregan Tarh Makat — architectural & industrial models', 'مهرگان طرح ماکت — ماکت‌های معماری و صنعتی') },
    { label: c('Internship', 'کارآموزی'), value: c('BOLD Design — model making', 'بولد دیزاین — ماکت‌سازی') },
    { label: c('Focus', 'تمرکز'), value: c('Architectural, industrial and site models', 'ماکت‌های معماری، صنعتی و سایت') },
  ],
  detailLabel: c('Craft, up close', 'از نزدیک، جزئیات ساخت'),
  contactLabel: c('Start a project', 'شروع یک همکاری'),
  contactA: c("Let's make", 'بیایید'),
  contactB: c('it real.', 'شروع کنیم.'),
  contactNote: c(
    'For new commissions, collaborations and studio enquiries.',
    'برای سفارش‌های جدید، همکاری و پرسش‌های مربوط به کارگاه.',
  ),
  contactPending: c(
    'Direct contact details will be published on this page soon.',
    'راه‌های ارتباطی مستقیم به‌زودی از همین صفحه اعلام می‌شود.',
  ),
  email: c('Email', 'ایمیل'),
  footerNote: c('Scale model design & fabrication', 'طراحی و ساخت ماکت'),
  projectMeta: c('In the model', 'در این ماکت'),
  nextProject: c('Next project', 'پروژهٔ بعدی'),
  prevProject: c('Previous project', 'پروژهٔ قبلی'),
  gallery: c('Gallery', 'گالری'),
  photo: c('Image', 'تصویر'),
  of: c('of', 'از'),
  prev: c('Previous image', 'تصویر قبلی'),
  next: c('Next image', 'تصویر بعدی'),
  project: c('Project', 'پروژه'),
  viewerHint: c('Use arrow keys to browse images, Esc to close.', 'برای دیدن تصاویر از کلیدهای جهت‌دار و برای بستن از Esc استفاده کنید.'),
  loading: c('Loading', 'در حال بارگذاری'),
};

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

const W = '/images/work/';
const g = (id: string, n: number, w: number, h: number): Img => ({
  src: `${W}${id}/${String(n).padStart(2, '0')}.webp`, w, h,
});

export const projects: Project[] = [
  {
    id: 'power',
    index: '01',
    title: c('Power Station Models', 'ماکت‌های نیروگاه'),
    tagline: c('Cooling towers, turbine hall and switchyard — a whole site in one frame.', 'برج‌های خنک‌کننده، تالار توربین و پست برق؛ یک سایت کامل در یک قاب.'),
    description: c(
      'A full-site power generation model: three concrete cooling towers, a long turbine hall, chimneys, boiler houses and an extensive switchyard, threaded with roads and planted with rows of miniature trees.',
      'ماکت کامل یک سایت نیروگاهی: سه برج خنک‌کنندهٔ بتنی، یک تالار توربین کشیده، دودکش‌ها، ساختمان‌های دیگ‌خانه و پست برق گسترده، همراه با شبکهٔ جاده و ردیف درختان مینیاتوری.',
    ),
    scope: [
      c('Cooling towers', 'برج خنک‌کننده'),
      c('Turbine hall', 'تالار توربین'),
      c('Switchyard', 'پست برق'),
      c('Site & planting', 'محوطه و فضای سبز'),
    ],
    featured: true,
    gallery: [g('power', 1, 1280, 960), g('power', 2, 1280, 960), g('power', 3, 960, 1280), g('power', 4, 960, 1280), g('power', 5, 719, 541), g('power', 6, 960, 1160)],
    composition: {
      bg: '#EEE3D3', word: 'POWER', wordColor: '#2D301E',
      wordSize: 27, wordX: 2.6, wordY: 2.5, wordTracking: -0.045, aspect: '16 / 9',
      cutout: { w: 74, x: 13, b: 2.5 }, photo: null,
      mobile: { aspect: '1 / 1', wordSize: 26, wordX: 2, wordY: 26, cutout: { w: 96, x: 2, b: 2.5 }, photo: null },
    },
  },
  {
    id: 'plant',
    index: '02',
    title: c('Refinery & Process Plant', 'پالایشگاه و کارخانهٔ فرآوری'),
    tagline: c('Columns, pipe bridges and a flare stack — a processing complex at night.', 'برج‌های تقطیر، پل‌های لوله و مشعل؛ یک مجتمع فرآیندی در شب.'),
    description: c(
      'A large process complex with green process buildings, tall distillation columns, pipe bridges, a red-and-white flare stack and miniature street lighting for a night view.',
      'یک مجتمع فرآیندی بزرگ با ساختمان‌های سبز، برج‌های تقطیر بلند، پل‌های لوله، مشعل قرمز و سفید و روشنایی مینیاتوری خیابان برای نمای شب.',
    ),
    scope: [
      c('Process units', 'واحدهای فرآیندی'),
      c('Distillation columns', 'برج‌های تقطیر'),
      c('Pipe bridges', 'پل‌های لوله'),
      c('Lighting', 'نورپردازی'),
    ],
    featured: true,
    gallery: [g('plant', 1, 960, 1280), g('plant', 2, 960, 1280), g('plant', 3, 960, 1280), g('plant', 4, 960, 1280), g('plant', 5, 960, 1280), g('plant', 6, 960, 1280), g('plant', 7, 960, 1280)],
    composition: {
      bg: '#1F2519', word: 'PLANT', wordColor: '#EDE6D4',
      wordSize: 29, wordX: 2.5, wordY: 4, wordTracking: -0.04, aspect: '5 / 6',
      cutout: { w: 78, x: 11, b: 2 }, photo: null,
      mobile: { aspect: '4 / 5', wordSize: 29, wordX: 1.5, wordY: 5, cutout: { w: 80, x: 10, b: 2 }, photo: null },
    },
  },
  {
    id: 'flow',
    index: '03',
    title: c('Building Services Model', 'ماکت تأسیسات ساختمان'),
    tagline: c('Pipes, air handlers and plant rooms — the hidden circulation of a building.', 'لوله‌ها، هواسازها و موتورخانه؛ گردش پنهان یک ساختمان.'),
    description: c(
      'A cut-away model showing how services move through a building: glossy blue and red pipe runs, chillers and tanks, rows of air-handling units, pumps and the rooms they serve.',
      'ماکت برش‌خورده‌ای از مسیر تأسیسات در ساختمان: لوله‌های آبی و قرمز براق، چیلرها و مخازن، ردیف هواسازها، پمپ‌ها و فضاهایی که خدمت می‌گیرند.',
    ),
    scope: [
      c('Pipe runs', 'شبکهٔ لوله'),
      c('Air handlers', 'هواسازها'),
      c('Plant room', 'موتورخانه'),
      c('Cut-away rooms', 'فضاهای برش‌خورده'),
    ],
    featured: true,
    gallery: [g('flow', 1, 960, 1280), g('flow', 2, 1280, 960), g('flow', 3, 960, 1280), g('flow', 4, 1280, 960), g('flow', 5, 1280, 960), g('flow', 6, 1280, 960), g('flow', 7, 960, 1280)],
    composition: {
      bg: '#E2E7D8', word: 'FLOW', wordColor: '#5B6247',
      wordSize: 35, wordX: 3, wordY: 4, wordTracking: -0.05, aspect: '5 / 6',
      cutout: { w: 94, x: 3, b: 2 }, photo: null,
      mobile: { aspect: '5 / 6', wordSize: 35, wordX: 3, wordY: 4, cutout: { w: 94, x: 3, b: 2 }, photo: null },
    },
  },
  {
    id: 'form',
    index: '04',
    title: c('Architectural Models', 'ماکت ساختمان'),
    tagline: c('White volumes, glazing and external stairs.', 'حجم‌های سپید، شیشه و پله‌های بیرونی.'),
    description: c(
      'Architectural models built around angular white volumes, glazed fronts, flat roofs and exterior staircases: a modern complex with its own roads and parking, and a multi-level building with a sculptural stair.',
      'ماکت‌های معماری با حجم‌های سپید و زاویه‌دار، نمای شیشه‌ای، بام‌های تخت و پله‌های بیرونی: یک مجموعهٔ مدرن با جاده و پارکینگ اختصاصی، و یک ساختمان چندطبقه با پلهٔ مجسمه‌وار.',
    ),
    scope: [
      c('Massing & façades', 'حجم و نما'),
      c('Glazing', 'شیشه'),
      c('External stairs', 'پله‌های بیرونی'),
      c('Site & parking', 'محوطه و پارکینگ'),
    ],
    featured: true,
    gallery: [g('form', 1, 960, 1280), g('form', 2, 960, 1280), g('form', 3, 960, 1280), g('form', 4, 960, 1280), g('form', 5, 960, 1280), g('form', 6, 1280, 960), g('form', 7, 1280, 960), g('form', 8, 940, 640), g('form', 9, 960, 1280)],
    composition: {
      bg: '#F2E6DD', word: 'FORM', wordColor: '#F6440E',
      wordSize: 33, wordX: 2.5, wordY: 2.5, wordTracking: -0.05, aspect: '5 / 4',
      cutout: { w: 54, x: 43, b: 2 }, photo: null,
      mobile: { aspect: '4 / 5', wordSize: 34, wordX: 1.5, wordY: 6, cutout: { w: 78, x: 19, b: 3 }, photo: null },
    },
  },
  {
    id: 'grid',
    index: '05',
    title: c('Residential & Urban Models', 'ماکت‌های مسکونی و شهری'),
    tagline: c('Towers, blocks and street networks — the scale of everyday life.', 'برج‌ها، بلوک‌ها و شبکهٔ شهر؛ مقیاس زندگی روزمره.'),
    description: c(
      'Residential towers, apartment blocks and large urban masterplans: lit windows, landscaped roofs, curved roads, parking bays, tiny cars and rows of model trees.',
      'برج‌های مسکونی، بلوک‌های آپارتمانی و ماکت‌های بزرگ شهری: پنجره‌های روشن، بام‌های سبز، خیابان‌های منحنی، پارکینگ‌ها، خودروهای کوچک و ردیف درختان.',
    ),
    scope: [
      c('Residential towers', 'برج‌های مسکونی'),
      c('Masterplan', 'سایت‌پلان'),
      c('Lit windows', 'نورپردازی پنجره‌ها'),
      c('Roads & planting', 'جاده و فضای سبز'),
    ],
    featured: true,
    gallery: [g('grid', 1, 843, 1124), g('grid', 2, 800, 800), g('grid', 3, 1280, 1280), g('grid', 4, 1280, 1280), g('grid', 5, 1280, 1280), g('grid', 6, 720, 1280), g('grid', 7, 720, 1280), g('grid', 8, 720, 1280)],
    composition: {
      bg: '#E9DDCA', word: 'GRID', wordColor: '#2D301E',
      wordSize: 36, wordX: 6, wordY: 3, wordTracking: -0.05, aspect: '5 / 4',
      cutout: { w: 72, x: 14, b: 2.5 }, photo: null,
      mobile: { aspect: '4 / 5', wordSize: 36, wordX: 4, wordY: 21, cutout: { w: 98, x: 1, b: 2.5 }, photo: null },
    },
  },
  {
    id: 'cycle',
    index: '06',
    title: c('Water Treatment Plant', 'ماکت تصفیه‌خانه'),
    tagline: c('Basins, aeration and the path of water.', 'حوضچه‌ها، هوادهی و مسیر آب.'),
    description: c(
      'A water treatment plant model with settling tanks, aeration lanes, blue steel walkways, yellow platforms, pipe bridges, process buildings and a winding site road.',
      'ماکت یک تصفیه‌خانه با حوضچه‌های ته‌نشینی، مسیرهای هوادهی، سازه‌های فلزی آبی، سکوهای زرد، پل‌های لوله، ساختمان‌های فرآیندی و جادهٔ پیچ‌درپیچ محوطه.',
    ),
    scope: [
      c('Settling tanks', 'حوضچه‌های ته‌نشینی'),
      c('Steel walkways', 'سازه‌های فلزی'),
      c('Pipe bridges', 'پل‌های لوله'),
      c('Site road', 'جادهٔ محوطه'),
    ],
    featured: true,
    gallery: [g('cycle', 1, 960, 1280), g('cycle', 2, 960, 1280), g('cycle', 3, 960, 1280), g('cycle', 4, 960, 1280), g('cycle', 5, 960, 1280), g('cycle', 6, 960, 1280)],
    composition: {
      bg: '#DDE6DF', word: 'CYCLE', wordColor: '#3C5447',
      wordSize: 28, wordX: 4, wordY: 5, wordTracking: -0.045, aspect: '4 / 5',
      cutout: { w: 84, x: 8, b: 3 }, photo: null,
      mobile: { aspect: '4 / 5', wordSize: 28, wordX: 4, wordY: 6, cutout: { w: 84, x: 8, b: 3 }, photo: null },
    },
  },
  {
    id: 'stock',
    index: '07',
    title: c('Tank Farm & Process Unit', 'مخازن و واحد فرآوری'),
    tagline: c('Tanks, clarifier and the supporting plant.', 'مخازن، کلاریفایر و تأسیسات جانبی.'),
    description: c(
      'An industrial processing model with a long process hall, a radial clarifier basin, rows of storage tanks, pipe racks, a yellow tank, service buildings and a marked internal road network.',
      'ماکت یک واحد فرآوری صنعتی با سالن کشیده، حوضچهٔ کلاریفایر شعاعی، ردیف مخازن ذخیره، پل‌های لوله، مخزن زرد، ساختمان‌های جانبی و شبکهٔ جادهٔ علامت‌گذاری‌شده.',
    ),
    scope: [
      c('Storage tanks', 'مخازن ذخیره'),
      c('Radial clarifier', 'کلاریفایر شعاعی'),
      c('Process hall', 'سالن فرآوری'),
      c('Internal roads', 'جاده‌های داخلی'),
    ],
    featured: false,
    gallery: [g('stock', 1, 1280, 1280), g('stock', 2, 960, 1280), g('stock', 3, 1280, 1280), g('stock', 4, 1280, 1280)],
    composition: {
      bg: '#EBE6DD', word: 'STOCK', wordColor: '#5B6247',
      wordSize: 28.5, wordX: 3, wordY: 5, wordTracking: -0.045, aspect: '5 / 4',
      cutout: { w: 70, x: 15, b: 2.5 }, photo: null,
      mobile: { aspect: '4 / 5', wordSize: 27.5, wordX: 3, wordY: 21, cutout: { w: 90, x: 5, b: 2 }, photo: null },
    },
  },
  {
    id: 'villa',
    index: '08',
    title: c('Villa & Landscape Model', 'ماکت ویلا و محوطه'),
    tagline: c('Pool, cascades and garden — a house with all its details.', 'استخر، آبشار و باغ؛ یک خانه با تمام جزئیاتش.'),
    description: c(
      'A private villa model with curved volumes, floor-to-ceiling glazing, swimming pools, falling water, paved terraces, planting and a boundary wall.',
      'ماکت یک ویلای شخصی با حجم‌های منحنی، شیشه‌های سرتاسری، استخرها، آبشار، کف‌سازی حیاط، پوشش گیاهی و دیوار محوطه.',
    ),
    scope: [
      c('Villa architecture', 'معماری ویلا'),
      c('Pools & cascades', 'استخر و آبشار'),
      c('Landscape', 'محوطه‌سازی'),
      c('Interior hints', 'فضای داخلی'),
    ],
    featured: false,
    gallery: [g('villa', 1, 1280, 1280), g('villa', 2, 1280, 1280), g('villa', 3, 1280, 1280), g('villa', 4, 1280, 1280)],
    composition: {
      bg: '#E4E9D6', word: 'VILLA', wordColor: '#55603F',
      wordSize: 30, wordX: 2, wordY: 10, wordTracking: -0.045, aspect: '4 / 5',
      cutout: null, photo: { w: 78, x: 18, b: 3 },
      mobile: { aspect: '4 / 5', wordSize: 30, wordX: 2, wordY: 10, cutout: null, photo: { w: 78, x: 18, b: 3 } },
    },
  },
];

export const projectById = (id: string) => projects.find(p => p.id === id);

/* ------------------------------------------------------------------ */
/*  Process                                                            */
/* ------------------------------------------------------------------ */

export const process = [
  {
    n: '01',
    icon: 'draw' as const,
    title: c('Design & 3D modelling', 'طراحی و مدل‌سازی سه‌بعدی'),
    body: c('Reading drawings and turning spaces and systems into a buildable model.', 'خواندن نقشه‌ها و تبدیل فضا و سیستم به مدلی که قابل ساخت باشد.'),
  },
  {
    n: '02',
    icon: 'cut' as const,
    title: c('Cutting & fabrication', 'برش و ساخت قطعات'),
    body: c('Component preparation, laser cutting and building volumes and structure.', 'آماده‌سازی قطعات، برش لیزری و ساخت احجام و سازه‌ها.'),
  },
  {
    n: '03',
    icon: 'pipe' as const,
    title: c('Piping & detailing', 'لوله‌کشی و جزئیات'),
    body: c('Acrylic and metal pipe runs, equipment and the small things that sell scale.', 'اجرای لوله‌های پلکسی و فلزی، تجهیزات و جزئیاتی که مقیاس را باورپذیر می‌کنند.'),
  },
  {
    n: '04',
    icon: 'light' as const,
    title: c('Assembly & finishing', 'مونتاژ و پرداخت'),
    body: c('Final assembly, paint, lighting and a careful pass over every edge.', 'مونتاژ نهایی، رنگ، نورپردازی و بازبینی دقیق همهٔ لبه‌ها.'),
  },
];

/* ------------------------------------------------------------------ */
/*  Detail photographs (craft, close-up)                               */
/* ------------------------------------------------------------------ */

export const details: { src: string; w: number; h: number; caption: Copy }[] = [
  { src: '/images/detail/detail-01.webp', w: 825, h: 1100, caption: c('Glazing detail, held in hand', 'جزئیات شیشه‌کاری، در دست') },
  { src: '/images/detail/detail-02.webp', w: 1100, h: 1000, caption: c('Scale figures', 'فیگورهای مقیاس') },
  { src: '/images/detail/detail-03.webp', w: 825, h: 1100, caption: c('Figures and shadows', 'فیگورها و سایه‌ها') },
];

/* ------------------------------------------------------------------ */
/*  SEO                                                                */
/* ------------------------------------------------------------------ */

export const meta = {
  fa: {
    title: 'زهرا گودرزی‌راد | طراحی و ساخت ماکت',
    description:
      'پورتفولیوی زهرا گودرزی‌راد؛ طراح و سازندهٔ ماکت‌های معماری و صنعتی — از نیروگاه و پالایشگاه تا تأسیسات ساختمان، تصفیه‌خانه و ماکت‌های شهری.',
    ogLocale: 'fa_IR',
    altLocale: 'en_US',
  },
  en: {
    title: 'Zahra Goudarzi Rad — Scale Model Designer & Maker',
    description:
      'Portfolio of Zahra Goudarzi Rad, scale model designer and maker — architectural, industrial, power and process plant models, built by hand.',
    ogLocale: 'en_US',
    altLocale: 'fa_IR',
  },
};

/* Schema.org Person for rich results; keeps contact details in sync with the page. */
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Zahra Goudarzi Rad',
  alternateName: 'زهرا گودرزی‌راد',
  jobTitle: 'Scale Model Designer & Maker',
  url: site.domain,
  image: `${site.domain}/images/og-cover.jpg`,
  email: site.contact.email,
  telephone: site.contact.phone,
};
