import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

export type Lantern = { id: number; x: number; y: number; size: number };

function PaperLantern() {
  return (
    <svg viewBox="0 0 40 50" className="block w-full overflow-visible">
      <circle cx="20" cy="28" r="44" fill="#ff9a3c" opacity=".1" />
      <circle cx="20" cy="30" r="31" fill="#ffb14e" opacity=".16" />
      <path d="M5 11C6 3 12 1 20 1s14 2 15 10l-3 33H8z" fill="#ffc062" />
      <path d="M7 30 8 44h24l1-14c-6 5-20 5-26 0z" fill="#ff8f33" />
      <ellipse cx="20" cy="38" rx="6" ry="9" fill="#fff3c9" />
      <path d="M8 44h24v3H8z" fill="#a8461c" />
    </svg>
  );
}

type RisingProps = {
  size: number;
  style: CSSProperties;
  className?: string;
  onGone?: () => void;
};

function Rising({ size, style, className, onGone }: RisingProps) {
  return (
    <span
      className={cn("lantern absolute", className)}
      style={{ width: size, ...style }}
      onAnimationEnd={(event) => event.target === event.currentTarget && onGone?.()}
    >
      <span className="lantern-sway block">
        <PaperLantern />
      </span>
    </span>
  );
}

/** Lanterns that keep rising while it is night. The numbers only spread them out. */
const nightSky = Array.from({ length: 26 }, (_, index) => ({
  size: 14 + ((index * 17) % 38),
  style: {
    "--place": (index * 41 + 6) % 98,
    bottom: "15rem",
    animationDelay: `${index * 0.4}s`,
    animationDuration: `${13 + ((index * 5) % 9)}s`,
    animationIterationCount: "infinite",
    "--rest": `-${(index * 53) % 340}px`,
  } as CSSProperties,
}));

type Props = {
  night: boolean;
  released: Lantern[];
  onGone: (id: number) => void;
};

export function Lanterns({ night, released, onGone }: Props) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {night && (
        <div className="night-sky absolute inset-0">
          {nightSky.map((lantern, index) => (
            <Rising key={index} className="night-lantern" {...lantern} />
          ))}
        </div>
      )}
      {released.map(({ id, x, y, size }) => (
        <Rising
          key={id}
          size={size}
          style={{ left: x - size / 2, top: y - size / 2, animationDuration: "11s" }}
          onGone={() => onGone(id)}
        />
      ))}
    </div>
  );
}
