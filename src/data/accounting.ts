export interface AccountingPackage {
  id: "starter" | "essential" | "scale";
  name: string;
  popular?: boolean;
  monthlyPriceAed: number;
  annualPriceAed: number;
  whoIsThisFor: string;
  monthlyTransactions: string;
  summary: string;
}

export interface PackageFeatureRow {
  category: string;
  feature: string;
  starter: boolean | string;
  essential: boolean | string;
  scale: boolean | string;
}

export const ACCOUNTING_PACKAGES: AccountingPackage[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyPriceAed: 500,
    annualPriceAed: 5500,
    whoIsThisFor: "New and low-activity businesses",
    monthlyTransactions: "Up to 50",
    summary:
      "Establish clean Zoho Books records, VAT filings, and monthly financial statements without hiring in-house staff.",
  },
  {
    id: "essential",
    name: "Essential",
    popular: true,
    monthlyPriceAed: 1000,
    annualPriceAed: 11000,
    whoIsThisFor: "Growing businesses",
    monthlyTransactions: "Up to 100",
    summary:
      "Full accounting, Corporate Tax computation & filing, audit-ready year-end files, and receivables/payables tracking.",
  },
  {
    id: "scale",
    name: "Scale",
    monthlyPriceAed: 1500,
    annualPriceAed: 16500,
    whoIsThisFor: "Higher-volume businesses",
    monthlyTransactions: "Up to 200",
    summary:
      "Built for active operations requiring higher transaction capacity and quarterly management reviews with your accountant.",
  },
];

export const ACCOUNTING_FEATURE_MATRIX: PackageFeatureRow[] = [
  {
    category: "Capacity",
    feature: "Monthly Transactions",
    starter: "Up to 50",
    essential: "Up to 100",
    scale: "Up to 200",
  },
  {
    category: "Accounting & Bookkeeping",
    feature: "Monthly Bookkeeping in Zoho Books",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Accounting & Bookkeeping",
    feature: "Chart of Accounts Setup",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Accounting & Bookkeeping",
    feature: "Sales, Purchase and Expense Posting",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Accounting & Bookkeeping",
    feature: "Bank and Corporate Credit Card Reconciliation",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Accounting & Bookkeeping",
    feature: "Month-end and Year-end Closing",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Accounting & Bookkeeping",
    feature: "Audit-ready Year-end File",
    starter: false,
    essential: true,
    scale: true,
  },
  {
    category: "Corporate Tax",
    feature: "Annual Corporate Tax Computation",
    starter: false,
    essential: true,
    scale: true,
  },
  {
    category: "Corporate Tax",
    feature: "Corporate Tax Return Preparation and Filing",
    starter: false,
    essential: true,
    scale: true,
  },
  {
    category: "Corporate Tax",
    feature: "Ongoing Corporate Tax Guidance",
    starter: false,
    essential: true,
    scale: true,
  },
  {
    category: "VAT Services",
    feature: "VAT Return Preparation and Filing",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "VAT Services",
    feature: "VAT Reconciliation Before Each Filing",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "VAT Services",
    feature: "Ongoing VAT Guidance",
    starter: false,
    essential: true,
    scale: true,
  },
  {
    category: "Monthly Reports",
    feature: "Profit & Loss and Balance Sheet",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Monthly Reports",
    feature: "Receivables and Payables Reports",
    starter: false,
    essential: true,
    scale: true,
  },
  {
    category: "Support",
    feature: "Dedicated Accountant",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Support",
    feature: "WhatsApp Group for Quick Queries",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Support",
    feature: "Email, Call and In-person Meetings",
    starter: true,
    essential: true,
    scale: true,
  },
  {
    category: "Support",
    feature: "Quarterly Management Review",
    starter: false,
    essential: false,
    scale: true,
  },
];

export const ONE_TIME_ACCOUNTING_SERVICES = [
  {
    service: "Backlog Accounting",
    fee: "Quoted on Volume",
    note: "Clear incomplete or delayed historical records into compliance.",
  },
  {
    service: "VAT Registration",
    fee: "AED 350",
    note: "Complete FTA EmaraTax VAT registration filing.",
  },
  {
    service: "Backdated VAT Returns",
    fee: "AED 500 per return",
    note: "Reconciliation and submission of overdue VAT return periods.",
  },
  {
    service: "Corporate Tax Return (Standalone)",
    fee: "AED 500",
    note: "Annual UAE Corporate Tax return computation and filing.",
  },
  {
    service: "Zoho Books Implementation",
    fee: "AED 1,500",
    note: "Chart of accounts, tax settings, and cloud workflow setup.",
  },
  {
    service: "Audit (Through Our Audit Division)",
    fee: "From AED 2,000",
    note: "Independent statutory financial statement audit.",
  },
] as const;

export const ACCOUNTING_PRICING_NOTE =
  "Pay yearly and get 1 month free. All prices are in AED and exclusive of 5% VAT. Over 200 transactions a month? We'll quote based on your monthly transaction volume.";
