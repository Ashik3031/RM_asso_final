import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
}

export function Breadcrumb({ items, tone = "light" }: BreadcrumbProps) {
  const isDark = tone === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={isDark ? "h-3.5 w-3.5 text-white/45" : "h-3.5 w-3.5 text-body/50"}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isDark ? "text-gold-soft font-semibold" : "text-navy font-semibold"}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={
                    isDark
                      ? "text-white/75 transition-colors hover:text-white"
                      : "text-body transition-colors hover:text-cobalt"
                  }
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
