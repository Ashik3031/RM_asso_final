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
          isFooter ? "h-24 sm:h-28" : "h-16 sm:h-[72px] lg:h-[78px]",
          variant === "dark" && "brightness-90 contrast-110"
        )}
      />
    </span>
  );
}
