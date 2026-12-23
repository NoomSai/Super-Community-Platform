import type { Community } from "@/lib/api";
import { themeColor } from "@/lib/themes";

/** Tha Phae Gate at the end of the day, with the sun going down behind Doi Suthep.
    The drawing is 3200 x 640 and stays centred on the gate, so any screen width works. */
const banners = [
  { x: 1540, top: 236, height: 250, color: "red", delay: "0s" },
  { x: 2004, top: 214, height: 270, color: "white", delay: "-1.7s" },
  { x: 2390, top: 250, height: 240, color: "green", delay: "-3.1s" },
];

/** Places on the hills for one small house per community, nearest to the middle first. */
const plots = [
  [1956, 386], [2290, 346], [1700, 414], [2376, 386], [1862, 398], [2216, 372], [1610, 440], [2322, 410],
  [1786, 418], [2440, 384], [1330, 462], [1200, 464], [2560, 386], [1080, 444], [2680, 400], [960, 440],
];

export function ThaPhaeScene({ communities }: { communities: Community[] }) {
  const houses = communities.slice(0, plots.length).map(({ id, theme }, index) => ({
    id,
    color: themeColor(theme),
    place: `translate(${plots[index].join(" ")})`,
  }));
  return (
    <svg
      viewBox="0 0 3200 640"
      aria-hidden
      className="pointer-events-none absolute bottom-14 left-[60%] h-[22rem] w-[110rem] max-w-none -translate-x-[60%] overflow-visible md:left-[74%] md:h-[34rem] md:w-[170rem] xl:left-[68%]"
    >
      {/* The sun by day, the full moon of Yi Peng by night */}
      <g>
        <circle cx="2110" cy="262" r="460" className="fill-[#f9b34a] transition-[fill] duration-1000 group-data-night/hero:fill-[#2d1740]" />
        <circle cx="2110" cy="262" r="300" className="fill-[#fbc25c] transition-[fill] duration-1000 group-data-night/hero:fill-[#3a1f4c]" />
        <circle cx="2110" cy="262" r="164" className="fill-[#ffe2a0] transition-[fill] duration-1000 group-data-night/hero:fill-[#fff0cf]" />
      </g>
      <g className="transition-[filter] duration-1000 group-data-night/hero:brightness-[.42] group-data-night/hero:saturate-[.8]">
        <image href="/art/doi-suthep.svg" width="3200" height="640" />
      </g>
      {/* The chedi keeps its own light at night */}
      <image href="/art/chedi.svg" x="2070" y="195" width="100" height="124" />
      <g className="transition-[filter] duration-1000 group-data-night/hero:brightness-[.42] group-data-night/hero:saturate-[.8]">
        {houses.map(({ id, color, place }) => (
          <g key={id} transform={place} className="motion-safe:animate-speak">
            <path d="M-13 0h26v-15h-26z" fill="#8a4a28" />
            <path d="M-11 0h3v6h-3zM8 0h3v6h-3z" fill="#4a2015" />
            <path d="M0-37 22-13H-22zM-5-42 1-34M5-42-1-34" fill={color} stroke={color} strokeWidth="2.5" />
            <path d="M-4-12h8v8h-8z" fill="#ffd98a" />
          </g>
        ))}
        {banners.map(({ x, top, height, color, delay }) => (
          <g key={color}>
            <path
              d={`M${x} 622V${top + 24}Q${x} ${top - 8} ${x + 40} ${top}`}
              fill="none"
              stroke="#7a4a26"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <g className="tung" style={{ animationDelay: delay }}>
              <image
                href={`/art/tung-${color}.svg`}
                x={x + 18}
                y={top - 2}
                width={(height * 56) / 330}
                height={height}
              />
            </g>
          </g>
        ))}
        <image href="/art/tha-phae.svg" width="3200" height="640" />
      </g>
      {/* Small clay lamps along the wall, lit for Yi Peng */}
      <g className="opacity-0 transition-opacity delay-500 duration-1000 group-data-night/hero:opacity-100">
        {houses.map(({ id, place }) => (
          <g key={id} transform={place}>
            <circle cy="-8" r="20" fill="#ff9a3c" opacity=".3" />
            <path d="M-4-12h8v8h-8z" fill="#fff0c2" />
          </g>
        ))}
        <path d="M1750 526h100v96h-100z" fill="#ffb14e" opacity=".55" />
        {Array.from({ length: 40 }, (_, index) => 20 + index * 80)
          .filter((x) => x < 1610 || x > 1990)
          .map((x) => (
            <g key={x} transform={`translate(${x} 522)`}>
              <circle r="26" fill="#ff9a3c" opacity=".22" />
              <circle r="13" fill="#ffb14e" opacity=".4" />
              <path d="M0-11C7-3 6 5 0 5S-7-3 0-11z" fill="#fff0c2" />
            </g>
          ))}
      </g>
    </svg>
  );
}
