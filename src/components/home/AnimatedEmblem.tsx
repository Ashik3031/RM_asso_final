"use client";

import { useId } from "react";
import { CROWN_PATH, EMBLEM_VIEWBOX, LION_PATH, RM_PATH } from "./emblemPaths";

/**
 * Animated Richman icon. Timeline (starts when a parent `group/rmp` has data-play="true"):
 * lion outline draws -> fills -> RM rises -> crown drops -> gold shine loops.
 */
export function AnimatedEmblem({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const gold = `gold-${id}`;
  const shine = `shine-${id}`;
  const clip = `clip-${id}`;

  return (
    <svg
      viewBox={EMBLEM_VIEWBOX}
      className={className}
      role="img"
      aria-label="Richman Associate"
      overflow="visible"
    >
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E7CB8B" />
          <stop offset="48%" stopColor="#BB954E" />
          <stop offset="100%" stopColor="#99752F" />
        </linearGradient>
        <linearGradient id={shine} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFF4D6" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clip}>
          <path d={CROWN_PATH} clipRule="evenodd" />
          <path d={LION_PATH} clipRule="evenodd" />
          <path d={RM_PATH} clipRule="evenodd" />
        </clipPath>
      </defs>

      <path
        d={LION_PATH}
        pathLength={1}
        className="fill-none stroke-[#E7CB8B] stroke-[1.6px] opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] group-data-[play=true]/rmp:animate-[rmp-draw_2.4s_cubic-bezier(0.6,0,0.3,1)_forwards]"
      />
      <path
        data-reveal
        d={LION_PATH}
        fill={`url(#${gold})`}
        fillRule="evenodd"
        className="opacity-0 group-data-[play=true]/rmp:animate-[rmp-fade_1s_ease_1.5s_forwards]"
      />
      <path
        data-reveal
        d={RM_PATH}
        fill={`url(#${gold})`}
        fillRule="evenodd"
        className="origin-bottom opacity-0 [transform-box:fill-box] group-data-[play=true]/rmp:animate-[rmp-rise_0.9s_cubic-bezier(0.2,0.8,0.2,1)_1.9s_forwards]"
      />
      <path
        data-reveal
        d={CROWN_PATH}
        fill={`url(#${gold})`}
        fillRule="evenodd"
        className="origin-bottom opacity-0 [transform-box:fill-box] group-data-[play=true]/rmp:animate-[rmp-drop_1s_cubic-bezier(0.3,0.7,0.3,1)_2.4s_forwards]"
      />

      <g clipPath={`url(#${clip})`}>
        <g transform="skewX(-20)">
          <rect
            className="opacity-0 group-data-[play=true]/rmp:animate-[rmp-shine_5s_ease-in-out_3.4s_infinite]"
            x="-160"
            y="0"
            width="130"
            height="660"
            fill={`url(#${shine})`}
          />
        </g>
      </g>
    </svg>
  );
}
