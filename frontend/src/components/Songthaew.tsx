import { useState } from "react";

import { driverLines } from "@/lib/copy";
import { cn } from "@/lib/utils";

/** Chiang Mai's red shared truck. Its wheels follow the CSS class "songthaew-wheel". */
function Songthaew() {
  return (
    <svg viewBox="0 0 320 158" className="block w-full" aria-hidden>
      {/* Passengers, seen through the open sides */}
      <path d="M16 32h172v60H16z" fill="#43130f" />
      <g>
        <path d="M34 92c0-17 5-22 15-22s15 5 15 22z" fill="#f6c445" />
        <circle cx="49" cy="58" r="11" fill="#e3a77c" />
        <path d="M37 60c-2-17 24-18 24-1-7-1-10-3-13-6-2 4-6 6-11 7z" fill="#2b0d12" />
        <path d="M79 92c0-17 5-22 15-22s15 5 15 22z" fill="#cfe0d2" />
        <circle cx="94" cy="59" r="11" fill="#c98a5e" />
        <path d="M74 53c8-5 32-5 40 0-9 2-31 2-40 0zM83 50c1-11 21-11 22 0z" fill="#ead2a0" />
        <path d="M125 92c0-17 5-22 15-22s15 5 15 22z" fill="#2f7a58" />
        <circle cx="140" cy="58" r="11" fill="#eab68c" />
        <path d="M128 62c-4-20 28-21 24 0-2-6-4-9-7-10-5 3-12 4-17 10z" fill="#5a2a1a" />
      </g>

      {/* Passenger box */}
      <g fill="#cf1b1b">
        <path d="M12 82h178v36H12z" />
        <path d="M12 30h8v56h-8zM66 30h6v56h-6zM114 30h6v56h-6zM162 30h28v56h-28z" />
        <path d="M4 34c0-13 7-20 20-20h152c13 0 21 7 24 20z" />
      </g>
      <path d="M4 34h196v5H4z" fill="#8e1418" />
      <path d="M16 22c2-3 5-4 9-4h148c5 0 9 1 12 4z" fill="#ec4a3c" />
      <path d="M12 82h178v4H12z" fill="#ec4a3c" />
      <path d="M12 109h178v3H12z" fill="#f6c445" />
      <text
        x="145"
        y="103"
        textAnchor="middle"
        fill="#fff4dc"
        className="font-display"
        fontSize="20"
      >
        เชียงใหม่
      </text>

      {/* Cab */}
      <path
        d="M188 118V42h36c7 0 12 3 15 9l17 31 40 7c9 2 13 7 13 15v14z"
        fill="#cf1b1b"
      />
      <path d="M188 109h121v3H188z" fill="#f6c445" />
      <path d="M198 50h24c4 0 7 2 9 5l15 28h-48z" fill="#cfe6e4" />
      <path d="M205 83c0-13 4-17 12-17s12 4 12 17z" fill="#fff4dc" />
      <circle cx="217" cy="63" r="8" fill="#d79a6c" />
      <path d="M208 62c-1-13 19-13 18-1z" fill="#2b0d12" />
      <path d="M194 46v68M250 86v28" stroke="#8e1418" strokeWidth="2" />
      <path d="M200 92h10" stroke="#fff4dc" strokeWidth="3" strokeLinecap="round" />
      <path d="M256 82l40 7c5 1 8 3 10 6-16-4-34-6-52-6z" fill="#ec4a3c" />
      <ellipse cx="303" cy="101" rx="5" ry="6.5" fill="#ffe9ad" />
      <path d="M10 92h5v10h-5z" fill="#ff8f5a" />

      {/* Chassis and wheels */}
      <path d="M2 115h20v7H2zM286 114h29c2 0 3 1 3 3v5h-32z" fill="#e8ddcf" />
      <path d="M12 117h296v8H12z" fill="#2b0d12" />
      <path d="M42 126a29 29 0 0 1 58 0zM229 126a29 29 0 0 1 58 0z" fill="#2b0d12" />
      {[71, 258].map((x) => (
        <g key={x} transform={`translate(${x} 132)`}>
          <g className="songthaew-wheel">
            <circle r="23" fill="#1c0a0c" />
            <circle r="13" fill="#e8ddcf" />
            <path d="M0-11V11M-9.5-5.5l19 11M-9.5 5.5l19-11" stroke="#9b8d80" strokeWidth="3" />
            <circle r="4" fill="#cf1b1b" />
          </g>
        </g>
      ))}
    </svg>
  );
}

type Props = {
  className?: string;
  /** Keep the speech bubble open. Without this it shows for a moment after each press. */
  talkative?: boolean;
};

/** A truck you can press: the driver answers in Kham Mueang. */
export function SongthaewButton({ className, talkative = false }: Props) {
  const [line, setLine] = useState(talkative ? 0 : -1);
  const [talking, setTalking] = useState(talkative);

  function honk() {
    setLine(line + 1);
    setTalking(true);
  }

  return (
    <div className={cn("relative", className)}>
      <div role="status" lang="nod">
        {talking && (
          <span
            key={line}
            onAnimationEnd={(event) => {
              if (event.animationName === "speak-briefly") setTalking(false);
            }}
            className={cn(
              "songthaew-bubble absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-lg bg-white px-3 py-1.5 text-base font-semibold whitespace-nowrap text-foreground",
              talkative ? "motion-safe:animate-speak" : "animate-speak-briefly",
            )}
          >
            {driverLines[line % driverLines.length]}
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={honk}
        aria-label="เรียกรถแดง"
        className="block w-full cursor-pointer rounded-md transition-transform focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:active:-translate-y-1"
      >
        <Songthaew />
      </button>
    </div>
  );
}
