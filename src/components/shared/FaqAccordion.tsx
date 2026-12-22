import React from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
  className?: string;
}

export function FaqAccordion({ items, className }: FaqAccordionProps) {
  return (
    <div className={cn("divide-y divide-soft-grey border-y border-soft-grey", className)}>
      {items.map((item, idx) => (
        <details
          key={item.question}
          className="rma-details group py-1"
          open={idx === 0}
        >
          <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-heading text-lg font-normal tracking-tight text-navy transition-colors hover:text-cobalt sm:text-xl [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-cobalt transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-6 pr-8 text-[0.96875rem] leading-relaxed text-body">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
