import { PAGE_IMAGES } from "./page-images";

export interface FounderVenture {
  period: string;
  organization: string;
  role: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface FounderExpertise {
  code: string;
  title: string;
  description: string;
  tags?: string[];
}

export interface FounderLeadershipSection {
  title: string;
  intro: string;
  listHeading?: string;
  priorities: string[];
}

export interface FounderVisionSection {
  title: string;
  paragraphs: string[];
  philosophyHighlight?: string;
}

export interface FounderFaq {
  question: string;
  answer: string;
}

export interface FounderConnectCta {
  title: string;
  subtitle: string;
}

export interface FounderProfile {
  slug: string;
  path: string;
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  shortTitle: string;
  eyebrow: string;
  location: string;
  portraitImage?: string;
  heroCutoutImage?: string;
  heroImage: string;
  headline?: string;
  shortBio: string;
  bioParagraphs?: string[];
  quote?: string;
  quoteAttribution?: string;
  stats?: { label: string; value: string }[];
  quickFacts?: { label: string; value: string }[];
  expertiseTitle?: string;
  expertiseSubtitle?: string;
  expertise?: FounderExpertise[];
  leadershipSection?: FounderLeadershipSection;
  visionSection?: FounderVisionSection;
  ventures?: FounderVenture[];
  credentials?: string[];
  focusAreas?: string[];
  linkedinHref?: string;
  email?: string;
  whatsappHref?: string;
  faqs?: FounderFaq[];
  connectCta?: FounderConnectCta;
  consultationDefaultService: string;
}

export interface TeamDepartment {
  code: string;
  title: string;
  role: string;
  focus: string;
  experience: string;
}

export const FOUNDERS: FounderProfile[] = [
  {
    slug: "midhun-nair",
    path: "/about/midhun-nair",
    name: "Midhun Mohandas Nair",
    firstName: "Midhun Mohandas",
    lastName: "Nair",
    initials: "MN",
    role: "Founder & Managing Partner",
    shortTitle: "Business Setup, UAE Corporate Tax, VAT & IFRS Advisory",
    eyebrow: "Founder & Managing Partner · RichMan Associate",
    location: "Sheikh Zayed Rd, Dubai, UAE",
    portraitImage: "/images/founders/midhun-nair.jpg",
    heroCutoutImage: "/images/founders/midhun-nair-cutout.png",
    heroImage: PAGE_IMAGES.founderMidhunHero,
    headline: "Business Setup, UAE Corporate Tax, VAT & IFRS Advisory.",
    shortBio:
      "Midhun Mohandas Nair is a Dubai-based entrepreneur, corporate structuring advisor, and accounting specialist — Founder of RichMan Associate, 360 Accounting Co LLC, and Rising Minds International Institute.",
    bioParagraphs: [
      "Midhun Mohandas Nair is a notable Dubai-based entrepreneur. He is also a well-known corporate structuring advisor and accounting specialist. With his illustrious role in client advisory, he is fully dedicated to helping start-ups, SMEs, and international investors establish compliant, financially resilient businesses in the United Arab Emirates.",
      "As the Founder of RichMan Associate and 360 Accounting Co LLC in Dubai, Midhun understands how businesses run in the UAE and how important are the primary stages of business formation. His outstanding experience in supporting foreign investors and working with business owners across the Middle East is reflected through his extensive suite of business solutions. With his firm RichMan Associate, he has tried to enhance the experience of entrepreneurs willing for a business setup in the UAE. With the end-to-end support solution, he had tried to bridge a gap that most business setup agencies overlook: aligning initial Mainland, Free Zone, or Offshore incorporation directly with long-term UAE Corporate Tax compliance, VAT governance, IFRS bookkeeping, and corporate bank readiness.",
      "Beyond client advisory, Midhun founded Rising Minds International Institute to train finance and accounting professionals in practical UAE tax regulations and modern cloud ERP ecosystems. He also serves as an independent domain specialist and technical reviewer for UAE corporate setup and tax compliance frameworks.",
      "Known for his clear, practitioner-first counsel, Midhun works closely with founders to eliminate hidden compliance risks, optimize cross-border structures, and build finance functions that scale seamlessly across the GCC and international markets.",
    ],
    quote:
      "Incorporating a company in Dubai is only day one. True protection comes from structuring your license, accounting, Corporate Tax, and banking together from the very beginning.",
    quoteAttribution: "Midhun Mohandas Nair, Founder & Managing Partner",
    stats: [
      { label: "Primary Role", value: "Founder & Managing Partner" },
      { label: "Core Practice", value: "Setup, Tax, VAT & IFRS" },
      { label: "Systems Fluency", value: "Zoho, Xero & EmaraTax" },
      { label: "Headquarters", value: "Sheikh Zayed Rd, Dubai" },
    ],
    quickFacts: [
      { label: "Primary Role", value: "Founder & Managing Partner" },
      { label: "Headquarters", value: "Sheikh Zayed Rd, Dubai, UAE" },
      {
        label: "Core Practice",
        value: "Business Setup, UAE Corporate Tax, VAT & IFRS Advisory",
      },
      {
        label: "Systems Fluency",
        value: "Zoho Books, QuickBooks, Xero, Tally & EmaraTax",
      },
      {
        label: "Advisory Format",
        value: "In-Person (Dubai HQ) & Global Video Consultations",
      },
    ],
    credentials: [
      "Founder of RichMan Associate — Dubai Corporate Consultancy & Business Setup",
      "Founder of 360 Accounting Co LLC — UAE Accounting, Tax & CFO Practice",
      "Founder of Rising Minds International Institute — Finance & UAE Tax Training",
      "Independent Technical Reviewer for UAE Business Setup, Corporate Tax & VAT Guides",
      "Specialist in IFRS Financial Reporting, FTA EmaraTax Filings & Cloud ERP Architecture",
    ],
    focusAreas: [
      "Dubai Mainland (DET)",
      "DMCC · IFZA · Meydan",
      "DIFC & ADGM Structuring",
      "RAK Innovation City",
      "UAE Corporate Tax (9% / 0% QFZP)",
      "FTA VAT Compliance",
      "Zoho Books & Xero",
      "Corporate Bank Readiness",
      "Fractional CFO Advisory",
      "UAE Golden Visa Structuring",
    ],
    expertiseTitle: "Areas of advisory expertise",
    expertiseSubtitle:
      "Practitioner-led guidance shaped by real regulatory filings, UAE authority coordination, and multi-industry client mandates.",
    expertise: [
      {
        code: "01",
        title: "UAE Business Setup & Corporate Structuring",
        description:
          "Strategic jurisdiction selection across Dubai Mainland (DET), UAE Free Zones (DMCC, IFZA, DIFC, ADGM, RAK Innovation City), and Offshore holding structures engineered for 100% ownership and banking clarity.",
        tags: ["Dubai Mainland", "Free Zones", "Holding Structures"],
      },
      {
        code: "02",
        title: "UAE Corporate Tax & VAT Compliance",
        description:
          "End-to-end Federal Tax Authority (FTA) registration, Qualifying Free Zone Person (QFZP) 0% eligibility assessment, Small Business Relief elections, VAT filing, and audit defense.",
        tags: ["9% Corporate Tax", "QFZP Structuring", "FTA VAT"],
      },
      {
        code: "03",
        title: "IFRS Accounting & Audit-Ready Bookkeeping",
        description:
          "Designing clean chart-of-accounts architectures, monthly financial reporting packs, statutory audit preparation, and internal controls for growth-stage startups and multi-entity groups.",
        tags: ["IFRS Reporting", "Audit Readiness", "Monthly Close"],
      },
      {
        code: "04",
        title: "Fractional CFO, Payroll & Treasury",
        description:
          "Cash-flow modeling, WPS payroll setup, banking relationship readiness, margin analysis, and board-level financial governance for international founders expanding into the Middle East.",
        tags: ["Fractional CFO", "WPS Payroll", "Treasury"],
      },
      {
        code: "05",
        title: "Cloud ERP & Accounting Software Systems",
        description:
          "Practical implementation, migration, and automation across leading UAE-compliant accounting platforms tailored to trading, SaaS, e-commerce, and service firms.",
        tags: ["Zoho Books", "QuickBooks", "Xero", "Tally"],
      },
      {
        code: "06",
        title: "Regulatory Review & Finance Training",
        description:
          "Technical compliance review of UAE business setup and tax guidance alongside practitioner training programs upskilling finance professionals across the Emirates.",
      },
    ],
    linkedinHref: "https://www.linkedin.com/company/richman-associate/",
    email: "info@richmanassociate.ae",
    connectCta: {
      title: "Consult with Midhun Mohandas Nair",
      subtitle:
        "In-Person (Dubai HQ) & Global Video Consultations — Business Setup, UAE Corporate Tax, VAT & IFRS Advisory.",
    },
    consultationDefaultService: "UAE Corporate Tax Advisory",
  },
  {
    slug: "rogin-tom-roy",
    path: "/about/rogin-tom-roy",
    name: "Rogin Tom Roy",
    firstName: "Rogin Tom",
    lastName: "Roy",
    initials: "RR",
    role: "Co-Founder & Chief Executive Officer",
    shortTitle: "Business Setup & Corporate Strategy",
    eyebrow: "Co-Founder & CEO · RichMan Associate",
    location: "Dubai, UAE",
    portraitImage: "/images/founders/rogin-tom-roy.jpg",
    heroCutoutImage: "/images/founders/rogin-tom-roy-cutout.png",
    heroImage: PAGE_IMAGES.founderCoFounderHero,
    headline:
      "Empowering Entrepreneurs. Shaping Business Opportunities. Building A Better Tomorrow.",
    shortBio:
      "A strategic business leader with over a decade of hands-on, practical experience in the UAE business setup industry, Rogin’s core expertise is business setup and corporate strategy.",
    bioParagraphs: [
      "A strategic business leader with over a decade of hands-on, practical experience in the UAE business setup industry, Rogin’s core expertise is business setup and corporate strategy. Rogin is a trusted name in the business consultancy industry, dedicated to helping new entrepreneurs, investors, and international businesses establish and grow their presence across the United Arab Emirates.",
      "Rogin Tom Roy is the Co-Founder and Chief Executive Officer of RichMan Associate, the fastest-growing business consultancy firm in Dubai. Being a part of the industry, he plays an instrumental role in assisting clients with their company formation requirements in the UAE. He has been a great support for his team of consultants, bringing over his extensive experience in the UAE business setup and corporate consultancy industry.",
      "With a strong understanding of the UAE's evolving business environment, new company formation and compliance rules, procedures, and building a presence in the entrepreneurial landscape, Rogin has developed his professional acumen, centered on helping businesses navigate the complexities of establishing and expanding their operations in the Emirates.",
      "As a perceptive business leader, he focuses on strategic growth, client relationships, ensuring operational excellence, and building meaningful partnerships within the UAE's evolving business ecosystem.",
      "At RichMan Associate, Rogin plays an instrumental role in shaping the company's vision, strengthening its market presence, and creating business opportunities for entrepreneurs from across the globe.",
      "He believes that successful business formation goes beyond obtaining a license. It requires a combination of the right strategy, reliable guidance, and a strong foundation for long-term growth.",
    ],
    quote:
      "Our goal is not simply to help entrepreneurs establish companies in the UAE. It is to create opportunities, build lasting partnerships, and support their journey towards sustainable business success.",
    quoteAttribution: "Rogin Tom Roy, Co-Founder & CEO, RichMan Associate",
    stats: [
      { label: "Industry Experience", value: "10+ Years" },
      { label: "Core Focus", value: "Setup & Strategy" },
      { label: "Market Expertise", value: "Mainland & Free Zones" },
      { label: "Base of Operations", value: "Dubai, UAE" },
    ],
    quickFacts: [
      { label: "Industry Experience", value: "10+ Years" },
      { label: "Core Focus", value: "Business Setup & Corporate Strategy" },
      { label: "Market Expertise", value: "UAE Mainland & Free Zones" },
      { label: "Base of Operations", value: "Dubai, UAE" },
    ],
    expertiseTitle: "Leadership & Professional Expertise",
    expertise: [
      {
        code: "01",
        title: "UAE Business Setup & Company Formation",
        description:
          "Extensive industry knowledge of UAE company formation, including Mainland, Free Zone, and Offshore jurisdictions, helping entrepreneurs identify suitable business structures.",
      },
      {
        code: "02",
        title: "Strategic Business Development",
        description:
          "Driving business growth through proper planning and a strategic approach, giving guidance on market opportunities, sustaining corporate partnerships, and enhancing long-term business development initiatives.",
      },
      {
        code: "03",
        title: "Corporate Strategy & Expansion",
        description:
          "Supporting business expansion through informed decision-making, market positioning, and an understanding of the UAE's dynamic commercial landscape.",
      },
      {
        code: "04",
        title: "International Investor Relations",
        description:
          "Building strong business relationships with international entrepreneurs, investors, and business owners through guidance and end-to-end business support solutions, helping them explore opportunities in the UAE.",
      },
      {
        code: "05",
        title: "Strategic Partnerships",
        description:
          "Developing strong relationships across the UAE business ecosystem to create value-driven opportunities and strengthen corporate networks.",
      },
      {
        code: "06",
        title: "Entrepreneurship & Business Growth",
        description:
          "Championing entrepreneurial development by helping startups, SMEs, and international businesses establish a strong foundation for future growth.",
      },
    ],
    leadershipSection: {
      title: "Leadership at RichMan Associate",
      intro:
        "As Co-Founder & CEO, Rogin Tom Roy contributes to strategic direction, business development, and continued expansion of RichMan Associate.",
      listHeading: "His leadership priorities include:",
      priorities: [
        "Strengthening RichMan Associate's position in the UAE business setup industry.",
        "Building long-term relationships with global entrepreneurs and investors.",
        "Expanding strategic partnerships and business opportunities.",
        "Enhancing the overall client experience through professional and transparent services.",
        "Encouraging innovation, operational excellence, and sustainable organisational growth.",
      ],
    },
    visionSection: {
      title: "Vision & Leadership Philosophy",
      paragraphs: [
        "Rogin believes that entrepreneurship is one of the strongest drivers of economic growth and innovation.",
        "His vision is to contribute building RichMan Associate into a trusted business establishment and corporate consultancy partner for entrepreneurs worldwide.",
        "By combining industry experience, strategic thinking, and a client-first approach, he aims to make the UAE an accessible and rewarding destination for businesses looking to grow internationally.",
      ],
      philosophyHighlight:
        "His philosophy is simple: Build trust, create opportunities, and grow together.",
    },
    connectCta: {
      title: "Connect with Our Leadership Team",
      subtitle:
        "Planning to establish or expand your business in the UAE? Reach us at RichMan Associate and take your next step towards building a successful business in the Emirates.",
    },
    consultationDefaultService: "Mainland Company Formation",
  },
];

export const CORE_TEAM_DEPARTMENTS: TeamDepartment[] = [
  {
    code: "01",
    title: "Business Setup & Licensing Advisors",
    role: "Mainland, Free Zone & Offshore Specialists",
    focus:
      "Activity code mapping, DET & Free Zone jurisdiction comparisons, and transparent fee proposals.",
    experience: "65+ UAE Jurisdictions",
  },
  {
    code: "02",
    title: "Corporate Tax, VAT & IFRS Specialists",
    role: "FTA Compliance & Cloud Accounting Desk",
    focus:
      "EmaraTax Corporate Tax filings, VAT returns, Zoho Books / IFRS monthly bookkeeping, and audit prep.",
    experience: "FTA & IFRS Aligned",
  },
  {
    code: "03",
    title: "Government Liaison & VIP PRO Desk",
    role: "Immigration, Residency & Approvals",
    focus:
      "Investor visas, 10-year UAE Golden Visas, Emirates ID, MOHRE labor quotas, and external clearances.",
    experience: "DET · GDRFA · Amer",
  },
  {
    code: "04",
    title: "Corporate Banking & Client Success",
    role: "KYC Preparation & Post-Launch Support",
    focus:
      "Bank onboarding files, UBO compliance packs, trademark filings, and ongoing annual renewals.",
    experience: "Dedicated Account Desk",
  },
];

export function getFounderBySlug(slug: string): FounderProfile | undefined {
  return FOUNDERS.find((f) => f.slug === slug);
}
