import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Industry = { name: string; destination: string; href: string };

const INDUSTRIES: Industry[] = [
  { name: "Real estate", destination: "Commercial license", href: "/business-licenses/commercial" },
  { name: "Retail & e-commerce", destination: "E-commerce license", href: "/business-licenses/ecommerce" },
  { name: "Technology & SaaS", destination: "Free zone formation", href: "/company-formation/freezone" },
  { name: "Management & HR consultancy", destination: "Consultancy license", href: "/business-licenses/consultancy" },
  { name: "Logistics & transportation", destination: "Commercial license", href: "/business-licenses/commercial" },
  { name: "Hospitality, food & beverage", destination: "Mainland formation", href: "/company-formation/mainland" },
  { name: "Construction & project management", destination: "Mainland formation", href: "/company-formation/mainland" },
  { name: "Healthcare & pharmaceuticals", destination: "Professional license", href: "/business-licenses/professional" },
  { name: "Manufacturing & industrial", destination: "Industrial license", href: "/business-licenses/industrial" },
  { name: "Media, marketing & creators", destination: "Professional license", href: "/business-licenses/professional" },
  { name: "General trading & distribution", destination: "General trading license", href: "/business-licenses/general-trading" },
  { name: "Web3 & proprietary crypto", destination: "Crypto trading license", href: "/business-licenses/crypto-trading" },
];

const HALF = Math.ceil(INDUSTRIES.length / 2);
const COLUMNS = [INDUSTRIES.slice(0, HALF), INDUSTRIES.slice(HALF)];

function Row({ industry }: { industry: Industry }) {
  return (
    <li className="border-b border-soft-grey">
      <Link
        href={industry.href}
        className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt sm:py-6"
      >
        <span className="min-w-0">
          <span className="block font-heading text-xl font-medium leading-snug tracking-tight text-navy transition-transform duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none sm:text-2xl">
            {industry.name}
          </span>
          <span className="mt-1 block text-sm text-body sm:hidden">{industry.destination}</span>
        </span>

        <span className="flex shrink-0 items-center gap-4">
          <span className="hidden text-sm text-body transition-colors group-hover:text-cobalt group-focus-visible:text-cobalt sm:block">
            {industry.destination}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-soft-grey text-navy transition-colors duration-300 group-hover:border-navy group-hover:bg-navy group-hover:text-white group-focus-visible:border-navy group-focus-visible:bg-navy group-focus-visible:text-white motion-reduce:transition-none">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </li>
  );
}

export function IndustriesSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="rma-container">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className="font-heading text-3xl font-medium leading-[1.05] tracking-tight text-navy sm:text-5xl lg:col-span-7 lg:text-6xl">
            Supporting businesses across industries
          </h2>
          <p className="text-base leading-relaxed text-body sm:text-lg lg:col-span-5">
            From licensed professional consultancies and global e-commerce stores to industrial
            manufacturing and proprietary digital asset ventures.
          </p>
        </div>

        {/* Sector index: two columns, each row points to the matching license or setup page */}
        <div className="mt-12 grid grid-cols-1 gap-x-16 sm:mt-16 lg:grid-cols-2">
          {COLUMNS.map((column, c) => (
            <div key={c}>
              <div
                aria-hidden="true"
                className={`justify-between pb-3 pr-[3.25rem] text-xs text-body ${c === 0 ? "hidden sm:flex" : "hidden lg:flex"
                  }`}
              >
                <span>Sector</span>
                <span>Related page</span>
              </div>
              <ul className={`border-navy ${c === 0 ? "border-t" : "lg:border-t"}`}>
                {column.map((industry) => (
                  <Row key={industry.name} industry={industry} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quiet footer */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-body">Not sure which license fits your activity?</p>
          <Link
            href="/contact?intent=consultation"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 transition-colors hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-4"
          >
            Talk to an advisor
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}