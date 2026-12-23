import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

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

  return (
    <span className={cn("inline-flex shrink-0 items-center select-none", className)}>
      <Image
        src="/images/richman-logo.png"
        alt="RichMan Associate — We Build Empires"
        width={1024}
        height={831}
        priority={!isFooter}
        className={cn(
          "w-auto object-contain",
          isFooter
            ? "h-24 sm:h-28"
            : "h-12 sm:h-14 lg:h-12 min-[1180px]:h-14 xl:h-16 min-[1440px]:h-[72px] 2xl:h-[78px]",
          variant === "dark" && "brightness-90 contrast-110"
        )}
      />
    </span>
  );
}
