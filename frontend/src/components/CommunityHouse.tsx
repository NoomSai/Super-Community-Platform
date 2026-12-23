import { useId } from "react";

import type { Community } from "@/lib/api";
import { themeColor } from "@/lib/themes";

/** One side of the kalae, the crossed and carved boards on the roof of a northern Thai house. */
function Kalae({ color }: { color: string }) {
  return (
    <>
      <path
        d="M186 96 207 50C211 38 222 32 226 20 228 13 227 7 223 1 238 5 247 18 243 33 239 46 228 52 224 63L212 100Z"
        fill={color}
        stroke="#4a2015"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M203 86 215 55C219 45 230 40 233 27M212 64l10 2M216 52l10 4M222 43l9 5M228 34l9 3"
        fill="none"
        className="stroke-gold"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </>
  );
}

type Props = { community: Community; districtLabel: string };

export function CommunityHouse({ community, districtLabel }: Props) {
  const clip = useId();
  const color = themeColor(community.theme);
  return (
    <article lang="th">
      <svg viewBox="0 0 400 420" aria-hidden className="block w-full">
        <clipPath id={clip}>
          <path d="M200 92 360 214V372H40V214Z" />
        </clipPath>
        <path d="M66 380h16v34H66zM192 380h16v34h-16zM318 380h16v34h-16z" fill="#4a2015" />
        <g clipPath={`url(#${clip})`}>
          {/* A community without a cover picture gets a patterned wall in its own colour */}
          <path d="M40 86h320v290H40z" fill={color} />
          <image
            href={community.coverUrl ?? "/art/wall.svg"}
            x="40"
            y="86"
            width="320"
            height="290"
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
        <path d="M36 200h10v176H36zM354 200h10v176h-10z" fill="#5f2c1b" />
        <path d="M18 370h364v14H18z" fill="#7a3d22" />
        <path d="M18 370h364v4H18z" fill="#a65a31" />
        <g transform="matrix(-1 0 0 1 400 0)">
          <Kalae color={color} />
        </g>
        <Kalae color={color} />
        <path d="M200 76 396 226l-12 18L200 104 16 244 4 226Z" fill={color} />
        <path d="M200 88 390 235l-6 9L200 104 16 244l-6-9Z" fill="#2b0d12" opacity=".35" />
        <path d="M16 238 200 97l184 141" fill="none" className="stroke-gold" strokeWidth="2.5" />
      </svg>
      <h3 className="mt-3 font-display text-2xl leading-snug sm:text-3xl">{community.name}</h3>
      <p className="mt-1 font-semibold" style={{ color }}>
        {community.knownFor}
      </p>
      {community.district && (
        <p className="text-sm text-muted-foreground">
          {districtLabel}
          {community.district}
        </p>
      )}
      <p className="mt-2 leading-relaxed text-pretty text-muted-foreground max-sm:hidden sm:line-clamp-4">
        {community.description}
      </p>
    </article>
  );
}
