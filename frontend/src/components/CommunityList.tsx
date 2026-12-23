import { useRef, useState } from "react";

import { CommunityHouse } from "@/components/CommunityHouse";
import { Button } from "@/components/ui/button";
import type { Community } from "@/lib/api";
import type { Copy } from "@/lib/copy";
import { cn } from "@/lib/utils";

function matches(community: Community, query: string) {
  const { name, district, knownFor, description } = community;
  return [name, district, knownFor, description].join(" ").toLowerCase().includes(query);
}

/** Every community that the API returns. Nothing here depends on how many there are or who they are. */
export function CommunityList({ communities, text }: { communities: Community[]; text: Copy }) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);

  const shown = communities.filter((community) => matches(community, query.trim().toLowerCase()));

  /** The red truck takes you to a community that it did not pick last time. */
  function surprise() {
    const others = shown.filter(({ id }) => id !== picked);
    const next = others[Math.floor(Math.random() * others.length)];
    if (!next) return;
    setPicked(next.id);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.current
      ?.querySelector(`[data-id="${next.id}"]`)
      ?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  }

  if (communities.length === 0) {
    return <p>{text.empty}</p>;
  }
  return (
    <>
      <p className="text-lg">{text.count(communities.length)}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={text.search}
          aria-label={text.search}
          className="h-12 w-full rounded-md border-2 border-input bg-card px-4 placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none sm:w-96"
        />
        <Button size="lg" onClick={surprise} disabled={shown.length === 0}>
          {text.surprise}
        </Button>
      </div>
      {shown.length === 0 && (
        <p role="status" className="mt-10">
          {text.noMatch}
        </p>
      )}
      <ul
        ref={list}
        className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4"
      >
        {shown.map((community) => (
          <li
            key={community.id}
            data-id={community.id}
            className={cn(picked === community.id && "picked")}
          >
            <CommunityHouse community={community} districtLabel={text.district} />
          </li>
        ))}
      </ul>
    </>
  );
}
