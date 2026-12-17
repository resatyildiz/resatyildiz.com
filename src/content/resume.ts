import type { Locale } from 'next-intl';

export type YearMonth = `${number}-${number}`;

export type Role = {
  title: string;
  company: string;
  companyUrl?: string;
  location?: string;
  start: YearMonth;
  end?: YearMonth;
  highlights: string[];
};

export type DomainKind = 'travel' | 'automotive' | 'commerce' | 'corporate';

export type Domain = {
  kind: DomainKind;
  title: string;
  description: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Education = {
  degree: string;
  school: string;
  period: string;
};

export type Language = {
  name: string;
  level: string;
};

export type Resume = {
  headline: string;
  location: string;
  summary: string;
  domains: Domain[];
  roles: Role[];
  skills: SkillGroup[];
  education: Education[];
  languages: Language[];
};

export const profile = {
  name: 'Reşat Yıldız',
  givenName: 'Reşat',
  familyName: 'Yıldız',
  alternateNames: ['Resat Yildiz', 'Reşat YILDIZ'],
  jobTitle: 'Senior Frontend Developer',
  email: 'iletisim@resatyildiz.com',
  url: 'https://resatyildiz.com',
  photo: '/images/resat-yildiz.jpg',
  cv: '/resat-yildiz-cv.pdf',
  socials: {
    github: 'https://github.com/resatyildiz',
    linkedin: 'https://www.linkedin.com/in/resatyildiz',
    medium: 'https://medium.com/@resatyildiz',
  },
} as const;

const stack = 'React, Next.js, TypeScript';

const frontendSkills = [
  'React',
  'Next.js',
  'React Native',
  'TypeScript',
  'JavaScript',
  'Lit',
];

const librarySkills = [
  'Redux Toolkit',
  'TanStack Query',
  'TanStack Table',
  'Storybook',
  'Ant Design',
  'Vite',
  'i18n (next-intl, i18next)',
];

const testingSkills = ['Jest', 'Playwright', 'Cypress'];

const infrastructureSkills = ['Azure', 'Docker', 'Dokploy', 'MinIO'];

const backendSkills = ['.NET Core', 'Supabase', 'Redis', 'RabbitMQ'];

const monitoringSkills = ['Sentry', 'Datadog', 'Graylog'];

const analyticsSkills = [
  'Google Analytics 4',
  'Meta Pixel',
  'Microsoft Clarity',
];

const en: Resume = {
  headline: `${profile.jobTitle} · ${stack}`,
  location: 'Kayseri, Türkiye',
  summary:
    'Senior Frontend Developer with more than 10 years in software development. I build user-friendly, performance-focused web and mobile applications with React, Next.js and React Native, with hands-on domain experience in travel, e-commerce and automotive products.',
  domains: [
    {
      kind: 'travel',
      title: 'Travel & Tourism',
      description:
        'Flight, bus, ferry, transfer, car rental, hotel and tour booking flows on jollytur.com at Gordion.',
    },
    {
      kind: 'automotive',
      title: 'Automotive',
      description:
        'Co-founder of Otomilyon, a used-car valuation platform; I build its technical infrastructure.',
    },
    {
      kind: 'commerce',
      title: 'E-commerce & Marketplaces',
      description:
        'E-commerce dashboard at Mazaka; hizlakapinda.com, a regional-products marketplace (.NET Core, Next.js).',
    },
    {
      kind: 'corporate',
      title: 'Corporate Web',
      description:
        'Corporate websites and brand work as XZENSOFT: CBM Mobilya (furniture), Macitler Et, Savolli Mobilya (furniture).',
    },
  ],
  roles: [
    {
      title: 'Senior Frontend Developer',
      company: 'Gordion',
      companyUrl: 'https://www.gordionteknoloji.com',
      location: 'Istanbul',
      start: '2023-07',
      highlights: [
        'Senior frontend developer in the team rewriting jollytur.com, a multi-product online travel platform.',
        'Deliver end-to-end booking funnels for hotels, flights, bus, ferry, transfer and car rental: search planner, listing, filtering and sorting, seat selection, checkout, payment and confirmation.',
        'Built checkout and payment steps covering passenger and invoice forms, card payments, installments, points, campaigns and timed-cart expiry flows.',
        'Developed search-experience features such as the lowest-fare calendar, saved searches, skeleton loaders and empty-state animations.',
        'Implement features across web and mobile app, including member flows: session persistence at sign-in, consent texts and reservation lists and details.',
        'Set up Next.js infrastructure for new projects, maintain existing B2C and corporate products, and introduce approaches that improve developer experience.',
      ],
    },
    {
      title: 'Frontend Team Lead',
      company: 'Mazaka',
      location: 'Istanbul',
      start: '2022-08',
      end: '2023-07',
      highlights: [
        'Built a new e-commerce dashboard for end users from scratch with React and TypeScript.',
        'Created polymorphic, reusable components and documented them in Storybook.',
        'Refactored existing React projects, contributed to corporate client projects in all phases, and built third-party API integrations on .NET Core.',
      ],
    },
    {
      title: 'Senior Frontend Developer',
      company: 'Mazaka',
      start: '2021-10',
      end: '2022-08',
      highlights: [],
    },
    {
      title: 'Frontend Developer',
      company: 'Xzensoft',
      start: '2020-02',
      end: '2021-10',
      highlights: [],
    },
    {
      title: 'Frontend Web Developer',
      company: 'CUBS Akıllı Yaşam',
      start: '2018-07',
      end: '2020-02',
      highlights: [],
    },
    {
      title: 'Frontend Developer',
      company: 'Detaysoft',
      start: '2018-01',
      end: '2018-07',
      highlights: [],
    },
  ],
  skills: [
    { title: 'Frontend', items: frontendSkills },
    { title: 'Libraries & Tooling', items: librarySkills },
    { title: 'Testing', items: testingSkills },
    {
      title: 'Backend & Integration',
      items: [...backendSkills, 'REST API integrations'],
    },
    { title: 'Infrastructure & DevOps', items: infrastructureSkills },
    { title: 'Monitoring & Logging', items: monitoringSkills },
    { title: 'Analytics & Tracking', items: analyticsSkills },
    {
      title: 'Ways of Working',
      items: ['Scrum', 'Agile project management', 'Team leadership'],
    },
  ],
  education: [
    {
      degree: 'BA, Labor Economics & Industrial Relations',
      school: 'Cumhuriyet University',
      period: '2012 – 2016',
    },
    {
      degree: 'Computer Programming',
      school: 'Cumhuriyet University',
      period: '2017',
    },
  ],
  languages: [
    { name: 'Turkish', level: 'Native' },
    { name: 'English', level: 'Professional working' },
  ],
};

const tr: Resume = {
  headline: `${profile.jobTitle} · ${stack}`,
  location: 'Kayseri, Türkiye',
  summary:
    "Yazılım geliştirmede 10 yılı aşkın deneyime sahip bir Senior Frontend Developer'ım. React, Next.js ve React Native ile kullanıcı dostu, performans odaklı web ve mobil uygulamalar geliştiriyorum; seyahat, e-ticaret ve otomotiv ürünlerinde sahada edinilmiş alan deneyimim var.",
  domains: [
    {
      kind: 'travel',
      title: 'Seyahat & Turizm',
      description:
        "Gordion'da jollytur.com için uçak, otobüs, feribot, transfer, araç kiralama, otel ve tur rezervasyon akışları.",
    },
    {
      kind: 'automotive',
      title: 'Otomotiv',
      description:
        "İkinci el araç değerleme platformu Otomilyon'un kurucu ortağıyım; teknik altyapısını ben kuruyorum.",
    },
    {
      kind: 'commerce',
      title: 'E-ticaret & Pazaryerleri',
      description:
        "Mazaka'da e-ticaret yönetim paneli; yöresel ürün pazaryeri hizlakapinda.com (.NET Core, Next.js).",
    },
    {
      kind: 'corporate',
      title: 'Kurumsal Web',
      description:
        'XZENSOFT çatısı altında kurumsal web siteleri ve marka çalışmaları: CBM Mobilya, Macitler Et, Savolli Mobilya.',
    },
  ],
  roles: [
    {
      title: 'Senior Frontend Developer',
      company: 'Gordion',
      companyUrl: 'https://www.gordionteknoloji.com',
      location: 'İstanbul',
      start: '2023-07',
      highlights: [
        "Çok ürünlü online seyahat platformu jollytur.com'u baştan yazan ekipte Senior Frontend Developer olarak çalışıyorum.",
        'Otel, uçak, otobüs, feribot, transfer ve araç kiralama için uçtan uca rezervasyon akışları geliştiriyorum: arama planlayıcı, listeleme, filtreleme ve sıralama, koltuk seçimi, ödeme ve onay.',
        'Yolcu ve fatura formları, kartla ödeme, taksit, puan, kampanya ve süreli sepet akışlarını kapsayan ödeme adımlarını geliştirdim.',
        'En düşük fiyat takvimi, kayıtlı aramalar, skeleton yükleyiciler ve boş durum animasyonları gibi arama deneyimi özellikleri geliştirdim.',
        'Web ve mobil uygulamada üyelik akışlarını geliştiriyorum: girişte oturum sürekliliği, onay metinleri, rezervasyon listeleri ve detayları.',
        'Yeni projeler için Next.js altyapısını kuruyor, mevcut B2C ve kurumsal ürünlerin bakımını üstleniyor, geliştirici deneyimini iyileştiren yaklaşımlar getiriyorum.',
      ],
    },
    {
      title: 'Frontend Team Lead',
      company: 'Mazaka',
      location: 'İstanbul',
      start: '2022-08',
      end: '2023-07',
      highlights: [
        'Son kullanıcılar için yeni bir e-ticaret yönetim panelini React ve TypeScript ile sıfırdan geliştirdim.',
        "Polimorfik, yeniden kullanılabilir bileşenler oluşturup Storybook'ta dokümante ettim.",
        'Mevcut React projelerini yeniden yapılandırdım, kurumsal müşteri projelerinin tüm aşamalarına katkı verdim ve .NET Core üzerinde üçüncü parti API entegrasyonları geliştirdim.',
      ],
    },
    {
      title: 'Senior Frontend Developer',
      company: 'Mazaka',
      start: '2021-10',
      end: '2022-08',
      highlights: [],
    },
    {
      title: 'Frontend Developer',
      company: 'Xzensoft',
      start: '2020-02',
      end: '2021-10',
      highlights: [],
    },
    {
      title: 'Frontend Web Developer',
      company: 'CUBS Akıllı Yaşam',
      start: '2018-07',
      end: '2020-02',
      highlights: [],
    },
    {
      title: 'Frontend Developer',
      company: 'Detaysoft',
      start: '2018-01',
      end: '2018-07',
      highlights: [],
    },
  ],
  skills: [
    { title: 'Frontend', items: frontendSkills },
    { title: 'Kütüphaneler & Araçlar', items: librarySkills },
    { title: 'Test', items: testingSkills },
    {
      title: 'Backend & Entegrasyon',
      items: [...backendSkills, 'REST API entegrasyonları'],
    },
    { title: 'Altyapı & DevOps', items: infrastructureSkills },
    { title: 'İzleme & Loglama', items: monitoringSkills },
    { title: 'Analitik & Takip', items: analyticsSkills },
    {
      title: 'Çalışma Biçimi',
      items: ['Scrum', 'Agile proje yönetimi', 'Ekip liderliği'],
    },
  ],
  education: [
    {
      degree: 'Çalışma Ekonomisi ve Endüstri İlişkileri, Lisans',
      school: 'Cumhuriyet Üniversitesi',
      period: '2012 – 2016',
    },
    {
      degree: 'Bilgisayar Programcılığı',
      school: 'Cumhuriyet Üniversitesi',
      period: '2017',
    },
  ],
  languages: [
    { name: 'Türkçe', level: 'Ana dil' },
    { name: 'İngilizce', level: 'Profesyonel çalışma yetkinliği' },
  ],
};

const resumes: Record<Locale, Resume> = { en, tr };

export const getResume = (locale: Locale) => resumes[locale];
