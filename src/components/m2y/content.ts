/**
 * M2Y Developers — bilingual brand portal content (single source of truth).
 * Every number and URL below is real and verified against the live M2Y
 * ecosystems. NO unbacked AI claims, NO fake testimonials, NO dead links.
 * English terms, URLs and numbers stay isolated with <bdi dir="ltr"> at the
 * render layer.
 */

export type Locale = "ar" | "en";

export interface Bilingual {
  ar: string;
  en: string;
}

export interface SectorLink {
  label: Bilingual;
  href: string;
}

export interface SectorStat {
  value: string;
  label: Bilingual;
}

export interface Sector {
  id: string;
  icon: "graduation" | "cog" | "chart" | "wrench" | "factory";
  accent: string;
  title: Bilingual;
  tagline: Bilingual;
  stats: SectorStat[];
  highlights: Bilingual[];
  links: SectorLink[];
  /** false = honest "coming soon" card with NO live link. */
  live: boolean;
}

export const BASE_URL = "https://m2y.net";
export const EDUCATION_URL = "https://smarteducation.sbs";
export const INVESTMENT_URL = "https://invist.m2y.net";

export const UI_LABELS: Record<string, Bilingual> = {
  brandTagline: { ar: "بوابة العلامة الرسمية", en: "Official brand portal" },
  navSectors: { ar: "القطاعات", en: "Sectors" },
  navTools: { ar: "الأدوات المجانية", en: "Free tools" },
  navHonesty: { ar: "مبدأ الصدق", en: "Honesty" },
  navContact: { ar: "المنصات", en: "Platforms" },
  heroBadge: { ar: "M2Y Developers — مجموعة هندسية تعليمية وصناعية", en: "M2Y Developers — engineering education & industrial group" },
  heroTitle: { ar: "منظومة M2Y: تعليم هندسي بعمق صناعي، وأدوات تعمل داخل متصفحك", en: "The M2Y ecosystem: engineering education with industrial depth, and tools that run in your browser" },
  heroSubtitle: {
    ar: "خمسة قطاعات رسمية تشتمل على شهادات مهنية دولية، بوابة الثانوية المصرية، جناح محاكيات صناعية حي، منصة استثمار وتحليلات مالية، وأدوات مجانية تعمل بالكامل داخل المتصفح — كل شيء عربي أولًا وإنجليزي، وكل رقم في هذه الصفحة حقيقي وموثق.",
    en: "Five official sectors: international professional certifications, the Egyptian high-school science portal, a live industrial simulator suite, an investment analytics platform, and browser-native free tools — Arabic-first and English throughout, with every number on this page real and verifiable.",
  },
  heroCtaPrimary: { ar: "ابدأ من التعليم والشهادات", en: "Start with education & certifications" },
  heroCtaEngineering: { ar: "استكشف جناح الهندسة", en: "Explore the engineering suite" },
  heroCtaInvestment: { ar: "منصة الاستثمار", en: "Investment platform" },
  statsTitle: { ar: "أرقام المنظومة — كما هي الآن، بلا مبالغة", en: "Ecosystem numbers — as they are today, no inflation" },
  sectorsTitle: { ar: "القطاعات الخمسة الرسمية", en: "The five official sectors" },
  sectorsSubtitle: { ar: "لكل قطاع روابط مباشرة إلى منصاته الحية وملخص بأهم ما فيه من محتوى فعلي.", en: "Each sector links directly to its live platform with a summary of its actual content." },
  liveBadge: { ar: "منصة حية", en: "Live platform" },
  roadmapBadge: { ar: "خارطة طريق مؤسسية", en: "Enterprise roadmap" },
  highlightsTitle: { ar: "ما ستجده فعليًا", en: "What you will actually find" },
  linksTitle: { ar: "روابط مباشرة", en: "Direct links" },
  visitPlatform: { ar: "فتح المنصة", en: "Open platform" },
  noLiveLinkNote: { ar: "هذه الأنظمة تبني كمنتجات مؤسسية مستقلة — لن نضيف روابط وهمية قبل الإطلاق الفعلي.", en: "These systems are being built as standalone enterprise products — no fake links will be added before a real launch." },
  honestyBadge: { ar: "Editorial & Technical Honesty", en: "Editorial & Technical Honesty" },
  honestyTitle: { ar: "ميثاق الصدق التحريري والتقني", en: "Our editorial & technical honesty charter" },
  honestyItems: {
    ar: "أدوات ومحاكيات حتمية 100%: كل محرك حسابي يعمل بمعادلات مغلقة الصيغة في متصفحك، ولا ننسب أي نتيجة إلى ذكاء اصطناعي توليدي. عربي أولًا: الشرح والواجهة والمحتوى يُبنى بالعربية بعمق مساوٍ للإنجليزية. صفر اشتراكات خفية: الأدوات المجانية مجانية فعلًا بلا تسجيل ولا رفع بيانات، ونتصفح لا يخفي شيئًا. أرقام موثقة: كل إحصاء في هذه البوابة يقابل محتوى حيًا على منصاتنا.",
    en: "100% deterministic tools: every computation engine runs closed-form equations in your browser, and we never attribute results to generative AI. Arabic-first: content and interfaces are built in Arabic with depth equal to English. Zero hidden subscriptions: free tools are genuinely free with no signup and no data upload, and we hide nothing. Verified numbers: every figure on this portal maps to live content on our platforms.",
  },
  honestyCta: { ar: "اقرأ سياسة المحتوى الكاملة", en: "Read the full content policy" },
  footerAbout: { ar: "M2Y Developers مجموعة هندسية تعليمية وصناعية عربية، تبني منصات تعليمية ومحاكيات وأنظمة صناعية بمعايير هندسية صارمة وصدق تحريري كامل.", en: "M2Y Developers is an Arabic engineering education & industrial group building learning platforms, simulators and industrial systems with strict engineering standards and full editorial honesty." },
  footerPlatforms: { ar: "المنصات الرسمية", en: "Official platforms" },
  footerSectorLinks: { ar: "روابط القطاعات", en: "Sector links" },
  footerLegal: { ar: "© M2Y Developers — جميع الحقوق محفوظة. m2y.net هي البوابة الرسمية للعلامة.", en: "© M2Y Developers — all rights reserved. m2y.net is the official brand portal." },
  langToggle: { ar: "English", en: "العربية" },
  ariaLocale: { ar: "تبديل اللغة", en: "Switch language" },
};

export const ECOSYSTEM_STATS: readonly SectorStat[] = [
  { value: "7", label: { ar: "شهادات مهنية دولية", en: "international certifications" } },
  { value: "20", label: { ar: "حاسبة صناعية معتمدة", en: "industrial calculators" } },
  { value: "298", label: { ar: "معادلة تفاعلية", en: "interactive equations" } },
  { value: "22", label: { ar: "مقررًا هندسيًا جامعيًا", en: "university engineering courses" } },
  { value: "20+", label: { ar: "محاكيًا صناعيًا حيًا", en: "live industrial simulators" } },
  { value: "7", label: { ar: "أدوات مجانية داخل المتصفح", en: "browser-native free tools" } },
];

const CERT_BDI = "CMRP، CAMA، CRE، PMP، Six Sigma، MLT، CRL";

export const SECTORS: readonly Sector[] = [
  {
    id: "education",
    icon: "graduation",
    accent: "#2563eb",
    live: true,
    title: { ar: "التعليم والشهادات المهنية الدولية", en: "Education & International Certifications" },
    tagline: {
      ar: "منصة التعليم الذكي: شهادات دولية بامتحانات تجريبية وشهادات PDF رسمية، وبوابة الثانوية العامة المصرية بعلم أعمق من الملخصات.",
      en: "Smart Education: international certifications with mock exams and official PDF certificates, plus the Egyptian high-school science portal built deeper than any summary sheet.",
    },
    stats: [
      { value: "7", label: { ar: "شهادات دولية", en: "international certifications" } },
      { value: "70", label: { ar: "درسًا عميقًا للثانوية", en: "deep HS lessons" } },
      { value: "355", label: { ar: "مثالًا محلولًا خطوة بخطوة", en: "worked examples" } },
      { value: "20+", label: { ar: "مختبرًا تفاعليًا", en: "interactive labs" } },
    ],
    highlights: [
      {
        ar: `7 شهادات مهنية دولية بمحتوى ثنائي اللغة ومراجعة موزعة FSRS-4.5 وامتحانات تجريبية وشهادات PDF رسمية: ${CERT_BDI}.`,
        en: "7 international professional certifications with bilingual content, FSRS-4.5 spaced repetition, mock exams and official PDF certificates: CMRP, CAMA, CRE, PMP, Six Sigma, MLT, CRL.",
      },
      {
        ar: "بوابة الثانوية العامة المصرية (علمي 2025/2026): 70 درسًا عميقًا و355 مثالًا محلولًا و35 مخطط SVG و27 خريطة ذهنية.",
        en: "Egyptian high-school science portal (2025/2026): 70 deep lessons, 355 worked examples, 35 SVG diagrams and 27 mind-maps.",
      },
      {
        ar: "معسكر الأساسيات التراكمي من الابتدائي إلى الثانوي، ومركز 96 صيغة بصرية، وأوراق مراجعة إنفوجرافيك جاهزة للطباعة A4.",
        en: "Cumulative Elementary→HS Foundations Bootcamp, a 96-visual-formula hub, and printable A4 infographic cheat sheets.",
      },
      {
        ar: "بنك أسئلة وبنك مقالات منفصلان مع تشخيص دقيق لنقاط الضعف، وأكثر من 400 فيديو منسق وأكثر من 20 مختبرًا تفاعليًا.",
        en: "Separated question & essay banks with pinpoint weakness diagnostics, 400+ curated videos and 20+ interactive labs.",
      },
    ],
    links: [
      { label: { ar: "الشهادات الدولية", en: "Certifications" }, href: `${EDUCATION_URL}/certifications` },
      { label: { ar: "بوابة الثانوية", en: "School portal" }, href: `${EDUCATION_URL}/school` },
      { label: { ar: "معسكر الأساسيات", en: "Foundations Bootcamp" }, href: `${EDUCATION_URL}/school/foundations` },
      { label: { ar: "مركز الصيغ البصرية", en: "Visual Formulas Hub" }, href: `${EDUCATION_URL}/school/formulas` },
      { label: { ar: "أوراق المراجعة", en: "Cheat Sheets" }, href: `${EDUCATION_URL}/school/cheatsheets` },
      { label: { ar: "بنك الأسئلة", en: "Question Bank" }, href: `${EDUCATION_URL}/school/question-bank` },
      { label: { ar: "بنك المقالات", en: "Essay Bank" }, href: `${EDUCATION_URL}/school/essay-bank` },
    ],
  },
  {
    id: "engineering",
    icon: "cog",
    accent: "#0891b2",
    live: true,
    title: { ar: "جناح الهندسة والمحاكيات الصناعية", en: "Engineering Suite & Industrial Simulators" },
    tagline: {
      ar: "حاسبات ومعادلات ومحاكيات حية بمراجع IEC وNEC وASME وAPI وISO — من التيار المستمر ومقاومة القواطع إلى شبكات المواسير ومنطق PLC.",
      en: "Calculators, equations and live simulators referencing IEC, NEC, ASME, API and ISO — from DC circuits and breaker sizing to pipe networks and PLC ladder logic.",
    },
    stats: [
      { value: "20", label: { ar: "حاسبة صناعية", en: "industrial calculators" } },
      { value: "298", label: { ar: "معادلة تفاعلية", en: "interactive equations" } },
      { value: "22", label: { ar: "مقررًا جامعيًا", en: "university courses" } },
      { value: "20+", label: { ar: "محاكيًا حيًا", en: "live simulators" } },
    ],
    highlights: [
      {
        ar: "20 حاسبة صناعية بمراجع IEC/NEC/ASME/API/ISO مع تقارير PDF احترافية، ومسارات تصميم متسلسلة تربط الحاسبات في خط واحد.",
        en: "20 industrial calculators (IEC/NEC/ASME/API/ISO) with PDF Pro reports, plus chained design pipelines linking calculators into one workflow.",
      },
      {
        ar: "298 معادلة تفاعلية، ومختبر علمي وكيميائي، و22 مقررًا هندسيًا جامعيًا، ومنحنيات هندسية بـApache ECharts.",
        en: "298 interactive equations, a scientific & chemistry workbench, 22 university engineering courses, and engineering curves on Apache ECharts.",
      },
      {
        ar: "ماستر كلاس SINAMICS لمحولات التردد، وأكثر من 20 محاكيًا حيًا: كهربية DC وAC/RLC، شبكات مواسير وهيدروليكا، PLC ومنطق السلم مع راسم ذبذبات، بوابات منطق رقمي، ومحاكيات ميكانيكية ومدنية.",
        en: "SINAMICS VFD MasterClass, and 20+ live simulators: electrical DC & AC/RLC, hydraulic & pipe networks, PLC/Ladder Logic with oscilloscope, digital logic gates, and mechanical & civil.",
      },
    ],
    links: [
      { label: { ar: "جناح الهندسة", en: "Engineering suite" }, href: `${EDUCATION_URL}/engineering` },
      { label: { ar: "مسارات التصميم المتسلسلة", en: "Chained Pipelines" }, href: `${EDUCATION_URL}/engineering/pipelines` },
      { label: { ar: "المعادلات التفاعلية", en: "Interactive Equations" }, href: `${EDUCATION_URL}/engineering/equations` },
      { label: { ar: "المختبر العلمي والكيميائي", en: "Scientific & Chemistry" }, href: `${EDUCATION_URL}/engineering/scientific` },
      { label: { ar: "الأكاديمية الجامعية", en: "University Academy" }, href: `${EDUCATION_URL}/engineering/academy` },
      { label: { ar: "المنحنيات الهندسية", en: "Engineering Curves" }, href: `${EDUCATION_URL}/engineering/charts` },
      { label: { ar: "ماستر كلاس SINAMICS", en: "SINAMICS MasterClass" }, href: `${EDUCATION_URL}/engineering/sinamics` },
    ],
  },
  {
    id: "investment",
    icon: "chart",
    accent: "#7c3aed",
    live: true,
    title: { ar: "الاستثمار والتحليلات المالية", en: "Investment & Financial Analytics" },
    tagline: {
      ar: "منصة M2Y الاستثمارية المستقلة: تحليلات وأدوات متابعة مالية على نطاق فرعي مخصص — البوابة الرسمية للوصول إليها.",
      en: "M2Y's standalone investment platform: financial analytics and tracking tools on its own subdomain — this is the official gateway.",
    },
    stats: [
      { value: "1", label: { ar: "منصة تحليلات مستقلة", en: "standalone analytics platform" } },
      { value: "100%", label: { ar: "روابط رسمية مباشرة", en: "official direct links" } },
    ],
    highlights: [
      {
        ar: "المنصة حية على نطاقها الخاص، ونقدمها هنا كما هي — بطاقة تعريفية نظيفة بلا أرقام متوهمة ولا شهادات ملفقة.",
        en: "The platform is live on its own domain and presented here as-is — a clean corporate card with no inflated numbers and no fabricated testimonials.",
      },
    ],
    links: [{ label: { ar: "فتح منصة الاستثمار", en: "Open investment platform" }, href: INVESTMENT_URL }],
  },
  {
    id: "free-tools",
    icon: "wrench",
    accent: "#059669",
    live: true,
    title: { ar: "استوديو الأدوات المجانية داخل المتصفح", en: "100% Browser-Native Free Tools" },
    tagline: {
      ar: "سبع أدوات احترافية تعمل بالكامل داخل متصفحك — صفر رفع للسيرفرات، صفر تسجيل، صفر اشتراك خفي.",
      en: "Seven professional tools that run entirely in your browser — zero uploads, zero signup, zero hidden subscriptions.",
    },
    stats: [
      { value: "7", label: { ar: "أدوات مجانية كاملة", en: "fully free tools" } },
      { value: "0", label: { ar: "بايت تُرفع لأي خادم", en: "bytes uploaded anywhere" } },
      { value: "100%", label: { ar: "معالجة داخل المتصفح", en: "in-browser processing" } },
    ],
    highlights: [
      {
        ar: "محلل بيانات CSV، محرر PDF مرئي، مستخرج جداول PDF، استوديو المخططات الهندسية، استوديو Mermaid للرسم بالكود، باني تقارير BI المرئي، والسبورة الهندسية الحرة.",
        en: "CSV Data Analyzer, Visual PDF Editor, PDF Table Extractor, Engineering Diagram Studio, Mermaid Diagram-as-Code Studio, Visual BI Report Builder, and the Freehand Engineering Whiteboard.",
      },
      {
        ar: "كل أداة محركها حتمي ومكتوب بمعادلات صريحة — نتائج قابلة للتحقق والتكرار، لا \"سحر\" غير مفسّر.",
        en: "Every tool runs a deterministic engine with explicit equations — verifiable, reproducible results, no unexplained \"magic\".",
      },
    ],
    links: [{ label: { ar: "فتح استوديو الأدوات", en: "Open the tools studio" }, href: `${EDUCATION_URL}/free-tools` }],
  },
  {
    id: "industrial-systems",
    icon: "factory",
    accent: "#b45309",
    live: false,
    title: { ar: "أنظمة إدارة التصنيع والصناعة", en: "Industrial & Manufacturing Systems" },
    tagline: {
      ar: "المسار المؤسسي الثالث في M2Y: أنظمة برمجية صناعية مستقلة تُبنى الآن وتُعلن عند جاهزيتها الفعلية.",
      en: "M2Y's third track: standalone industrial software systems currently in development, announced only when genuinely ready.",
    },
    stats: [
      { value: "2", label: { ar: "نظامين قيد البناء", en: "systems in active development" } },
      { value: "0", label: { ar: "روابط وهمية — دائمًا", en: "fake links — ever" } },
    ],
    highlights: [
      {
        ar: "LCT Maintenance: نظام إدارة صيانة صناعية مستقل.",
        en: "LCT Maintenance: a standalone industrial maintenance management system.",
      },
      {
        ar: "Wire Rope Inspection: نظام فحص وشهادات أسلاك الرفع المستقل.",
        en: "Wire Rope Inspection: a standalone lifting-wire inspection & certification system.",
      },
    ],
    links: [],
  },
];

export const HONESTY_LINK = `${EDUCATION_URL}/about`;
