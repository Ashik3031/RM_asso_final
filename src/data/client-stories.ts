export type StoryCategory =
  | "all"
  | "company-formation"
  | "tax-accounting"
  | "banking-residency";

export interface StoryMilestone {
  phase: string;
  title: string;
  detail: string;
}

export interface StoryDeliverable {
  title: string;
  detail: string;
}

export interface StoryTakeaway {
  title: string;
  detail: string;
}

export interface ClientStory {
  id: string;
  slug: string;
  category: Exclude<StoryCategory, "all">;
  categoryLabel: string;
  eyebrow: string;
  shortHeadline: string;
  fullTitle: string;
  originRoute: string;
  jurisdiction: string;
  metricValue: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  video?: string;
  summary: string;
  clientSnapshot: {
    sector: string;
    structure: string;
    teamScope: string;
    turnaround: string;
  };
  challenge: string;
  challengeMore: string;
  solution: string;
  solutionMore: string;
  outcome: string;
  outcomeMore: string;
  milestones: StoryMilestone[];
  quote: string;
  clientAttribution: string;
  servicesDelivered: string[];
  deliverableDetails: StoryDeliverable[];
  founderTakeaways: StoryTakeaway[];
  keyMetrics: { value: string; label: string }[];
  relatedHref: string;
  relatedLabel: string;
}

export const STORY_CATEGORIES: { id: StoryCategory; label: string }[] = [
  { id: "all", label: "All Stories" },
  { id: "company-formation", label: "Company Formation" },
  { id: "tax-accounting", label: "Tax & Accounting" },
  { id: "banking-residency", label: "Banking & Residency" },
];

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: "mr-spay-youtuber-uae-license",
    slug: "mr-spay-youtuber-uae-license-handover",
    category: "company-formation",
    categoryLabel: "Company Formation",
    eyebrow: "Creator Milestone · License Handover",
    shortHeadline: "YouTuber Mr. Spay launches his licensed UAE venture.",
    fullTitle:
      "YouTuber Mr. Spay Receives His Official UAE Trade License with RichMan Associate",
    originRoute: "YouTube Creator · UAE",
    jurisdiction: "UAE Free Zone · Media & Creator License",
    metricValue: "100%",
    metricLabel: "Creator Ownership",
    image: "/images/client-stories/mr-spay-license-handover.jpg",
    imageAlt:
      "YouTuber Mr. Spay receiving his official UAE trade license alongside RichMan Associate founders Midhun Mohandas Nair and Rogin Tom Roy",
    video: encodeURI(
      "/videos/Another successful milestone! 🎉 A happy client, a smooth licence handover, and another business .mp4"
    ),
    summary:
      "Popular YouTuber Mr. Spay partnered with RichMan Associate to structure and secure his official UAE trade license — turning a fast-growing digital creator brand into a 100% creator-owned media business ready for global brand deals and Dubai expansion.",
    clientSnapshot: {
      sector: "YouTube, Digital Media & Content Creation",
      structure: "100% Creator-Owned UAE Free Zone LLC",
      teamScope: "Creator Trade License · Residency & Banking Path",
      turnaround: "Smooth Fast-Track License Handover",
    },
    challenge:
      "Turning a major YouTube channel into an international business requires more than just a generic license — it demands accurate digital media activity codes, transparent brand-deal invoicing, and banking clarity across global platforms.",
    challengeMore:
      "Many digital creators face delays or mismatched setup packages that overlook content production permissions, sponsorship compliance, or cross-border UAE tax planning.",
    solution:
      "RichMan Associate structured the right UAE Free Zone media and content creation activities, coordinated every registration step directly with the authority, and guided Mr. Spay smoothly through official license issuance.",
    solutionMore:
      "Backed personally by founders Midhun Mohandas Nair and Rogin Tom Roy, our team handled trade name reservation, incorporation documents, official in-person license handover, and a clear roadmap for UAE residency and corporate banking.",
    outcome:
      "Mr. Spay officially received his framed UAE trade license in person with the RichMan Associate leadership team — establishing 100% ownership and a compliant Dubai base for his YouTube and media operations.",
    outcomeMore:
      "With his UAE company live, he can sign and invoice international brand partnerships directly, collaborate with studios and agencies across the Emirates, and scale with dedicated ongoing compliance support.",
    milestones: [
      {
        phase: "Stage 01",
        title: "Creator activity & jurisdiction mapping",
        detail:
          "Selected the ideal UAE Free Zone structure and locked in digital media, content creation, and brand partnership activity codes.",
      },
      {
        phase: "Stage 02",
        title: "Fast-track registration & KYC",
        detail:
          "Completed trade name reservation, verification, and digital company incorporation paperwork without unnecessary delays.",
      },
      {
        phase: "Stage 03",
        title: "Official UAE trade license handover",
        detail:
          "Celebrated the official license handover in person with RichMan Associate founders and Free Zone leadership.",
      },
      {
        phase: "Stage 04",
        title: "Residency, banking & tax readiness",
        detail:
          "Put a clear post-setup path in place for UAE residency, corporate banking onboarding, and ongoing FTA compliance.",
      },
    ],
    quote:
      "Walking out with my official UAE trade license in hand felt effortless. Midhun, Rogin, and the RichMan Associate team handled every authority approval with complete transparency.",
    clientAttribution: "Mr. Spay · YouTuber & Digital Content Creator",
    servicesDelivered: [
      "UAE Creator & Media Trade License",
      "100% Foreign Ownership Structuring",
      "Authority Coordination & Handover",
      "Banking & Residency Advisory",
    ],
    deliverableDetails: [
      {
        title: "UAE Creator & Media Trade License",
        detail:
          "Aligned activity permissions covering YouTube content production, sponsorships, and digital media operations.",
      },
      {
        title: "100% Foreign Ownership Structuring",
        detail:
          "Full creator equity control with transparent, itemized government and authority fees.",
      },
      {
        title: "Authority Coordination & Handover",
        detail:
          "End-to-end submission, approval tracking, and official in-person license presentation.",
      },
      {
        title: "Banking & Residency Advisory",
        detail:
          "Creator-ready compliance roadmap for UAE corporate banking, residency visa, and FTA filings.",
      },
    ],
    founderTakeaways: [
      {
        title: "Match license activities to creator revenue streams",
        detail:
          "Combining content production, digital marketing, and media permissions keeps AdSense and brand deals compliant.",
      },
      {
        title: "Build for international brand invoicing",
        detail:
          "A properly structured UAE corporate entity streamlines contracts with global agencies and sponsors.",
      },
      {
        title: "Work with one end-to-end Dubai desk",
        detail:
          "Having incorporation, banking preparation, visas, and tax compliance coordinated together saves weeks of back-and-forth.",
      },
    ],
    keyMetrics: [
      { value: "100%", label: "Creator Ownership" },
      { value: "Official", label: "License Handover" },
      { value: "Dubai HQ", label: "End-to-End Advisory" },
    ],
    relatedHref: "/company-formation/freezone",
    relatedLabel: "Explore Freezone Setup",
  },
  {
    id: "eu-saas-freezone",
    slug: "european-saas-dubai-freezone-launch",
    category: "company-formation",
    categoryLabel: "Company Formation",
    eyebrow: "AI & SaaS · Free Zone",
    shortHeadline: "Licensed in Dubai in four working days.",
    fullTitle:
      "From London SaaS Concept to Licensed Dubai Tech Entity in 4 Working Days",
    originRoute: "London → Dubai",
    jurisdiction: "RAK Innovation City & Dubai Desk",
    metricValue: "4 Days",
    metricLabel: "License Issued",
    image: "/images/heroes/hero-museum-future.jpg",
    imageAlt:
      "Museum of the Future in Dubai representing technology and AI startup setup",
    summary:
      "A UK-founded B2B AI platform needed a zero-friction UAE holding and operating license with 100% ownership, remote onboarding, and clean Qualifying Free Zone tax positioning.",
    clientSnapshot: {
      sector: "B2B AI & Enterprise SaaS",
      structure: "100% Foreign-Owned Free Zone LLC",
      teamScope: "2 Founding Shareholders · 2 UAE Visas",
      turnaround: "4 Working Days to License",
    },
    challenge:
      "The founders were comparing six different UAE free zones with conflicting fee quotes and unclear rules around software activity codes, corporate bank eligibility, and 0% Corporate Tax treatment.",
    challengeMore:
      "With enterprise client contracts waiting to be signed in the Middle East and Europe, they could not afford a broker-led setup that left them stranded during bank compliance review or forced an expensive license amendment six months later.",
    solution:
      "RichMan Associate mapped exact software and AI activity codes, structured the entity under an innovation-focused UAE Free Zone with 100% foreign shareholding, and prepared the EmaraTax and bank KYC dossier simultaneously.",
    solutionMore:
      "Instead of treating incorporation, visas, banking, and accounting as separate handoffs, one dedicated Dubai advisor coordinated trade name reservation, constitutional documents, source-of-funds narratives, and Zoho Books IFRS templates in a single parallel workstream.",
    outcome:
      "Trade license issued in 4 working days without requiring an initial flight, followed by 2 founder residence visas, Zoho Books IFRS setup, and multi-currency UAE corporate banking.",
    outcomeMore:
      "The founders closed their first GCC enterprise retainer within three weeks of engagement, operating on a fully itemized annual budget with zero surprise add-ons and proactive Corporate Tax compliance built in from day one.",
    milestones: [
      {
        phase: "Day 01",
        title: "Jurisdiction & activity alignment",
        detail:
          "Compared three shortlisted UAE zones side by side, locked in software and AI licensing codes, and issued a fixed itemized government fee schedule.",
      },
      {
        phase: "Day 02–03",
        title: "Remote KYC & constitutional filing",
        detail:
          "Completed passport verification, UBO declarations, trade name reservation, and digital Memorandum of Association signing from London.",
      },
      {
        phase: "Day 04",
        title: "Trade license & establishment card",
        detail:
          "Official UAE trade license, certificate of incorporation, and share certificates handed over digitally and verified for immediate invoicing.",
      },
      {
        phase: "Week 02",
        title: "Visas, banking & EmaraTax onboarding",
        detail:
          "Completed Emirates ID biometrics during a single 3-day Dubai visit, submitted the pre-vetted bank pack, and initiated FTA Corporate Tax registration.",
      },
    ],
    quote:
      "RichMan Associate stripped away weeks of conflicting advice. Every government fee was itemized upfront, and our Dubai entity went live faster than we thought possible.",
    clientAttribution: "Co-Founder & CEO · B2B AI Platform (UK → UAE)",
    servicesDelivered: [
      "Free Zone Incorporation",
      "Founder Residence Visas",
      "Corporate Bank KYC Pack",
      "FTA Corporate Tax Registration",
    ],
    deliverableDetails: [
      {
        title: "Free Zone Incorporation",
        detail: "100% foreign-owned entity with exact AI & SaaS activity codes.",
      },
      {
        title: "Founder Residence Visas",
        detail: "Entry permits, VIP medicals, and Emirates IDs coordinated in one trip.",
      },
      {
        title: "Corporate Bank KYC Pack",
        detail: "Bank-ready business profile, UBO chart, and multi-currency onboarding.",
      },
      {
        title: "FTA Corporate Tax & IFRS Setup",
        detail: "EmaraTax registration paired with Zoho Books cloud accounting.",
      },
    ],
    founderTakeaways: [
      {
        title: "Lock activity codes before comparing prices",
        detail:
          "Bank compliance teams look closely at whether your invoice descriptions match your exact trade license wording.",
      },
      {
        title: "Structure Corporate Tax on day one",
        detail:
          "Qualifying Free Zone 0% Corporate Tax treatment depends on substance, revenue source, and clean IFRS books from the start.",
      },
      {
        title: "Run KYC preparation in parallel",
        detail:
          "Drafting your banking dossier while the license is processing cuts post-incorporation launch time in half.",
      },
    ],
    keyMetrics: [
      { value: "4 Days", label: "License Issuance" },
      { value: "100%", label: "Foreign Equity" },
      { value: "0%", label: "QFZP Tax Structured" },
    ],
    relatedHref: "/company-formation/freezone",
    relatedLabel: "Explore Freezone Setup",
  },
  {
    id: "gcc-ecommerce-mainland",
    slug: "gcc-ecommerce-dubai-mainland-expansion",
    category: "company-formation",
    categoryLabel: "Company Formation",
    eyebrow: "E-Commerce · Dubai Mainland",
    shortHeadline: "Unrestricted trade across all seven Emirates.",
    fullTitle:
      "Scaling a Multi-Brand D2C Retail Group onto Dubai DET Mainland",
    originRoute: "Riyadh & Mumbai → Dubai",
    jurisdiction: "Dubai Mainland (DET)",
    metricValue: "100%",
    metricLabel: "Onshore Ownership",
    image: "/images/heroes/hero-dubai-freezone.jpg",
    imageAlt: "Modern Dubai business campus at golden sunset",
    summary:
      "A high-growth consumer retail group wanted direct access to UAE marketplaces, local warehousing, payment gateways, and a 12-person regional team under full foreign ownership.",
    clientSnapshot: {
      sector: "Multi-Brand D2C & Retail",
      structure: "100% Foreign-Owned Dubai DET LLC",
      teamScope: "12 Staff & Management Visas",
      turnaround: "9 Working Days to Full Launch",
    },
    challenge:
      "Their previous broker suggested a free zone entity that restricted direct onshore fulfillment and retail contracts with local UAE shopping malls and distributors.",
    challengeMore:
      "They needed a single onshore commercial structure able to lease an Ejari warehouse in Dubai, onboard local payment processors without distributor intermediaries, and scale employee visa quotas rapidly ahead of peak Q4 demand.",
    solution:
      "We transitioned their launch plan to a 100% foreign-owned Dubai DET Mainland LLC with aligned commercial and e-commerce codes, Ejari warehouse registration, and MOHRE labor quota approvals.",
    solutionMore:
      "Our licensing desk bundled e-commerce portal and general retail trading permissions under one DET license, coordinated notarized MOA execution, and managed VAT registration alongside payment gateway compliance documentation.",
    outcome:
      "Full onshore commercial license issued cleanly, Stripe & local payment gateways approved on first review, and 12 residence visas processed smoothly through our VIP PRO desk.",
    outcomeMore:
      "With direct UAE domestic trading rights and local warehousing active, the group reduced last-mile delivery times across Dubai and Abu Dhabi while retaining 100% equity control.",
    milestones: [
      {
        phase: "Day 01–02",
        title: "DET initial approval & trade name",
        detail:
          "Verified 100% foreign-ownership eligibility across commercial and e-commerce activities and secured DET trade name reservation.",
      },
      {
        phase: "Day 03–05",
        title: "Ejari tenancy & MOA notarization",
        detail:
          "Aligned warehouse lease registration with visa quota requirements and completed electronic Dubai Courts MOA signing.",
      },
      {
        phase: "Day 06–09",
        title: "Mainland license & customs code",
        detail:
          "Issued Dubai DET commercial license, activated Dubai Customs importer code, and opened MOHRE establishment files.",
      },
      {
        phase: "Week 03",
        title: "12 visas, VAT & gateway go-live",
        detail:
          "Processed staff residence visas, completed FTA VAT registration, and cleared UAE payment processor onboarding.",
      },
    ],
    quote:
      "Switching to Dubai Mainland before signing our lease saved us months of restructuring. Their team handled DET, Ejari, visas, and banking under one roof.",
    clientAttribution: "Managing Director · Regional D2C Retail Group",
    servicesDelivered: [
      "Dubai Mainland LLC (DET)",
      "Commercial & E-Commerce Permit",
      "12 Staff Visas & MOHRE",
      "UAE VAT Registration",
    ],
    deliverableDetails: [
      {
        title: "Dubai Mainland LLC (DET)",
        detail: "100% foreign-owned onshore entity licensed to trade across all 7 Emirates.",
      },
      {
        title: "Commercial & E-Commerce Permit",
        detail: "Combined physical retail and digital storefront activity permissions.",
      },
      {
        title: "12 Staff Visas & MOHRE",
        detail: "Establishment card, labor quota approval, and end-to-end PRO visa processing.",
      },
      {
        title: "UAE VAT & Customs Activation",
        detail: "FTA VAT TRN issuance paired with Dubai Customs import clearance.",
      },
    ],
    founderTakeaways: [
      {
        title: "Match jurisdiction to customer geography",
        detail:
          "If you fulfill orders or sign retail contracts directly inside the UAE, Mainland avoids local distributor friction.",
      },
      {
        title: "Size Ejari space to your visa plan",
        detail:
          "Aligning office and warehouse square footage upfront ensures smooth MOHRE quota approvals as your team grows.",
      },
      {
        title: "Bundle VAT with commercial launch",
        detail:
          "Early VAT registration keeps marketplace payouts and import duty recoveries clean from the first shipment.",
      },
    ],
    keyMetrics: [
      { value: "100%", label: "Foreign Ownership" },
      { value: "12 Visas", label: "Team Onboarded" },
      { value: "7 Emirates", label: "Direct Market Access" },
    ],
    relatedHref: "/company-formation/mainland",
    relatedLabel: "Explore Mainland Setup",
  },
  {
    id: "golden-visa-global-founder",
    slug: "ten-year-golden-visa-and-holding-structure",
    category: "banking-residency",
    categoryLabel: "Banking & Residency",
    eyebrow: "Residency · Golden Visa",
    shortHeadline: "Ten-year UAE residency for the whole family.",
    fullTitle:
      "10-Year UAE Golden Visa & Cross-Border Asset Holding for a European Family Office",
    originRoute: "Zurich → Dubai",
    jurisdiction: "Dubai GDRFA & Holding Structure",
    metricValue: "10 Years",
    metricLabel: "UAE Golden Visa",
    image: "/images/heroes/hero-dubai-terrace-consultation.jpg",
    imageAlt:
      "Executives on a Dubai penthouse terrace overlooking Burj Khalifa at sunset",
    summary:
      "An international entrepreneur and real estate investor sought long-term UAE residency without a 6-month stay restriction, paired with a discreet regional asset-holding vehicle.",
    clientSnapshot: {
      sector: "Private Family Office & Real Estate",
      structure: "10-Year Investor Golden Visa + Holding Vehicle",
      teamScope: "Principal Investor + 3 Family Dependents",
      turnaround: "Single 10-Day Dubai Visit",
    },
    challenge:
      "Coordinating property valuation certificates, attested family documents across two European jurisdictions, and executive residency nominations within a tight 10-day Dubai visit.",
    challengeMore:
      "Because the family travels frequently between Switzerland, London, and Singapore, standard 2-year visas with strict 180-day entry rules were impractical and created unnecessary renewal overhead.",
    solution:
      "Our concierge desk pre-verified every attestation prior to arrival, fast-tracked DLD and GDRFA Golden Visa nominations, and synchronized VIP medical and Emirates ID biometrics.",
    solutionMore:
      "In parallel, we advised on a clean UAE holding structure for regional equity and Dubai real estate assets, maintaining full confidentiality and clear succession governance.",
    outcome:
      "10-year UAE Golden Visa approved for the principal founder and 3 family dependents in a single trip, alongside a compliant holding company for regional equity investments.",
    outcomeMore:
      "The family now enjoys unrestricted multi-entry UAE residency with zero 6-month absence restrictions, local personal banking access, and a single advisory partner for annual compliance.",
    milestones: [
      {
        phase: "Pre-Arrival",
        title: "Attestation & DLD valuation audit",
        detail:
          "Reviewed title deeds, legalized marriage and birth certificates, and pre-cleared Golden Visa eligibility criteria remotely.",
      },
      {
        phase: "Day 01–02",
        title: "GDRFA nomination & VIP medical",
        detail:
          "Submitted investor Golden Visa nomination and escorted the family through same-day VIP medical fitness and biometric appointments.",
      },
      {
        phase: "Day 04–06",
        title: "10-year Golden Visa issuance",
        detail:
          "Issued digital 10-year Golden Residence permits for the principal investor and initiated linked family sponsorships.",
      },
      {
        phase: "Day 07–10",
        title: "Emirates IDs & holding review",
        detail:
          "Delivered printed Emirates IDs and finalized corporate structuring terms for the family's Dubai investment holding vehicle.",
      },
    ],
    quote:
      "Everything was orchestrated down to the hour. We landed in Dubai, completed biometrics in one morning, and held our Golden Visas before flying back.",
    clientAttribution: "Principal Investor · Private Family Office (Switzerland)",
    servicesDelivered: [
      "10-Year UAE Golden Visa",
      "Family Residency Sponsorship",
      "VIP Medical & Emirates ID",
      "Holding Structure Advisory",
    ],
    deliverableDetails: [
      {
        title: "10-Year UAE Golden Visa",
        detail: "Renewable long-term residency free from 6-month continuous stay limits.",
      },
      {
        title: "Family Residency Sponsorship",
        detail: "Coordinated spouse and dependent visas under the primary Golden Visa.",
      },
      {
        title: "VIP Medical & Emirates ID",
        detail: "Concierge-scheduled fast-track health screening and biometric capture.",
      },
      {
        title: "Holding Structure Advisory",
        detail: "Confidential UAE asset and regional equity holding governance.",
      },
    ],
    founderTakeaways: [
      {
        title: "Pre-verify attestations before flying",
        detail:
          "MOFAIC and embassy legalizations are the #1 cause of residency delays when left until arrival.",
      },
      {
        title: "Golden Visa removes the 180-day clock",
        detail:
          "Ideal for internationally mobile founders who split time across Europe, Asia, and the UAE.",
      },
      {
        title: "Coordinate personal residency with asset holding",
        detail:
          "Aligning residency status with your property and equity structure simplifies both banking and tax residency proof.",
      },
    ],
    keyMetrics: [
      { value: "10 Years", label: "Renewable Residency" },
      { value: "4 Visas", label: "Founder & Family" },
      { value: "Zero", label: "6-Month Stay Rule" },
    ],
    relatedHref: "/business-solutions/golden-visa",
    relatedLabel: "Explore Golden Visa",
  },
  {
    id: "uk-consultancy-corporate-tax",
    slug: "ifrs-accounting-and-uae-corporate-tax-compliance",
    category: "tax-accounting",
    categoryLabel: "Tax & Accounting",
    eyebrow: "Corporate Tax · IFRS",
    shortHeadline: "Audit-ready books. Zero FTA penalties.",
    fullTitle:
      "End-to-End IFRS Bookkeeping, VAT & UAE Corporate Tax Structuring for an Advisory Firm",
    originRoute: "Manchester → Dubai",
    jurisdiction: "UAE Federal Tax Authority (FTA)",
    metricValue: "Zero",
    metricLabel: "FTA Penalties",
    image: "/images/heroes/hero-tax-analytics.jpg",
    imageAlt:
      "Senior tax advisor presenting UAE corporate tax analytics in a plum boardroom",
    summary:
      "A fast-growing management consultancy operating across the UAE and UK needed backlog cleanup, monthly IFRS reporting, and timely EmaraTax Corporate Tax registration.",
    clientSnapshot: {
      sector: "Cross-Border Management Consultancy",
      structure: "Dubai Operating Entity · Multi-Currency",
      teamScope: "18 Months Backlog + Ongoing Monthly Close",
      turnaround: "21 Days to Audit-Ready Books",
    },
    challenge:
      "Eighteen months of uncategorized multi-currency invoices, approaching Corporate Tax registration deadlines, and uncertainty over Small Business Relief eligibility.",
    challengeMore:
      "Late Corporate Tax registration carries an automatic AED 10,000 FTA administrative penalty, and the partners needed clean IFRS management accounts before onboarding institutional enterprise clients.",
    solution:
      "Our accounting specialists migrated historical ledgers into Zoho Books, reconciled multi-currency AED/GBP accounts to full IFRS standards, and completed FTA Corporate Tax and VAT filings ahead of deadline.",
    solutionMore:
      "We established a repeatable monthly close checklist, documented Small Business Relief eligibility, and trained the firm's operations manager on compliant UAE tax invoicing.",
    outcome:
      "100% penalty-free FTA compliance, real-time monthly management dashboards for leadership, and predictable fixed-fee accounting that scales with headcount.",
    outcomeMore:
      "The partners now review clean monthly P&L, cash-flow, and VAT positions on the 5th of every month with complete confidence ahead of annual statutory filings.",
    milestones: [
      {
        phase: "Week 01",
        title: "EmaraTax audit & CT registration",
        detail:
          "Completed urgent FTA Corporate Tax registration ahead of the statutory window and verified historical VAT filings.",
      },
      {
        phase: "Week 02",
        title: "18-month ledger reconstruction",
        detail:
          "Imported multi-currency bank statements into Zoho Books, reconciled client retainers, and classified expenses under IFRS.",
      },
      {
        phase: "Week 03",
        title: "IFRS reporting & relief assessment",
        detail:
          "Delivered full financial statements, confirmed Small Business Relief treatment, and locked in quarterly VAT workflows.",
      },
      {
        phase: "Ongoing",
        title: "Fixed-fee monthly close",
        detail:
          "Dedicated Dubai accountant manages monthly reconciliations, management packs, and FTA filing calendars.",
      },
    ],
    quote:
      "Having our business setup, VAT, Corporate Tax, and monthly IFRS accounts handled by one senior Dubai team eliminated all compliance anxiety.",
    clientAttribution: "Managing Partner · International Management Consultancy",
    servicesDelivered: [
      "Backlog IFRS Cleanup",
      "Zoho Books Automation",
      "FTA Corporate Tax Filing",
      "Quarterly VAT Returns",
    ],
    deliverableDetails: [
      {
        title: "Backlog IFRS Cleanup",
        detail: "Full reconstruction of 18 months of AED and GBP transactions.",
      },
      {
        title: "Zoho Books Automation",
        detail: "FTA-compliant invoicing, bank feeds, and live executive dashboards.",
      },
      {
        title: "FTA Corporate Tax Filing",
        detail: "Timely EmaraTax registration and Small Business Relief computation.",
      },
      {
        title: "Quarterly VAT Returns",
        detail: "Reconciled input/output schedules filed ahead of every deadline.",
      },
    ],
    founderTakeaways: [
      {
        title: "Never miss the Corporate Tax registration window",
        detail:
          "Every UAE licensed entity must register on EmaraTax — even if taxable profit falls in the 0% band.",
      },
      {
        title: "Clean monthly books cost less than annual rescues",
        detail:
          "Structured cloud bookkeeping eliminates year-end audit scrambles and supports bank credit lines.",
      },
      {
        title: "Separate UAE and overseas intercompany flows",
        detail:
          "Clear invoicing and transfer pricing documentation protect cross-border advisory groups.",
      },
    ],
    keyMetrics: [
      { value: "0 AED", label: "Late Filing Penalties" },
      { value: "Full IFRS", label: "Monthly Reporting" },
      { value: "100%", label: "EmaraTax Compliant" },
    ],
    relatedHref: "/corporate-services/corporate-tax",
    relatedLabel: "Explore Corporate Tax",
  },
  {
    id: "global-trading-banking",
    slug: "general-trading-multi-currency-corporate-banking",
    category: "banking-residency",
    categoryLabel: "Banking & Residency",
    eyebrow: "Corporate Banking · Trade",
    shortHeadline: "Multi-currency UAE banking approved smoothly.",
    fullTitle:
      "General Trading License & Tier-1 Multi-Currency Corporate Bank Onboarding in Dubai",
    originRoute: "Singapore → Dubai",
    jurisdiction: "Dubai General Trading & Tier-1 Banks",
    metricValue: "14 Days",
    metricLabel: "Bank Onboarding",
    image: "/images/heroes/hero-advisory-financial.jpg",
    imageAlt: "Executive corporate banking advisory meeting in Dubai",
    summary:
      "An Asian commodities and electronics trading group needed a Dubai re-export hub with active USD, EUR, and AED corporate bank accounts ready for supplier letters of credit.",
    clientSnapshot: {
      sector: "International Commodities & Electronics Trade",
      structure: "Dubai General Trading Entity",
      teamScope: "Multi-Currency AED · USD · EUR Banking",
      turnaround: "14 Business Days to Live Account",
    },
    challenge:
      "Cross-border trading entities frequently face extended KYC bank rejections when source-of-funds narratives, supplier profiles, and activity codes are poorly aligned.",
    challengeMore:
      "The group needed an established UAE Tier-1 relationship capable of clearing high-value USD supplier remittances and trade finance instruments without months of compliance back-and-forth.",
    solution:
      "RichMan Associate structured a compliant General Trading license, assembled a bank-grade UBO and commercial profile pack, and coordinated direct introductions with two Tier-1 UAE banks.",
    solutionMore:
      "Before a single bank application was lodged, our banking desk audited counterparty geographies, compiled signed supplier letters of intent, and prepared an executive KYC memorandum answering compliance queries upfront.",
    outcome:
      "Multi-currency AED, USD, and EUR corporate accounts opened within 14 business days of license issuance, enabling immediate international invoicing and trade finance.",
    outcomeMore:
      "Both accounts cleared Central Bank compliance checks on first submission, giving the trading desk immediate liquidity across GCC, Asian, and European corridors.",
    milestones: [
      {
        phase: "Week 01",
        title: "General Trading license & customs",
        detail:
          "Secured multi-category General Trading permit and registered the entity for UAE import/export customs operations.",
      },
      {
        phase: "Week 01–02",
        title: "Bank-grade KYC & UBO dossier",
        detail:
          "Prepared comprehensive source-of-wealth, counterparty flow charts, and projected cash-flow schedules.",
      },
      {
        phase: "Day 10",
        title: "Direct banker verification meeting",
        detail:
          "Facilitated in-person Dubai verification with relationship managers at two Tier-1 UAE corporate banks.",
      },
      {
        phase: "Day 14",
        title: "Multi-currency IBANs activated",
        detail:
          "AED, USD, and EUR accounts went live with online corporate banking tokens and SWIFT settlement ready.",
      },
    ],
    quote:
      "Banking is where most Dubai setups stall. Their KYC preparation was thorough enough that compliance cleared our multi-currency account on the first review.",
    clientAttribution: "Director of Operations · Asia-GCC Trading Group",
    servicesDelivered: [
      "General Trading License",
      "Bank-Grade KYC & UBO Pack",
      "Tier-1 Bank Introductions",
      "Customs Importer Code",
    ],
    deliverableDetails: [
      {
        title: "General Trading License",
        detail: "Flexible multi-line trading permit covering regional re-exports.",
      },
      {
        title: "Bank-Grade KYC & UBO Pack",
        detail: "Pre-vetted compliance narrative eliminating bank clarification delays.",
      },
      {
        title: "Tier-1 Bank Introductions",
        detail: "Direct relationship-manager meetings matched to trading turnover.",
      },
      {
        title: "Customs Importer Code",
        detail: "Active UAE port and freight clearance registration.",
      },
    ],
    founderTakeaways: [
      {
        title: "Banks approve clarity, not volume",
        detail:
          "A concise, well-evidenced counterparty and source-of-funds pack dramatically accelerates UAE KYC clearance.",
      },
      {
        title: "Choose the right bank tier for trade flows",
        detail:
          "Matching your expected currencies and jurisdictions to the bank's appetite prevents silent rejections.",
      },
      {
        title: "Align physical presence with turnover",
        detail:
          "High-volume trading desks benefit from pairing a dedicated workspace with their General Trading permit.",
      },
    ],
    keyMetrics: [
      { value: "14 Days", label: "Account Activated" },
      { value: "3 Currencies", label: "AED · USD · EUR" },
      { value: "1st Review", label: "KYC Cleared" },
    ],
    relatedHref: "/business-solutions/bank-account-opening",
    relatedLabel: "Explore Corporate Banking",
  },
  {
    id: "brand-ip-trademark-protection",
    slug: "uae-brand-trademark-and-franchise-readiness",
    category: "banking-residency",
    categoryLabel: "Banking & Residency",
    eyebrow: "Brand IP · Trademark",
    shortHeadline: "Brand identity protected across the Emirates.",
    fullTitle:
      "Multi-Class UAE Trademark Registration & Franchise Readiness for a Luxury Hospitality Brand",
    originRoute: "Milan → Dubai",
    jurisdiction: "UAE Ministry of Economy",
    metricValue: "3 Classes",
    metricLabel: "IP Protected",
    image: "/images/heroes/hero-brand-trademark.jpg",
    imageAlt: "Brand identity and trademark advisory consultation in Dubai",
    summary:
      "An international hospitality and lifestyle brand launching its flagship Dubai venue needed airtight trademark protection across three commercial classes before public rollout.",
    clientSnapshot: {
      sector: "Luxury Hospitality & Lifestyle",
      structure: "3-Class UAE Ministry of Economy Trademark",
      teamScope: "Brand IP + Flagship Commercial Licensing",
      turnaround: "Cleared Without Opposition",
    },
    challenge:
      "Prior-art conflicts in GCC trademark registries and strict Arabic-English brand specification rules threatened their launch date and regional franchise negotiations.",
    challengeMore:
      "Launching a consumer flagship in Dubai without registered marks exposes brands to copycat filings and stalls institutional mall leases and regional franchise term sheets.",
    solution:
      "We conducted comprehensive Ministry of Economy clearance searches, structured multi-class brand filings, and aligned their corporate licensing entity with the IP owner.",
    solutionMore:
      "Our IP advisors refined Nice Classification specifications across hospitality, retail merchandise, and brand licensing, managing every Ministry notice and gazette publication milestone.",
    outcome:
      "All three trademark classes cleared publication without opposition, unlocking investor confidence and regional GCC franchise agreements.",
    outcomeMore:
      "The brand now holds 10-year renewable exclusive rights across all seven Emirates, backed by synchronized commercial licensing and renewal calendar monitoring.",
    milestones: [
      {
        phase: "Stage 01",
        title: "Comprehensive registry clearance",
        detail:
          "Executed phonetic and visual conflict checks across Nice classes with the UAE Ministry of Economy.",
      },
      {
        phase: "Stage 02",
        title: "3-class trademark filing",
        detail:
          "Prepared bilingual brand descriptions, Power of Attorney legalizations, and official Ministry submissions.",
      },
      {
        phase: "Stage 03",
        title: "Examination & gazette publication",
        detail:
          "Tracked Ministry examination approval and managed the 30-day official trademark bulletin publication window.",
      },
      {
        phase: "Stage 04",
        title: "10-year certificates issued",
        detail:
          "Delivered official UAE Trademark Registration Certificates enabling regional GCC franchise agreements.",
      },
    ],
    quote:
      "RichMan Associate protected our brand identity in the UAE with the same precision they brought to our commercial license.",
    clientAttribution: "Brand Founder · Luxury Hospitality Venture (Italy → UAE)",
    servicesDelivered: [
      "Trademark Clearance Search",
      "3-Class Ministry Filing",
      "Commercial License Alignment",
      "IP Renewal Monitoring",
    ],
    deliverableDetails: [
      {
        title: "Trademark Clearance Search",
        detail: "Pre-filing conflict analysis across English and Arabic registries.",
      },
      {
        title: "3-Class Ministry Filing",
        detail: "Protection spanning hospitality venues, retail goods, and franchising.",
      },
      {
        title: "Commercial License Alignment",
        detail: "Synchronized brand ownership with the UAE operating company.",
      },
      {
        title: "IP Renewal Monitoring",
        detail: "10-year certificate stewardship and deadline tracking.",
      },
    ],
    founderTakeaways: [
      {
        title: "File trademarks before announcing your launch",
        detail:
          "The UAE follows a first-to-file trademark principle — early registration protects brand equity.",
      },
      {
        title: "Register across every revenue class",
        detail:
          "Hospitality and D2C brands should cover both core service classes and future merchandising or franchising.",
      },
      {
        title: "Align trade name with registered IP",
        detail:
          "Coordinating DET trade name rules with Ministry of Economy filings avoids costly rebranding.",
      },
    ],
    keyMetrics: [
      { value: "3 Classes", label: "Registered Marks" },
      { value: "10 Years", label: "UAE IP Protection" },
      { value: "0", label: "Oppositions Raised" },
    ],
    relatedHref: "/business-solutions/trademark-registration",
    relatedLabel: "Explore Trademark Filing",
  },
];
