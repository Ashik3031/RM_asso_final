import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  CROWN_PATH,
  EMBLEM_VIEWBOX,
  LION_PATH,
  RM_PATH,
} from "@/components/home/emblemPaths";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "navbar" | "footer";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "navbar",
  className,
}: BrandLogoProps) {
  const isFooter = size === "footer";

  if (!isFooter) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center select-none",
          className
        )}
      >
        <svg
          viewBox={EMBLEM_VIEWBOX}
          role="img"
          aria-label="RichMan Associate"
          className={cn(
            "aspect-[540/645] w-auto h-[52px] sm:h-[58px] lg:h-[54px] min-[1180px]:h-[60px] xl:h-[64px] min-[1440px]:h-[68px] 2xl:h-[72px]",
            variant === "dark" && "brightness-90 contrast-110"
          )}
        >
          <defs>
            <linearGradient
              id="rma-navbar-logo-gold"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0%" stopColor="#E7CB8B" />
              <stop offset="48%" stopColor="#C3A052" />
              <stop offset="100%" stopColor="#99752F" />
            </linearGradient>
          </defs>
          <path
            d={CROWN_PATH}
            fill="url(#rma-navbar-logo-gold)"
            fillRule="evenodd"
          />
          <path
            d={LION_PATH}
            fill="url(#rma-navbar-logo-gold)"
            fillRule="evenodd"
          />
          <path
            d={RM_PATH}
            fill="url(#rma-navbar-logo-gold)"
            fillRule="evenodd"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex shrink-0 items-center select-none", className)}>
      <Image
        src="/images/richman-logo.png"
        alt="RichMan Associate — We Build Empires"
        width={1024}
        height={831}
        className={cn(
          "h-24 w-auto object-contain sm:h-28",
          variant === "dark" && "brightness-90 contrast-110"
        )}
      />
    </span>
  );
}
