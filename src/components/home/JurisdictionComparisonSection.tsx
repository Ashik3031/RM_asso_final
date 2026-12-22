import React from "react";
import { ChevronDown } from "lucide-react";

const COMPARISON_ROWS = [
  {
    factor: "Regulator",
    freezone: "Individual Free Zone Authority (e.g. Meydan, DMCC, IFZA)",
    mainland: "Dubai Department of Economy and Tourism (DET)",
    offshore: "Offshore registrar (RAK ICC, JAFZA Offshore)",
  },
  {
    factor: "Foreign Ownership",
    freezone: "100% for many activities",
    mainland:
      "100% for most commercial activities (confirm activity & structure)",
    offshore: "Confirm disclosure and ownership rules for chosen jurisdiction",
  },
  {
    factor: "Ideally Suited For",
    freezone: "E-commerce, business consultants, start-ups, global businesses",
    mainland: "Retail trading, government contracts, and local businesses",
    offshore: "Foreign group structures, IP holding, asset holding",
  },
  {
    factor: "Government Contracts",
    freezone: "Not eligible",
    mainland: "Eligible",
    mainlandHighlight: true,
    offshore: "Not eligible",
  },
  {
    factor: "Workspace Requirement",
    freezone: "Physical office or flexi-desk depending on package and zone",
    mainland:
      "Physical office (Ejari registered) depending on authority & activity",
    offshore: "No physical office space required",
  },
  {
    factor: "Where You Can Trade",
    freezone: "Within the free economic zone and globally",
    mainland: "Trade anywhere in the UAE and globally",
    offshore: "Cannot trade within the UAE — global structures & holding only",
  },
  {
    factor: "Visas",
    freezone: "Allocation depends on eligibility, workspace, zone, and package",
    mainland: "Allocation depends on premises, eligibility, and approvals",
    offshore: "Not visa eligible",
  },
  {
    factor: "Typical Timeline",
    freezone: "3 to 5 working days",
    mainland: "7 to 15 days",
    offshore: "2 to 7 working days",
    tabular: true,
  },
] as const;

export function JurisdictionComparisonSection() {
  return (
    <section id="comparison" className="bg-surface-warm py-12">
      <div className="rma-container">
        <details className="rma-details group rounded-2xl border border-border-soft bg-white transition-colors hover:border-gold/40">
          <summary className="flex cursor-pointer select-none list-none flex-col justify-between gap-4 p-6 md:flex-row md:items-center md:p-8 [&::-webkit-details-marker]:hidden">
            <div className="flex max-w-2xl flex-col gap-1">
              <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-widest text-gold-dark">
                Side-by-Side Matrix
              </span>
              <h2 className="text-balance text-[26px] font-semibold leading-[32px] tracking-[-0.3px] text-plum md:text-[38px] md:leading-[44px] md:tracking-[-0.6px]">
                Mainland vs. Free Zone vs. Offshore
              </h2>
              <p className="text-pretty text-[15px] leading-[24px] text-body">
                Compare regulatory, ownership, workspace, and cost across Dubai
                jurisdictions.
              </p>
            </div>
            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-plum px-6 py-3 text-[13px] font-semibold leading-[18px] tracking-[0.3px] text-white transition-colors group-hover:bg-plum-rich md:self-center">
              <span>View Comparison Matrix</span>
              <ChevronDown
                className="h-4 w-4 text-gold-soft transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </div>
          </summary>

          <div className="border-t border-border-soft px-6 pt-1 pb-8 md:px-8">
            <div className="w-full overflow-x-auto pt-4">
              <div className="min-w-[760px] overflow-hidden rounded-[20px] border border-border-soft bg-white">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-plum-rich bg-plum text-white">
                      <th
                        scope="col"
                        className="w-1/5 px-6 py-4 text-[13px] font-semibold leading-[18px] text-lavender"
                      >
                        Factor
                      </th>
                      <th
                        scope="col"
                        className="w-1/4 px-6 py-4 text-[17px] font-semibold leading-[24px] text-gold-soft"
                      >
                        Dubai Free Zone
                      </th>
                      <th
                        scope="col"
                        className="w-1/4 px-6 py-4 text-[17px] font-semibold leading-[24px] text-white"
                      >
                        Dubai Mainland
                      </th>
                      <th
                        scope="col"
                        className="w-1/4 px-6 py-4 text-[17px] font-semibold leading-[24px] text-white"
                      >
                        Dubai Offshore
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft">
                    {COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.factor}
                        className="transition-colors duration-200 hover:bg-surface-warm/60"
                      >
                        <td className="px-6 py-4 text-[13px] font-semibold leading-[18px] text-plum">
                          {row.factor}
                        </td>
                        <td
                          className={`px-6 py-4 text-[13px] leading-[20px] text-body ${
                            "tabular" in row && row.tabular
                              ? "tabular-nums"
                              : ""
                          }`}
                        >
                          {row.freezone}
                        </td>
                        <td
                          className={`px-6 py-4 text-[13px] leading-[20px] ${
                            "mainlandHighlight" in row && row.mainlandHighlight
                              ? "font-medium text-gold-dark"
                              : "text-body"
                          } ${
                            "tabular" in row && row.tabular
                              ? "tabular-nums"
                              : ""
                          }`}
                        >
                          {row.mainland}
                        </td>
                        <td
                          className={`px-6 py-4 text-[13px] leading-[20px] text-body ${
                            "tabular" in row && row.tabular
                              ? "tabular-nums"
                              : ""
                          }`}
                        >
                          {row.offshore}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-surface-warm/80">
                      <td className="px-6 py-4 text-[13px] font-semibold leading-[18px] text-plum">
                        Starting Cost
                      </td>
                      <td className="px-6 py-4 text-[14px] font-semibold leading-[20px] text-gold-dark tabular-nums">
                        From AED 12,500
                      </td>
                      <td className="px-6 py-4 text-[14px] font-semibold leading-[20px] text-plum tabular-nums">
                        From AED 25,999
                      </td>
                      <td className="px-6 py-4 text-[14px] font-semibold leading-[20px] text-plum tabular-nums">
                        From AED 8,000
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
