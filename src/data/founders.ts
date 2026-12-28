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
  tags: string[];
}

export interface FounderFaq {
  question: string;
  answer: string;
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
  heroImage: string;
  headline: string;
  shortBio: string;
  bioParagraphs: string[];
  quote: string;
  stats: { label: string; value: string }[];
  quickFacts: { label: string; value: string }[];
  expertise: FounderExpertise[];
  ventures: FounderVenture[];
  credentials: string[];
  focusAreas: string[];
  linkedinHref: string;
  email: string;
  whatsappHref: string;
  faqs: FounderFaq[];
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
    shortTitle: "Accounting, UAE Tax & Business Setup Advisor",
    eyebrow: "Founder & Strategic Advisor · Dubai, UAE",
    location: "Dubai, United Arab Emirates",
    portraitImage: "/images/founders/midhun-nair.jpg",
    heroImage: PAGE_IMAGES.founderMidhunHero,
    headline:
      "Bridging UAE Company Formation with Audit-Ready Accounting, Corporate Tax & CFO Strategy.",
    shortBio:
      "Founder of RichMan Associate, 360 Accounting Co LLC, and Rising Minds International Institute — guiding international founders and SMEs across UAE company setup, Corporate Tax, VAT, and financial governance.",
    bioParagraphs: [
      "Midhun Mohandas Nair is a Dubai-based entrepreneur, corporate structuring advisor, and accounting specialist dedicated to helping startups, SMEs, and international investors establish compliant, financially resilient businesses in the United Arab Emirates.",
      "As the Founder of RichMan Associate and 360 Accounting Co LLC in Dubai, Midhun bridges a gap that most business setup agencies overlook: aligning initial Mainland, Free Zone, or Offshore incorporation directly with long-term UAE Corporate Tax compliance, VAT governance, IFRS bookkeeping, and corporate bank readiness.",
      "Beyond client advisory, Midhun founded Rising Minds International Institute to train finance and accounting professionals in practical UAE tax regulations and modern cloud ERP ecosystems. He also serves as an independent domain specialist and technical reviewer for UAE corporate setup and tax compliance frameworks.",
      "Known for his clear, practitioner-first counsel, Midhun works closely with founders to eliminate hidden compliance risks, optimize cross-border structures, and build finance functions that scale seamlessly across the GCC and international markets.",
    ],
    quote:
      "Incorporating a company in Dubai is only day one. True protection comes from structuring your license, accounting, Corporate Tax, and banking together from the very beginning.",
    stats: [
      { label: "Entities Advised", value: "5,000+" },
      { label: "Core Focus", value: "Setup, Tax & CFO" },
      { label: "UAE Authorities", value: "DET & 65+ Zones" },
      { label: "Base of Operations", value: "Dubai, UAE" },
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
        tags: ["Technical Review", "Rising Minds", "SME Governance"],
      },
    ],
    ventures: [
      {
        period: "Founder · Dubai, UAE",
        organization: "RichMan Associate",
        role: "Founder & Managing Partner",
        location: "Sheikh Zayed Road, Dubai",
        summary:
          "A full-lifecycle Dubai corporate consultancy delivering Mainland, Free Zone, and Offshore company formation, trade licensing, corporate banking readiness, Golden Visa, and ongoing FTA tax compliance.",
        highlights: [
          "End-to-end incorporation & licensing across Dubai DET and 65+ UAE Free Zones",
          "Authorized Partner pathway for Innovation City Free Zone & UAE advisory ecosystems",
          "Transparent, itemized fee advisory built around one-on-one founder accountability",
        ],
      },
      {
        period: "Founder · Est. 2023",
        organization: "360 Accounting Co LLC",
        role: "Founder & Principal Advisor",
        location: "Dubai, UAE",
        summary:
          "Specialized Dubai accounting and tax practice providing audit-ready bookkeeping, IFRS financial reporting, UAE Corporate Tax planning, VAT compliance, payroll, and fractional CFO advisory for startups and SMEs.",
        highlights: [
          "Dedicated SME bookkeeping, EmaraTax registration, and quarterly VAT filings",
          "Cloud accounting implementations on Zoho Books, QuickBooks, Xero, and Tally",
        ],
      },
      {
        period: "Founder · Education & Training",
        organization: "Rising Minds International Institute",
        role: "Founder & Curriculum Lead",
        location: "Dubai, UAE",
        summary:
          "Professional training institute established to equip finance and accounting practitioners with hands-on mastery of UAE Corporate Tax frameworks, VAT legislation, and live accounting software workflows.",
        highlights: [
          "Practical UAE Corporate Tax & VAT practitioner training programs",
          "Applied ERP & cloud bookkeeping workshops for regional finance teams",
        ],
      },
      {
        period: "Independent Specialist",
        organization: "UAE Advisory & Technical Review Network",
        role: "Independent Accounting, Tax & Setup Reviewer",
        location: "United Arab Emirates",
        summary:
          "Collaborates as an independent subject-matter advisor reviewing UAE company formation, DIFC/ADGM structuring, and Federal Tax Authority compliance guides for regulatory accuracy.",
        highlights: [
          "Technical review of Mainland, Free Zone, DIFC, and ADGM compliance frameworks",
          "Cross-border structuring clarity for global entrepreneurs relocating to Dubai",
        ],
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
    linkedinHref: "https://www.linkedin.com/company/richman-associate/",
    email: "info@richmanassociate.ae",
    whatsappHref: "https://wa.me/+971521934887",
    faqs: [
      {
        question:
          "How can I book a direct strategy consultation with Midhun Mohandas Nair?",
        answer:
          "Use the consultation form below or reach our Dubai desk via WhatsApp and mention that you would like a founder-level structuring review. Sessions are conducted in person at our Sheikh Zayed Road office or online across international time zones.",
      },
      {
        question:
          "What types of businesses does Midhun typically advise?",
        answer:
          "Midhun advises international founders, tech startups, trading companies, consultancies, e-commerce brands, and multi-entity SMEs looking to combine clean UAE incorporation with compliant Corporate Tax, VAT, and IFRS accounting from day one.",
      },
      {
        question:
          "Why combine business setup with accounting and Corporate Tax advice upfront?",
        answer:
          "Choosing the wrong Free Zone, activity code, or shareholding layout can disqualify a company from 0% Qualifying Free Zone Person (QFZP) relief or trigger corporate bank rejections. Structuring both together avoids costly restructuring later.",
      },
      {
        question:
          "Does RichMan Associate continue supporting my company after license issuance?",
        answer:
          "Yes. Through RichMan Associate and our allied accounting ecosystem, we handle post-setup UAE corporate banking, residency visas, EmaraTax registration, monthly IFRS bookkeeping, VAT returns, and annual license renewals.",
      },
    ],
    consultationDefaultService: "UAE Corporate Tax Advisory",
  },
  {
    slug: "co-founder",
    path: "/about/co-founder",
    name: "Co-Founder & Managing Director",
    firstName: "Co-Founder &",
    lastName: "Managing Director",
    initials: "CF",
    role: "Co-Founder & Managing Director",
    shortTitle: "Corporate Structuring, Licensing & Client Operations",
    eyebrow: "Co-Founder & Executive Director · Dubai, UAE",
    location: "Dubai, United Arab Emirates",
    // Replace with dedicated co-founder portrait when ready (e.g. "/images/founders/co-founder.jpg")
    portraitImage: PAGE_IMAGES.founderCoFounderPortrait,
    heroImage: PAGE_IMAGES.founderCoFounderHero,
    headline:
      "Leading Multi-Jurisdiction UAE Incorporation, Government Liaison & Executive Client Delivery.",
    shortBio:
      "Co-Founder of RichMan Associate overseeing Dubai Mainland & Free Zone licensing operations, VIP residency pathways, corporate banking partnerships, and client governance across the UAE.",
    bioParagraphs: [
      "As Co-Founder and Managing Director of RichMan Associate, our second founding partner leads end-to-end corporate formation operations, government authority coordination, and high-touch client delivery across the United Arab Emirates.",
      "With deep operational command of Dubai Department of Economy and Tourism (DET), UAE Free Zone authorities, GDRFA residency frameworks, and local banking compliance protocols, the Co-Founder ensures every founder transitions smoothly from initial concept to an active, bankable UAE entity.",
      "Working directly alongside senior business setup consultants and PRO specialists at our Sheikh Zayed Road headquarters, this leadership role anchors RichMan Associate's commitment to transparent pricing, predictable turnaround timelines, and discreet executive service.",
      "From complex multi-shareholder Mainland LLCs and regional headquarters to 10-year UAE Golden Visas and corporate trademark protection, every mandate is delivered with clear milestones and zero bureaucratic friction.",
    ],
    quote:
      "Global founders choose Dubai for speed and ambition. Our responsibility is to match that ambition with precision licensing, dependable timelines, and complete peace of mind.",
    stats: [
      { label: "Jurisdictions Covered", value: "65+ Authorities" },
      { label: "Core Focus", value: "Licensing & Banking" },
      { label: "Client Rating", value: "4.8 ★ Verified" },
      { label: "Headquarters", value: "Sheikh Zayed Rd" },
    ],
    quickFacts: [
      { label: "Primary Role", value: "Co-Founder & Managing Director" },
      { label: "Headquarters", value: "Sheikh Zayed Rd, Dubai, UAE" },
      {
        label: "Core Practice",
        value: "Mainland & Free Zone Licensing, Banking & Golden Visa",
      },
      {
        label: "Authority Network",
        value: "DET, DMCC, IFZA, Meydan, RAK Innovation City, GDRFA",
      },
      {
        label: "Advisory Format",
        value: "Executive Office Meetings & Global Video Briefings",
      },
    ],
    expertise: [
      {
        code: "01",
        title: "Dubai Mainland & Commercial Licensing",
        description:
          "Structuring 100% foreign-owned Dubai DET entities, LLC formations, branch offices, and regulated commercial, professional, and industrial trade licenses.",
        tags: ["Dubai DET", "100% Ownership", "LLC & Branches"],
      },
      {
        code: "02",
        title: "UAE Free Zone Partnerships & Selection",
        description:
          "Direct partner-level coordination across 65+ UAE Free Zones including RAK Innovation City, IFZA, DMCC, Meydan, Shams, and SPC to match cost, visas, and activity codes.",
        tags: ["RAK Innovation City", "IFZA", "DMCC & Meydan"],
      },
      {
        code: "03",
        title: "UAE Corporate Bank Account Readiness",
        description:
          "Pre-vetting KYC dossiers, UBO disclosures, and business profiles to strengthen corporate account onboarding with Tier-1 UAE traditional and digital banks.",
        tags: ["KYC Readiness", "Tier-1 UAE Banks", "Multi-Currency"],
      },
      {
        code: "04",
        title: "UAE Golden Visa & Investor Residency",
        description:
          "Managing 10-year Golden Visa nominations, investor & executive residency processing, family sponsorship, Emirates ID biometrics, and VIP PRO clearances.",
        tags: ["10-Year Golden Visa", "Investor Visas", "VIP PRO"],
      },
      {
        code: "05",
        title: "Brand Protection & Trademark Registration",
        description:
          "Safeguarding intellectual property across the UAE Ministry of Economy through trademark searches, class filings, and commercial brand governance.",
        tags: ["UAE Trademarks", "Brand IP", "Ministry of Economy"],
      },
      {
        code: "06",
        title: "Executive Client Operations & Governance",
        description:
          "Overseeing RichMan Associate's multi-disciplinary advisory team, transparent fee schedules, and post-incorporation annual compliance calendars.",
        tags: ["Transparent Pricing", "Dedicated Desk", "Annual Renewals"],
      },
    ],
    ventures: [
      {
        period: "Co-Founder · Dubai, UAE",
        organization: "RichMan Associate",
        role: "Co-Founder & Managing Director",
        location: "Sheikh Zayed Road, Dubai",
        summary:
          "Directs corporate formation operations, Free Zone authority alliances, corporate banking facilitation, and executive client relationships across Dubai and the wider UAE.",
        highlights: [
          "Oversees Mainland, Free Zone, and Offshore incorporation delivery standards",
          "Leads strategic partner relationships across major UAE Free Zones and authorities",
          "Built RichMan Associate's zero-hidden-fee, single-point-of-contact delivery model",
        ],
      },
      {
        period: "Strategic Alliances",
        organization: "RichMan Business Ecosystem",
        role: "Executive Leadership & Partner Governance",
        location: "United Arab Emirates",
        summary:
          "Coordinates multi-brand corporate support across company formation, interiors, media, advisory, and enterprise expansion under the RichMan ecosystem.",
        highlights: [
          "Integrated post-launch support covering workspace, brand presence, and licensing",
          "Dedicated executive onboarding for international founders relocating to Dubai",
        ],
      },
    ],
    credentials: [
      "Co-Founder & Managing Director — RichMan Associate, Dubai, UAE",
      "Specialist in Dubai DET Mainland & 65+ UAE Free Zone Licensing Frameworks",
      "Executive Lead for Authorized Partner Coordination (RAK Innovation City & UAE Zones)",
      "Advisor on UAE Corporate Bank Account Readiness, KYC & UBO Documentation",
      "Oversees Investor Residency, VIP PRO & 10-Year UAE Golden Visa Delivery",
    ],
    focusAreas: [
      "Dubai Mainland (DET)",
      "Free Zone Setup",
      "Offshore Holding Entities",
      "UAE Corporate Banking",
      "10-Year Golden Visa",
      "Investor & Staff Visas",
      "UAE Trademark Filing",
      "PRO & Government Liaison",
      "External Regulatory Approvals",
      "Executive Relocation",
    ],
    linkedinHref: "https://www.linkedin.com/company/richman-associate/",
    email: "info@richmanassociate.ae",
    whatsappHref: "https://wa.me/+971521934887",
    faqs: [
      {
        question:
          "How does RichMan Associate's leadership stay involved in client incorporations?",
        answer:
          "Founding leadership reviews complex structures, multi-jurisdiction comparisons, and banking readiness files directly — ensuring founders receive senior strategic counsel rather than scripted broker sales pitches.",
      },
      {
        question:
          "Can we handle company formation and corporate banking remotely before arriving in Dubai?",
        answer:
          "Yes. Most UAE Free Zone and Mainland incorporation milestones are completed remotely, and we coordinate your Dubai arrival schedule efficiently for Emirates ID biometrics and bank verification.",
      },
      {
        question:
          "Do you support both Mainland and Free Zone licensing comparisons objectively?",
        answer:
          "Yes. Because RichMan Associate works directly across Dubai DET and 65+ UAE Free Zones, our recommendation is driven solely by your revenue model, client geography, and long-term cost structure.",
      },
    ],
    consultationDefaultService: "Dubai Mainland Company Formation",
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
