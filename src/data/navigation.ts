export interface NavSubLinkItem {
  title: string;
  href: string;
  sublabel?: string;
}

export interface NavLinkItem {
  title: string;
  href: string;
  description?: string;
  badge?: string;
  childrenLabel?: string;
  children?: NavSubLinkItem[];
}

export interface MegaMenuGroup {
  groupTitle: string;
  items: NavLinkItem[];
}

export interface NavItem {
  label: string;
  href: string;
  megaMenu?: {
    featured: {
      eyebrow: string;
      title: string;
      description: string;
      ctaLabel: string;
      ctaHref: string;
    };
    groups: MegaMenuGroup[];
  };
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Company Formation",
    href: "/company-formation",
    megaMenu: {
      featured: {
        eyebrow: "UAE Jurisdictions",
        title: "Choose the Right Corporate Structure",
        description:
          "Compare Mainland, Free Zone, and Offshore jurisdictions across 65+ UAE licensing authorities with transparent fees and 100% ownership guidance.",
        ctaLabel: "Explore Company Formation",
        ctaHref: "/company-formation",
      },
      groups: [
        {
          groupTitle: "Formation Jurisdictions",
          items: [
            {
              title: "Mainland Company Formation",
              href: "/company-formation/mainland",
              description: "Operate directly across the UAE local market & government contracts.",
            },
            {
              title: "Freezone Company Formation",
              href: "/company-formation/freezone",
              description: "100% foreign ownership, streamlined setup across 65+ UAE Free Zones.",
              childrenLabel: "UAE Free Zones",
              children: [
                {
                  title: "ADGM",
                  href: "/company-formation/freezone/adgm",
                  sublabel: "Abu Dhabi",
                },
                {
                  title: "Ajman NuVentures (ANCFZ)",
                  href: "/company-formation/freezone/ancfz",
                  sublabel: "Ajman",
                },
                {
                  title: "DIFC",
                  href: "/company-formation/freezone/difc",
                  sublabel: "Dubai",
                },
                {
                  title: "DMCC Free Zone",
                  href: "/company-formation/freezone/dmcc",
                  sublabel: "Dubai",
                },
                {
                  title: "Dubai Internet City (DIC)",
                  href: "/company-formation/freezone/dubai-internet-city",
                  sublabel: "Dubai",
                },
                {
                  title: "Dubai Media City (DMC)",
                  href: "/company-formation/freezone/dubai-media-city",
                  sublabel: "Dubai",
                },
                {
                  title: "IFZA Free Zone Dubai",
                  href: "/company-formation/freezone/ifza",
                  sublabel: "Dubai",
                },
                {
                  title: "Jebel Ali Free Zone (JAFZA)",
                  href: "/company-formation/freezone/jafza",
                  sublabel: "Dubai",
                },
                {
                  title: "Meydan Free Zone",
                  href: "/company-formation/freezone/meydan",
                  sublabel: "Dubai",
                },
                {
                  title: "RAK Innovation City",
                  href: "/company-formation/freezone/rak-innovation-city",
                  sublabel: "Ras Al Khaimah",
                },
                {
                  title: "RAKEZ",
                  href: "/company-formation/freezone/rakez",
                  sublabel: "Ras Al Khaimah",
                },
                {
                  title: "Sharjah Media City (SHAMS)",
                  href: "/company-formation/freezone/shams",
                  sublabel: "Sharjah",
                },
              ],
            },
            {
              title: "Offshore Company Formation",
              href: "/company-formation/offshore",
              description: "Asset protection & international holding via JAFZA or RAK ICC.",
            },
          ],
        },
        {
          groupTitle: "Business Licenses",
          items: [
            {
              title: "Professional License",
              href: "/business-licenses/professional",
              description: "For specialists, consultants, and service-led practices.",
            },
            {
              title: "Commercial License",
              href: "/business-licenses/commercial",
              description: "For trading, import/export, and retail operations.",
            },
            {
              title: "Industrial License",
              href: "/business-licenses/industrial",
              description: "For manufacturing, processing, packaging, and warehousing.",
            },
            {
              title: "E-Commerce License",
              href: "/business-licenses/ecommerce",
              description: "For online retail, digital marketplaces, and web portals.",
            },
            {
              title: "General Trading License",
              href: "/business-licenses/general-trading",
              description: "Trade across multiple product categories under one license.",
            },
            {
              title: "Consultancy License",
              href: "/business-licenses/consultancy",
              description: "For management, IT, HR, financial, and advisory firms.",
            },
          ],
        },
        {
          groupTitle: "Specialized Activities",
          items: [
            {
              title: "Crypto Trading License",
              href: "/business-licenses/crypto-trading",
              description: "Proprietary digital asset trading via RAK Innovation City or VARA NOC.",
              badge: "2 Routes",
            },
            {
              title: "RAK Innovation City Partner",
              href: "/partners/rak-innovation-city",
              description: "Authorized partner for AI, Web3, gaming & digital ventures.",
              badge: "Authorized",
            },
          ],
        },
      ],
    },
  },
  {
    label: "Corporate Services",
    href: "/corporate-services",
    megaMenu: {
      featured: {
        eyebrow: "Financial & Regulatory Compliance",
        title: "Accounting, Tax & Audit Under One Roof",
        description:
          "Stay aligned with IFRS standards and UAE Federal Tax Authority (FTA) deadlines with dedicated accountants and structured monthly packages starting at AED 500/mo.",
        ctaLabel: "View Accounting Packages",
        ctaHref: "/corporate-services/accounting",
      },
      groups: [
        {
          groupTitle: "Accounting & Assurance",
          items: [
            {
              title: "Accounting Services",
              href: "/corporate-services/accounting",
              description: "Monthly IFRS reporting, Zoho Books, and fixed-fee tax packages.",
            },
            {
              title: "Bookkeeping Services",
              href: "/corporate-services/bookkeeping",
              description: "Daily ledger recording, bank reconciliations, and payroll tracking.",
            },
            {
              title: "Auditing Services",
              href: "/corporate-services/auditing",
              description: "Statutory financial audits and internal compliance assurance.",
            },
          ],
        },
        {
          groupTitle: "Tax & Compliance",
          items: [
            {
              title: "Corporate Tax Services",
              href: "/corporate-services/corporate-tax",
              description: "FTA registration, computation, Small Business Relief & return filing.",
            },
            {
              title: "VAT Registration & Filing",
              href: "/corporate-services/vat-registration",
              description: "Mandatory & voluntary VAT registration, reconciliation, and returns.",
            },
            {
              title: "AML Compliance",
              href: "/corporate-services/aml-compliance",
              description: "Anti-Money Laundering frameworks, goAML, and DNFBP compliance.",
            },
          ],
        },
      ],
    },
  },
  {
    label: "Business Solutions",
    href: "/business-solutions",
    megaMenu: {
      featured: {
        eyebrow: "Advisory & Executive Support",
        title: "Banking, Residency & IP Protection",
        description:
          "From UAE corporate bank account onboarding and 10-year Golden Visas to trademark protection and cross-border tax savings analysis.",
        ctaLabel: "Launch Tax Savings Calculator",
        ctaHref: "/tax-calculator",
      },
      groups: [
        {
          groupTitle: "Corporate Solutions",
          items: [
            {
              title: "Bank Account Opening",
              href: "/business-solutions/bank-account-opening",
              description: "Corporate banking documentation, KYC prep & bank introductions.",
            },
            {
              title: "Trademark Registration",
              href: "/business-solutions/trademark-registration",
              description: "UAE brand, logo, and intellectual property class protection.",
            },
            {
              title: "Golden Visa Services",
              href: "/business-solutions/golden-visa",
              description: "5- and 10-year UAE residency for investors, founders & specialists.",
            },
          ],
        },
        {
          groupTitle: "Advisory Tools",
          items: [
            {
              title: "Setup Cost Calculator",
              href: "/cost-calculator",
              description: "Estimate Mainland, Free Zone, or Offshore setup fees in 30 seconds.",
              badge: "Interactive",
            },
            {
              title: "UAE Tax Savings Calculator",
              href: "/tax-calculator",
              description: "Compare home-country tax vs UAE residency & check residency rules.",
              badge: "Interactive",
            },
            {
              title: "Business Advisory Consultation",
              href: "/contact",
              description: "Speak 1-on-1 with our Dubai corporate & tax specialists.",
            },
          ],
        },
      ],
    },
  },
  {
    label: "Insights",
    href: "/insights",
    megaMenu: {
      featured: {
        eyebrow: "UAE Regulatory Intelligence",
        title: "Guides for Founders & Finance Leaders",
        description:
          "Practical briefings on UAE Corporate Tax deadlines, e-invoicing mandates, Free Zone licensing rules, and Dubai company formation.",
        ctaLabel: "Browse All Insights",
        ctaHref: "/insights",
      },
      groups: [
        {
          groupTitle: "Editorial Categories",
          items: [
            {
              title: "Client Success Stories",
              href: "/insights/client-success-stories",
              description: "Verified UAE setup, banking, tax & Golden Visa case studies.",
              badge: "Stories",
            },
            {
              title: "All Insights & Blog",
              href: "/insights",
              description: "50+ articles covering UAE law, tax, licensing, and strategy.",
            },
            {
              title: "Business Setup Guides",
              href: "/insights/category/business-setup",
              description: "Step-by-step formation insights for Mainland & Free Zones.",
            },
            {
              title: "Business Licensing Guides",
              href: "/insights/category/business-licensing-guides",
              description: "Commercial, SaaS, Crypto, E-commerce, and media permits.",
            },
          ],
        },
        {
          groupTitle: "Tax & Regulatory Updates",
          items: [
            {
              title: "Corporate Tax & VAT",
              href: "/insights/category/corporate-tax-vat",
              description: "FTA filing deadlines, QFZP rules, and Small Business Relief.",
            },
            {
              title: "Accounting & E-Invoicing",
              href: "/insights/category/accounting",
              description: "UAE e-invoicing readiness, IFRS bookkeeping & cost guides.",
            },
            {
              title: "UAE Government Updates",
              href: "/insights/category/news-government-updates",
              description: "Latest policy announcements affecting UAE businesses.",
            },
          ],
        },
      ],
    },
  },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "RAK Innovation City Partner", href: "/partners/rak-innovation-city" },
      { label: "Client Success Stories", href: "/insights/client-success-stories" },
      { label: "Insights & Blog", href: "/insights" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Company Formation",
    links: [
      { label: "Mainland Formation", href: "/company-formation/mainland" },
      { label: "Freezone Formation", href: "/company-formation/freezone" },
      { label: "Offshore Formation", href: "/company-formation/offshore" },
      { label: "Business Licenses", href: "/business-licenses" },
      { label: "Crypto Trading License", href: "/business-licenses/crypto-trading" },
    ],
  },
  {
    title: "Corporate Services",
    links: [
      { label: "Accounting Services", href: "/corporate-services/accounting" },
      { label: "Bookkeeping Services", href: "/corporate-services/bookkeeping" },
      { label: "Auditing Services", href: "/corporate-services/auditing" },
      { label: "Corporate Tax UAE", href: "/corporate-services/corporate-tax" },
      { label: "VAT Registration", href: "/corporate-services/vat-registration" },
      { label: "AML Compliance", href: "/corporate-services/aml-compliance" },
    ],
  },
  {
    title: "Business Solutions",
    links: [
      { label: "Bank Account Opening", href: "/business-solutions/bank-account-opening" },
      { label: "Trademark Registration", href: "/business-solutions/trademark-registration" },
      { label: "Golden Visa UAE", href: "/business-solutions/golden-visa" },
      { label: "Setup Cost Calculator", href: "/cost-calculator" },
      { label: "UAE Tax Calculator", href: "/tax-calculator" },
    ],
  },
] as const;
