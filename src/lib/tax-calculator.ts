export type PersonaId = "employee" | "freelancer" | "owner" | "investor";
export type PeriodType = "year" | "month";
export type UaeMode = "natural" | "company" | "qfzp" | "personal";
export type HomeStruct = "sole" | "company";

export interface CountrySpec {
  code: string;
  name: string;
  cur: string;
  inv: [number, number, number];
  pending?: boolean;
  us?: boolean;
  family?: boolean;
  custom?: boolean;
  notes: string[];
  ss?: (g: number, opts?: { self?: boolean }) => number;
  calc: (g: number, opts?: { statePct?: number; married?: boolean; kids?: number }) => number;
}

export const FX_TO_AED_DEFAULT: Record<string, number> = {
  AED: 1,
  USD: 3.6725,
  GBP: 4.9,
  EUR: 4.25,
  INR: 0.0418,
  CAD: 2.63,
  AUD: 2.4,
  CHF: 4.55,
  SEK: 0.38,
  NOK: 0.36,
  DKK: 0.57,
  ZAR: 0.2,
  SGD: 2.85,
  NZD: 2.18,
  PKR: 0.0131,
  RUB: 0.046,
  PHP: 0.063,
};

export const RATES_UPDATED = "October 2026";

const INF = Infinity;
function prog(x: number, br: [number, number][]): number {
  let tax = 0;
  let prev = 0;
  for (let i = 0; i < br.length; i++) {
    const cap = br[i][0];
    const r = br[i][1];
    if (x <= prev) break;
    tax += (Math.min(x, cap) - prev) * r;
    prev = cap;
  }
  return tax;
}

const US_BR: [number, number][] = [
  [12400, 0.1],
  [50400, 0.12],
  [105700, 0.22],
  [201775, 0.24],
  [256225, 0.32],
  [640600, 0.35],
  [INF, 0.37],
];
const US_STD = 16100;
const US_FEIE = 132900;
const US_HOUSING_BASE = 21264;
const US_HOUSING_MAXNET = 18606;
const US_WAGEBASE = 184500;

function usFederal(g: number): number {
  return prog(Math.max(0, g - US_STD), US_BR);
}

function usFederalAbroad(g: number, housing: number) {
  const feie = Math.min(g, US_FEIE);
  const hx = Math.min(
    Math.max(0, (housing || 0) - US_HOUSING_BASE),
    US_HOUSING_MAXNET,
    Math.max(0, g - feie)
  );
  const excl = feie + hx;
  const taxable = Math.max(0, g - excl - US_STD);
  if (taxable <= 0) return { tax: 0, excl, hx };
  return { tax: prog(taxable + excl, US_BR) - prog(excl, US_BR), excl, hx };
}

function seTax(n: number): number {
  const b = n * 0.9235;
  return 0.124 * Math.min(b, US_WAGEBASE) + 0.029 * b + 0.009 * Math.max(0, b - 200000);
}

function fica(g: number): number {
  return 0.062 * Math.min(g, US_WAGEBASE) + 0.0145 * g + 0.009 * Math.max(0, g - 200000);
}

function deEst(g: number): number {
  const x = Math.floor(Math.max(0, g - 1230 - 36));
  let est = 0;
  if (x <= 12348) est = 0;
  else if (x <= 17799) {
    const y = (x - 12348) / 10000;
    est = (914.51 * y + 1400) * y;
  } else if (x <= 69878) {
    const z = (x - 17799) / 10000;
    est = (173.1 * z + 2397) * z + 1034.87;
  } else if (x <= 277825) est = 0.42 * x - 11135.63;
  else est = 0.45 * x - 19470.38;
  est = Math.floor(est);
  return est + (est > 20350 ? Math.min(0.055 * est, 0.119 * (est - 20350)) : 0);
}

const PENDING_NOTE =
  "Rates for this country are indicative and still being reviewed — treat the result as a rough guide.";

export const COUNTRIES: Record<string, CountrySpec> = {
  in: {
    code: "in",
    name: "India",
    cur: "INR",
    inv: [30, 12.5, 30],
    notes: [
      "New tax regime FY 2026-27: slabs 0%–30%, ₹75,000 standard deduction, Section 87A rebate up to ₹12 lakh taxable income.",
      "Includes surcharge (10% / 15% / 25%) with marginal relief and 4% health & education cess.",
      "Indian citizens earning over ₹15 lakh from India can still be treated as Indian resident for that Indian income — see the Residency check.",
      "Indian-source dividends, interest, rent and property gains stay taxable in India after you move (treaty rates may reduce withholding).",
    ],
    calc: (g) => {
      const slabs: [number, number][] = [
        [400000, 0],
        [800000, 0.05],
        [1200000, 0.1],
        [1600000, 0.15],
        [2000000, 0.2],
        [2400000, 0.25],
        [INF, 0.3],
      ];
      const ti = Math.max(0, g - 75000);
      const base = (x: number) => {
        const t = prog(x, slabs);
        if (x <= 1200000) return 0;
        return Math.min(t, x - 1200000);
      };
      const tax = base(ti);
      const sur: [number, number][] = [
        [5000000, 0.1],
        [10000000, 0.15],
        [20000000, 0.25],
      ];
      let rate = 0;
      let T = 0;
      let prevRate = 0;
      for (let i = 0; i < sur.length; i++) {
        if (ti > sur[i][0]) {
          prevRate = rate;
          rate = sur[i][1];
          T = sur[i][0];
        }
      }
      let total = tax * (1 + rate);
      if (rate > 0) {
        const cap = base(T) * (1 + prevRate) + (ti - T);
        total = Math.min(total, cap);
      }
      return total * 1.04;
    },
  },
  pk: {
    code: "pk",
    name: "Pakistan",
    cur: "PKR",
    inv: [15, 15, 15],
    pending: true,
    notes: [
      "Salaried-individual slabs 0%–35% (first PKR 600,000 exempt) with a surcharge on very high incomes. Business income is taxed on different slabs, so treat self-employed results as rough.",
      PENDING_NOTE,
    ],
    calc: (g) => {
      const t = prog(g, [
        [600000, 0],
        [1200000, 0.05],
        [2200000, 0.15],
        [3200000, 0.25],
        [4100000, 0.3],
        [INF, 0.35],
      ]);
      return g > 10000000 ? t * 1.09 : t;
    },
  },
  uk: {
    code: "uk",
    name: "United Kingdom",
    cur: "GBP",
    inv: [35, 24, 40],
    notes: [
      "England, Wales & NI 2026/27 bands: 20% / 40% / 45%; personal allowance £12,570, tapered away above £100,000.",
      "National Insurance is shown separately when 'Include social security' is ticked.",
      "Scotland has different (higher) bands.",
    ],
    ss: (g) => 0.08 * Math.max(0, Math.min(g, 50270) - 12570) + 0.02 * Math.max(0, g - 50270),
    calc: (g) => {
      const pa = g > 100000 ? Math.max(0, 12570 - (g - 100000) / 2) : 12570;
      return prog(Math.max(0, g - pa), [
        [37700, 0.2],
        [125140, 0.4],
        [INF, 0.45],
      ]);
    },
  },
  ph: {
    code: "ph",
    name: "Philippines",
    cur: "PHP",
    inv: [10, 15, 25],
    pending: true,
    notes: [
      "Graduated rates 0% to 35% (first PHP 250,000 exempt). Social contributions are not included.",
      PENDING_NOTE,
    ],
    calc: (g) =>
      prog(g, [
        [250000, 0],
        [400000, 0.15],
        [800000, 0.2],
        [2000000, 0.25],
        [8000000, 0.3],
        [INF, 0.35],
      ]),
  },
  ru: {
    code: "ru",
    name: "Russia",
    cur: "RUB",
    inv: [15, 15, 15],
    pending: true,
    notes: ["Progressive resident rates 13% / 15% / 18% / 20% / 22% by income band.", PENDING_NOTE],
    calc: (g) =>
      prog(g, [
        [2400000, 0.13],
        [5000000, 0.15],
        [20000000, 0.18],
        [50000000, 0.2],
        [INF, 0.22],
      ]),
  },
  fr: {
    code: "fr",
    name: "France",
    cur: "EUR",
    inv: [30, 30, 45],
    family: true,
    notes: [
      "2026 barème for a single person (1 part): 0% / 11% / 30% / 41% / 45%, after the 10% professional-expenses allowance.",
      "Includes the high-income contribution (3% / 4%). Married couples and children use the family quotient (the cap on its benefit is not modelled).",
      "CSG/CRDS and social charges are shown separately (approximate) when 'Include social security' is ticked.",
    ],
    ss: (g) => 0.22 * Math.min(g, 190000) + 0.097 * Math.max(0, g - 190000),
    calc: (g, o) => {
      const couple = !!o?.married;
      const kids = o?.kids || 0;
      const k = couple ? 2 : 1;
      const parts = k + Math.min(kids, 2) * 0.5 + Math.max(0, kids - 2);
      const ti = g - Math.min(g * 0.1, 14555 * k);
      const br: [number, number][] = [
        [11600, 0],
        [29579, 0.11],
        [84577, 0.3],
        [181917, 0.41],
        [INF, 0.45],
      ];
      return (
        parts * prog(ti / parts, br) +
        prog(ti, [
          [250000 * k, 0],
          [500000 * k, 0.03],
          [INF, 0.04],
        ])
      );
    },
  },
  ca: {
    code: "ca",
    name: "Canada (Ontario)",
    cur: "CAD",
    inv: [39, 27, 45],
    notes: [
      "2026 federal brackets (14%–33%) plus Ontario brackets, Ontario surtax and Ontario Health Premium; basic personal amounts applied.",
      "CPP and EI are shown separately (approximate) when 'Include social security' is ticked. Other provinces differ.",
    ],
    ss: (g) =>
      Math.max(0, Math.min(g, 74600) - 3500) * 0.0595 +
      Math.max(0, Math.min(g, 85000) - 74600) * 0.04 +
      Math.min(g, 68900) * 0.0163,
    calc: (g) => {
      const bpa =
        g <= 181440
          ? 16452
          : g >= 258482
          ? 14829
          : 16452 - ((16452 - 14829) * (g - 181440)) / (258482 - 181440);
      const fed = Math.max(
        0,
        prog(g, [
          [58523, 0.14],
          [117045, 0.205],
          [181440, 0.26],
          [258482, 0.29],
          [INF, 0.33],
        ]) -
          bpa * 0.14
      );
      const onb = Math.max(
        0,
        prog(g, [
          [53891, 0.0505],
          [107785, 0.0915],
          [150000, 0.1116],
          [220000, 0.1216],
          [INF, 0.1316],
        ]) -
          12989 * 0.0505
      );
      const surtax = 0.2 * Math.max(0, onb - 5818) + 0.36 * Math.max(0, onb - 7446);
      let ohp = 0;
      if (g > 20000) ohp = Math.min(300, 0.06 * (g - 20000));
      if (g > 36000) ohp = Math.min(450, 300 + 0.06 * (g - 36000));
      if (g > 48000) ohp = Math.min(600, 450 + 0.25 * (g - 48000));
      if (g > 72000) ohp = Math.min(750, 600 + 0.25 * (g - 72000));
      if (g > 200000) ohp = Math.min(900, 750 + 0.25 * (g - 200000));
      return fed + onb + surtax + ohp;
    },
  },
  us: {
    code: "us",
    name: "United States",
    cur: "USD",
    us: true,
    inv: [20, 20, 30],
    notes: [
      "2026 federal brackets (10%–37%) for a single filer after the $16,100 standard deduction, plus the state rate you entered.",
      "FICA (employees) or self-employment tax (15.3%) is shown separately when 'Include social security' is ticked.",
      "Married filing jointly is not modelled.",
    ],
    ss: (g, o) => (o?.self ? seTax(g) : fica(g)),
    calc: (g, o) => usFederal(g) + (g * Math.max(0, Math.min(15, o?.statePct || 0))) / 100,
  },
  au: {
    code: "au",
    name: "Australia",
    cur: "AUD",
    inv: [30, 23, 45],
    notes: [
      "2026-27 resident rates: 0% to $18,200, then 15% / 30% / 37% / 45%.",
      "Includes the 2% Medicare levy; offsets and Medicare levy surcharge not included.",
    ],
    calc: (g) =>
      prog(g, [
        [18200, 0],
        [45000, 0.15],
        [135000, 0.3],
        [190000, 0.37],
        [INF, 0.45],
      ]) + (g > 27222 ? g * 0.02 : 0),
  },
  it: {
    code: "it",
    name: "Italy",
    cur: "EUR",
    inv: [26, 26, 26],
    notes: [
      "2026 IRPEF: 23% / 33% / 43% (the middle rate was cut from 35% in 2026), after employee social contributions (~9.2%) and the employment tax deduction.",
      "Includes an average ~2.3% regional and municipal surcharge (varies by city).",
    ],
    ss: (g) => Math.min(g, 120607) * 0.0919,
    calc: (g) => {
      const ti = Math.max(0, g - Math.min(g, 120607) * 0.0919);
      const irpef = prog(ti, [
        [28000, 0.23],
        [50000, 0.33],
        [INF, 0.43],
      ]);
      const det =
        ti <= 15000
          ? 1955
          : ti <= 28000
          ? 1910 + (1190 * (28000 - ti)) / 13000
          : ti <= 50000
          ? (1910 * (50000 - ti)) / 22000
          : 0;
      return Math.max(0, irpef - det) + ti * 0.023;
    },
  },
  de: {
    code: "de",
    name: "Germany",
    cur: "EUR",
    inv: [26.4, 26.4, 42],
    family: true,
    notes: [
      "2026 statutory formula (§32a EStG): Grundfreibetrag €12,348, rising to 42% and a 45% top rate.",
      "Includes 5.5% solidarity surcharge where applicable; church tax not included. Married couples use income splitting.",
      "Social insurance is shown separately (approximate) when 'Include social security' is ticked.",
    ],
    ss: (g) => 0.106 * Math.min(g, 101400) + 0.1055 * Math.min(g, 69750),
    calc: (g, o) => (o?.married ? 2 * deEst(g / 2) : deEst(g)),
  },
  ie: {
    code: "ie",
    name: "Ireland",
    cur: "EUR",
    inv: [45, 33, 45],
    notes: [
      "2026: 20% up to €44,000 and 40% above, less the €2,000 personal and €2,000 employee tax credits.",
      "Includes USC (0.5% / 2% / 3% / 8%). PRSI is shown separately (approximate).",
    ],
    ss: (g) => 0.042 * g,
    calc: (g) => {
      const it = Math.max(0, prog(g, [[44000, 0.2], [INF, 0.4]]) - 4000);
      const usc =
        g <= 13000
          ? 0
          : prog(g, [
              [12012, 0.005],
              [28700, 0.02],
              [70044, 0.03],
              [INF, 0.08],
            ]);
      return it + usc;
    },
  },
  nl: {
    code: "nl",
    name: "Netherlands",
    cur: "EUR",
    inv: [31, 31, 36],
    notes: [
      "2026 Box 1 rates: 35.75% / 37.56% / 49.5% (first bracket includes national insurance).",
      "General and labour tax credits not deducted; 30%-ruling not applied.",
    ],
    calc: (g) =>
      prog(g, [
        [38883, 0.3575],
        [79137, 0.3756],
        [INF, 0.495],
      ]),
  },
  es: {
    code: "es",
    name: "Spain",
    cur: "EUR",
    inv: [28, 28, 40],
    notes: [
      "2026 general scale (state + standard regional): 19% / 24% / 30% / 37% / 45% / 47%, after employee social security, the €2,000 employment deduction and the €5,550 personal allowance.",
      "Madrid is lower; Catalonia and Valencia are higher.",
    ],
    ss: (g) => Math.min(g, 61214) * 0.0647,
    calc: (g) => {
      const sc: [number, number][] = [
        [12450, 0.19],
        [20200, 0.24],
        [35200, 0.3],
        [60000, 0.37],
        [300000, 0.45],
        [INF, 0.47],
      ];
      const base = Math.max(0, g - Math.min(g, 61214) * 0.0647 - 2000);
      return Math.max(0, prog(base, sc) - prog(5550, sc));
    },
  },
  be: {
    code: "be",
    name: "Belgium",
    cur: "EUR",
    inv: [30, 10, 25],
    notes: [
      "Income year 2026: 25% / 40% / 45% / 50%, after 13.07% employee social security and lump-sum professional expenses, less the €11,550 tax-free amount.",
      "Includes an average 7% municipal surcharge.",
    ],
    ss: (g) => g * 0.1307,
    calc: (g) => {
      const net = g * (1 - 0.1307);
      const ti = Math.max(0, net - Math.min(net * 0.3, 5930));
      const fed = Math.max(
        0,
        prog(ti, [
          [16720, 0.25],
          [29510, 0.4],
          [51070, 0.45],
          [INF, 0.5],
        ]) -
          11550 * 0.25
      );
      return fed * 1.07;
    },
  },
  se: {
    code: "se",
    name: "Sweden",
    cur: "SEK",
    inv: [30, 30, 30],
    notes: [
      "2026: average municipal tax 32.38% plus 20% state tax above SEK 643,000 of taxable income.",
      "Basic allowance and job tax credit are approximated for incomes above ~SEK 400,000.",
    ],
    calc: (g) => {
      const ga = 17400;
      const ti = Math.max(0, g - ga);
      const muni = ti * 0.3238;
      const state = Math.max(0, ti - 643000) * 0.2;
      const jsa = Math.min(52500, 0.11 * g);
      return Math.max(0, muni - jsa) + state;
    },
  },
  pt: {
    code: "pt",
    name: "Portugal",
    cur: "EUR",
    inv: [28, 28, 28],
    notes: [
      "2026 IRS: nine brackets from 12.5% to 48% (mainland), after the employment deduction or social security, whichever is higher.",
      "Includes the solidarity surcharge (2.5% above €80,000, 5% above €250,000). Special regimes (IFICI) not applied.",
    ],
    ss: (g) => g * 0.11,
    calc: (g) => {
      const ti = Math.max(0, g - Math.max(4587.09, g * 0.11));
      const irs = prog(ti, [
        [8059, 0.125],
        [12160, 0.16],
        [17233, 0.215],
        [22306, 0.244],
        [28400, 0.314],
        [41629, 0.349],
        [44987, 0.431],
        [83696, 0.446],
        [INF, 0.48],
      ]);
      return irs + prog(ti, [[80000, 0], [250000, 0.025], [INF, 0.05]]);
    },
  },
  dk: {
    code: "dk",
    name: "Denmark",
    cur: "DKK",
    inv: [42, 42, 40],
    notes: [
      "2026: 8% labour market contribution, 12.01% base tax, ~25% average municipal tax, plus 7.5% middle tax, 7.5% top tax and 5% top-top tax.",
      "Personal allowance DKK 51,600 and employment deduction (max DKK 55,600) applied. Church tax not included.",
    ],
    calc: (g) => {
      const am = g * 0.08;
      const p = g - am;
      const pf = 51600;
      const bf = Math.min(p * 0.1275, 55600);
      const bund = Math.max(0, p - pf) * 0.1201;
      const kom = Math.max(0, p - pf - bf) * 0.25;
      const stat = prog(p, [
        [641200, 0],
        [777900, 0.075],
        [2592700, 0.15],
        [INF, 0.2],
      ]);
      return am + bund + kom + stat;
    },
  },
  at: {
    code: "at",
    name: "Austria",
    cur: "EUR",
    inv: [27.5, 27.5, 35],
    notes: [
      "2026 brackets: 0% to €13,539, then 20% / 30% / 40% / 48% / 50% / 55%, after employee social insurance (~18%, capped).",
      "The lower 6% rate on 13th/14th salaries is not modelled — your real tax may be slightly lower.",
    ],
    ss: (g) => Math.min(g, 97020) * 0.1807,
    calc: (g) => {
      const ti = Math.max(0, g - Math.min(g, 97020) * 0.1807);
      return prog(ti, [
        [13539, 0],
        [21992, 0.2],
        [36458, 0.3],
        [70365, 0.4],
        [104859, 0.48],
        [1000000, 0.5],
        [INF, 0.55],
      ]);
    },
  },
  other: {
    code: "other",
    name: "Other country (enter your tax)",
    cur: "EUR",
    custom: true,
    inv: [25, 25, 25],
    notes: ["Using the annual tax figure you entered."],
    calc: () => 0,
  },
};

export const CORP_RATES: Record<string, number> = {
  in: 25.17,
  pk: 29,
  uk: 25,
  ph: 25,
  ru: 25,
  fr: 25,
  ca: 26.5,
  us: 21,
  au: 30,
  it: 27.9,
  de: 30,
  ie: 12.5,
  nl: 25.8,
  es: 25,
  be: 25,
  se: 20.6,
  pt: 21,
  dk: 22,
  at: 23,
  other: 25,
};

export const EXIT_INFO: Record<string, { amt: boolean; items: string[] }> = {
  uk: {
    amt: false,
    items: [
      "The UK has no general exit tax on unrealised gains.",
      "Temporary non-residence: if you return within 5 complete tax years, certain gains, pension withdrawals and close-company distributions can be taxed retrospectively.",
      "Long-term residents can remain liable to UK inheritance tax for a tail period after leaving (rules from April 2025).",
      "Tell HMRC with form P85, and report UK property sales within 60 days of completion.",
    ],
  },
  in: {
    amt: false,
    items: [
      "India has no general exit tax.",
      "Indian-source income (NRO interest, rent, property gains, dividends) stays taxable in India; the India–UAE treaty mainly lowers withholding. NRE interest is exempt.",
      "Gains on Indian listed shares and funds are treated differently by different advisers under the treaty. Get a written opinion before relying on a 0% result.",
      "Convert resident bank accounts to NRE/NRO status and get a UAE Tax Residency Certificate to claim treaty benefits.",
    ],
  },
  us: {
    amt: false,
    items: [
      "US citizens and green card holders stay US taxpayers on worldwide income; there is no exit tax unless you renounce.",
      "US expat filings (and foreign account reporting such as FBAR/FATCA) continue every year.",
      "Break your state domicile properly or the state may keep taxing you.",
    ],
  },
  ca: {
    amt: true,
    items: [
      "Canada's departure tax treats most assets as sold at market value on the day you cease to be resident (some assets, such as Canadian real estate, are excluded).",
      "Payment can sometimes be deferred with security. Ask an adviser before you leave.",
    ],
  },
  au: {
    amt: true,
    items: [
      "Australia treats most assets as sold at market value when you stop being a resident (taxable Australian property is excluded).",
      "There are options to defer the gain, but they have conditions. Ask an adviser before you leave.",
    ],
  },
  fr: {
    amt: true,
    items: [
      "France's exit tax can apply as a deemed disposal if you were French tax resident for at least 6 of the last 10 years and hold substantial shares.",
      "Deferral is available for moves within the EU/EEA and some treaty states; check whether the UAE qualifies for your case.",
    ],
  },
  de: {
    amt: true,
    items: [
      "Germany taxes a deemed sale of shares for shareholders with at least 1% of a company when they leave.",
      "Other assets are generally not caught, but check for gifts, inheritance and trade-tax implications.",
    ],
  },
  be: {
    amt: true,
    items: [
      "Belgium introduced a capital gains tax for individuals in 2026 together with a related exit tax.",
      "Check which assets and thresholds apply to you before you move.",
    ],
  },
  es: {
    amt: true,
    items: [
      "Spain has strengthened its exit-tax rules for people leaving with large share portfolios.",
      "Check whether your holdings exceed the thresholds.",
    ],
  },
  def: {
    amt: false,
    items: [
      "Check whether your country charges tax on unrealised gains when you leave, or taxes you for some years after you go.",
      "Ask about restrictions on pensions, property and company shares.",
    ],
  },
};

export const PERSONAS: Record<PersonaId, { title: string; subtitle: string; label: string; hint: string }> = {
  employee: {
    title: "Employee",
    subtitle: "Salary from an employer",
    label: "Your gross salary",
    hint: "Salary before tax, including bonuses.",
  },
  freelancer: {
    title: "Freelancer / consultant",
    subtitle: "Self-employed, invoicing clients",
    label: "Annual revenue (fees invoiced)",
    hint: "Total invoiced to clients before costs and tax.",
  },
  owner: {
    title: "Business owner",
    subtitle: "Own company or business profits",
    label: "Annual company revenue",
    hint: "Total sales of your business before costs and tax.",
  },
  investor: {
    title: "Investor / retiree",
    subtitle: "Investments, rent or pension",
    label: "Earned income or pension (can be 0)",
    hint: "Add dividends, gains and rent under 'Other income'.",
  },
};

export interface TaxCalculatorInput {
  countryCode: string;
  customCurrency: string;
  persona: PersonaId;
  period: PeriodType;
  income: number;
  expenses: number;
  homeStruct: HomeStruct;
  uaeMode: UaeMode;
  qfzpSharePct: number;
  statePct: number;
  usCitizen: boolean;
  usHousingCost: number;
  married: boolean;
  kids: number;
  knowActualTax: boolean;
  actualTax: number;
  divs: number;
  gains: number;
  rent: number;
  rateDiv: number;
  rateCgt: number;
  rateRent: number;
  includeSocialSecurity: boolean;
  uaeSpend: number;
  uaeRentAed: number;
  deductConsumption: boolean;
  exitGains: number;
  incomeGrowthPct: number;
  uaeDays: number;
  homeDays: number;
  hasUaeVisa: boolean;
  ukTies: { family: boolean; accommodation: boolean; work: boolean; ninetyDay: boolean };
  inCitizen: boolean;
  inIncome15L: boolean;
  inHasTrc: boolean;
}

export function uaeBizTax(mode: "natural" | "company" | "qfzp", revAed: number, profAed: number, qShare: number) {
  function std() {
    if (revAed <= 3000000) {
      return {
        tax: 0,
        note: "Revenue up to AED 3M can elect Small Business Relief: 0% Corporate Tax for tax periods ending on or before 31 Dec 2029. You still register and file, and relief is not open to QFZPs or large multinational groups.",
      };
    }
    return {
      tax: 0.09 * Math.max(0, profAed - 375000),
      note: "Corporate Tax: 0% on the first AED 375,000 of taxable profit and 9% above, because revenue exceeds the AED 3M Small Business Relief limit.",
    };
  }
  if (mode === "natural") {
    if (revAed <= 1000000) {
      return {
        tax: 0,
        note: "Business turnover up to AED 1M a year: a natural person is outside Corporate Tax. Above AED 1M standard Corporate Tax rules apply.",
      };
    }
    const s = std();
    return { tax: s.tax, note: `Turnover above AED 1M makes a natural person a taxable person. ${s.note}` };
  }
  if (mode === "qfzp") {
    const nq = revAed * (1 - qShare);
    const lim = Math.min(0.05 * revAed, 5000000);
    if (nq <= lim) {
      return {
        tax: 0.09 * profAed * (1 - qShare),
        note: `Qualifying Free Zone Person: 0% on qualifying income${qShare < 1 ? " and 9% on the non-qualifying share" : ""}. Requires real UAE substance, audited accounts, and staying within the de minimis limit.`,
      };
    }
    const s2 = std();
    return {
      tax: s2.tax,
      note: `Non-qualifying revenue exceeds the de minimis limit (lower of 5% of revenue or AED 5M), so QFZP status is lost. ${s2.note}`,
    };
  }
  return std();
}

export interface TaxCalculationOutput {
  cur: string;
  fx: number;
  shortName: string;
  homeTotal: number;
  uaeTotal: number;
  netSaving: number;
  positiveSaving: number;
  effHome: number;
  effUae: number;
  margHome: number;
  margUae: number;
  homeMain: number;
  homeSS: number;
  homeInv: number;
  uaeMain: number;
  uaeUS: number;
  uaeInv: number;
  consTax: number;
  uNote: string;
  homeCo: boolean;
  modes: Record<string, { tax: number; note: string }> | null;
  usCompanyMode: boolean;
  residency: {
    status: "green" | "amber" | "red";
    label: string;
    uae: { type: "ok" | "warn" | "bad" | "info"; text: string }[];
    home: { type: "ok" | "warn" | "bad" | "info"; text: string }[];
  };
  exitCost: number;
  fiveYear: {
    rows: { y: number; home: number; uae: number; net: number; cum: number }[];
    total: number;
    breakEvenYear: number | null;
  };
  notes: string[];
}

export function calculateUaeTax(input: TaxCalculatorInput, fxRates: Record<string, number> = FX_TO_AED_DEFAULT): TaxCalculationOutput {
  const c = COUNTRIES[input.countryCode] || COUNTRIES.uk;
  const cur = c.custom ? input.customCurrency : c.cur;
  const fx = fxRates[cur] || 1;
  const mult = input.period === "month" ? 12 : 1;
  const gross = Math.max(0, input.income) * mult;
  const biz = input.persona === "freelancer" || input.persona === "owner";
  const expBase = biz ? Math.max(0, input.expenses) * mult : 0;
  const actualTaxScaled = Math.max(0, input.actualTax) * mult;
  const shortName = c.custom ? "your country" : c.name.replace(/ \(.*\)/, "");
  const qShare = Math.max(0, Math.min(100, input.qfzpSharePct)) / 100;
  const usCit = !!c.us && input.usCitizen;

  function runScenario(gInput: number) {
    const ratio = gross > 0 ? expBase / gross : 0;
    const exp = gInput * ratio;
    const profit = biz ? Math.max(0, gInput - exp) : gInput;
    const scale = gross > 0 ? gInput / gross : 1;
    const homeCo = input.persona === "owner" && input.homeStruct === "company";
    const selfEmp = input.persona === "freelancer" || (input.persona === "owner" && !homeCo);

    let homeMain = 0;
    if (homeCo) {
      const cr = (CORP_RATES[c.code] ?? 25) / 100;
      homeMain = profit * cr + profit * (1 - cr) * (input.rateDiv / 100);
    } else if (input.knowActualTax || c.custom) {
      homeMain = actualTaxScaled * scale;
    } else {
      homeMain = c.calc(profit, {
        statePct: input.statePct,
        married: c.family && input.married,
        kids: c.code === "fr" ? input.kids : 0,
      });
    }
    homeMain = Math.max(0, Math.min(homeMain, Math.max(profit, 0)));

    let homeSS = 0;
    if (input.includeSocialSecurity && !homeCo && input.persona !== "investor" && profit > 0 && c.ss) {
      homeSS = c.ss(profit, { self: selfEmp });
    }
    const homeInv = (input.divs * input.rateDiv + input.gains * input.rateCgt + input.rent * input.rateRent) / 100;
    const home = homeMain + homeSS + homeInv;

    const revA = gInput * fx;
    const proA = profit * fx;
    let uMain = 0;
    let uNote = "";
    let modes: Record<string, { tax: number; note: string }> | null = null;
    if (biz) {
      modes = {
        company: uaeBizTax("company", revA, proA, 1),
        qfzp: uaeBizTax("qfzp", revA, proA, qShare),
      };
      if (input.persona === "freelancer") {
        modes.natural = uaeBizTax("natural", revA, proA, 1);
      }
      const chosen = modes[input.uaeMode] || modes.company;
      uMain = chosen.tax / fx;
      uNote = chosen.note;
    } else {
      uNote = "The UAE does not levy personal income tax on salaries, pensions or personal investment income.";
    }

    let uUS = 0;
    let usCompanyMode = false;
    if (usCit) {
      if (!biz || (input.persona === "freelancer" && input.uaeMode === "natural")) {
        const info = usFederalAbroad(profit, input.usHousingCost);
        uUS = info.tax + (biz ? seTax(profit) : 0);
      } else {
        uUS = Math.max(0, (profit * input.rateDiv) / 100 - uMain);
        usCompanyMode = true;
      }
    }

    const ar = usCit
      ? { div: input.rateDiv, cgt: input.rateCgt, rent: input.rateRent }
      : c.code === "in"
      ? { div: Math.min(10, input.rateDiv), cgt: input.rateCgt, rent: input.rateRent }
      : { div: 0, cgt: 0, rent: input.rateRent };

    const uInv = (input.divs * ar.div + input.gains * ar.cgt + input.rent * ar.rent) / 100;
    let cons = 0;
    if (input.uaeSpend > 0 || input.uaeRentAed > 0 || input.deductConsumption) {
      const sp = input.uaeSpend > 0 ? input.uaeSpend * scale : 0.5 * gInput;
      cons = (sp * 0.05) / 1.05 + (input.uaeRentAed / fx) * 0.05;
    }

    const uae = uMain + uUS + uInv + (input.deductConsumption ? cons : 0);
    return {
      home,
      uae,
      homeMain,
      homeSS,
      homeInv,
      uMain,
      uUS,
      uInv,
      cons,
      uNote,
      modes,
      homeCo,
      usCompanyMode,
      totalInc: profit + input.divs + input.gains + input.rent,
    };
  }

  const R = runScenario(gross);
  const R2 = gross > 0 ? runScenario(gross * 1.01) : null;
  const margHome = R2 ? (R2.home - R.home) / (gross * 0.01) : 0;
  const margUae = R2 ? (R2.uae - R.uae) / (gross * 0.01) : 0;
  const denom = R.totalInc || 1;

  // Exit tax
  const exitMeta = EXIT_INFO[c.code] || EXIT_INFO.def;
  const exitCost = exitMeta.amt ? (input.exitGains * input.rateCgt) / 100 : 0;

  // 5-year view
  const growth = input.incomeGrowthPct / 100;
  const rows: { y: number; home: number; uae: number; net: number; cum: number }[] = [];
  let cum = -exitCost;
  let breakEvenYear: number | null = null;
  for (let t = 0; t < 5; t++) {
    const g = gross * Math.pow(1 + growth, t);
    const sc = runScenario(g);
    const net = sc.home - sc.uae;
    cum += net;
    rows.push({ y: t + 1, home: sc.home, uae: sc.uae, net, cum });
    if (breakEvenYear === null && cum >= 0) breakEvenYear = t + 1;
  }

  // Residency check
  const ud = input.uaeDays;
  const hd = input.homeDays;
  const uaeRes = ud >= 183 || (ud >= 90 && input.hasUaeVisa);
  const uaeResItems: { type: "ok" | "warn" | "bad" | "info"; text: string }[] = [];
  if (ud >= 183) {
    uaeResItems.push({
      type: "ok",
      text: `With ${ud} days you meet the 183-day UAE tax-residence test and can apply for a Tax Residency Certificate.`,
    });
  } else if (ud >= 90 && input.hasUaeVisa) {
    uaeResItems.push({
      type: "warn",
      text: `With ${ud} days plus a residence visa and a home or job/business you can be UAE tax resident (90-day test), but treaty certificates generally need 183 days.`,
    });
  } else if (ud >= 90) {
    uaeResItems.push({
      type: "warn",
      text: `With ${ud} days you also need a UAE residence visa and a permanent home or job/business to qualify under the 90-day test.`,
    });
  } else {
    uaeResItems.push({
      type: "bad",
      text: "Under 90 days a year you would not be UAE tax resident, so you could not prove your move to tax authorities back home.",
    });
  }

  const homeResItems: { type: "ok" | "warn" | "bad" | "info"; text: string }[] = [];
  let homeSt: "res" | "nonres" | "unsure" | "usok" = "unsure";
  if (c.code === "uk") {
    const UK_MAX = [182, 120, 90, 45, 15, 15];
    const ties =
      (input.ukTies.family ? 1 : 0) +
      (input.ukTies.accommodation ? 1 : 0) +
      (input.ukTies.work ? 1 : 0) +
      (input.ukTies.ninetyDay ? 1 : 0);
    const ctie = hd > ud ? 1 : 0;
    const totalTies = ties + ctie;
    if (hd >= 183) {
      homeSt = "res";
      homeResItems.push({ type: "bad", text: "183 days or more in the UK makes you automatically UK resident." });
    } else if (hd < 16) {
      homeSt = "nonres";
      homeResItems.push({ type: "ok", text: "Fewer than 16 UK days makes you automatically non-resident." });
    } else {
      const need = hd <= 45 ? 4 : hd <= 90 ? 3 : hd <= 120 ? 2 : 1;
      if (totalTies >= need) {
        homeSt = "res";
        homeResItems.push({
          type: "bad",
          text: `With ${totalTies} UK tie${totalTies === 1 ? "" : "s"} and ${hd} UK days you exceed the statutory threshold and would likely remain UK resident.`,
        });
      } else {
        homeSt = "nonres";
        homeResItems.push({
          type: "ok",
          text: `With ${totalTies} UK tie${totalTies === 1 ? "" : "s"}, ${hd} UK days is under the limit, so you would likely be non-resident.`,
        });
      }
    }
    homeResItems.push({
      type: "info",
      text: `Ties counted: ${totalTies}. With this many ties you can spend roughly ${UK_MAX[Math.min(totalTies, 5)]} UK days/year and remain non-resident.`,
    });
  } else if (c.code === "in") {
    if (hd >= 182) {
      homeSt = "res";
      homeResItems.push({ type: "bad", text: "182 days or more in India makes you resident for that financial year." });
    } else if (input.inCitizen && input.inIncome15L && hd >= 120) {
      homeSt = "res";
      homeResItems.push({
        type: "bad",
        text: "Indian citizens with Indian-source income above ₹15 lakh become resident at 120 days (with 365+ prior 4-year days).",
      });
    } else if (input.inCitizen && input.inIncome15L && !input.inHasTrc) {
      homeSt = "unsure";
      homeResItems.push({
        type: "warn",
        text: "Deemed-resident risk: Indian citizens with ₹15 lakh+ Indian-source income not liable to tax elsewhere can be treated as resident. Obtain a UAE TRC and tailored advice.",
      });
    } else {
      homeSt = "nonres";
      homeResItems.push({
        type: "ok",
        text: `At ${hd} days a year you would likely qualify as Indian non-resident (subject to annual financial-year testing).`,
      });
    }
  } else if (usCit) {
    const out = 365 - hd;
    if (out >= 330) {
      homeSt = "usok";
      homeResItems.push({
        type: "ok",
        text: `Spending ${out} days outside the US meets the 330-day physical-presence test for the Foreign Earned Income Exclusion.`,
      });
    } else {
      homeSt = "unsure";
      homeResItems.push({
        type: "warn",
        text: "Fewer than 330 days outside the US: you would need to qualify under the bona fide residence test.",
      });
    }
  } else {
    if (hd >= 183) {
      homeSt = "res";
      homeResItems.push({ type: "bad", text: "183 days or more at home usually makes you tax-resident there." });
    } else {
      homeSt = "unsure";
      homeResItems.push({
        type: "warn",
        text: "Under 183 days is not enough on its own: most countries also review home, family, and centre of vital interests.",
      });
    }
  }

  const resStatus: "green" | "amber" | "red" =
    homeSt === "res" ? "red" : homeSt === "unsure" || !uaeRes ? "amber" : "green";
  const resLabel = {
    green: "Residency: on track",
    amber: "Residency: needs care",
    red: "Residency: still home-resident",
  }[resStatus];

  const notes = input.knowActualTax && !c.custom ? ["Using the annual income tax figure you entered."] : [...c.notes];
  notes.push(R.uNote);
  if (biz) {
    notes.push(
      "Business personas: Corporate Tax registration on EmaraTax is required even if you owe AED 0; late registration carries an AED 10,000 penalty."
    );
  }
  notes.push(`UAE tax rules and exchange rates reviewed: ${RATES_UPDATED}.`);

  return {
    cur,
    fx,
    shortName,
    homeTotal: R.home,
    uaeTotal: R.uae,
    netSaving: R.home - R.uae,
    positiveSaving: Math.max(0, R.home - R.uae),
    effHome: R.home / denom,
    effUae: R.uae / denom,
    margHome,
    margUae,
    homeMain: R.homeMain,
    homeSS: R.homeSS,
    homeInv: R.homeInv,
    uaeMain: R.uMain,
    uaeUS: R.uUS,
    uaeInv: R.uInv,
    consTax: R.cons,
    uNote: R.uNote,
    homeCo: R.homeCo,
    modes: R.modes,
    usCompanyMode: R.usCompanyMode,
    residency: {
      status: resStatus,
      label: resLabel,
      uae: uaeResItems,
      home: homeResItems,
    },
    exitCost,
    fiveYear: {
      rows,
      total: cum,
      breakEvenYear,
    },
    notes,
  };
}

export function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(Math.round(amount));
  } catch {
    return `${currency} ${Math.round(amount).toLocaleString("en-US")}`;
  }
}
