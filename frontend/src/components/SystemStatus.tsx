import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { getCommunities, getHealth, type Health, type ServiceStatus } from "@/lib/api";
import type { Copy } from "@/lib/copy";
import { cn } from "@/lib/utils";

/** Each status has its own shape and words, so nobody has to tell green from red. */
const icons: Record<ServiceStatus, { path: string; color: string }> = {
  checking: { path: "M8 12h.01M12 12h.01M16 12h.01", color: "text-muted-foreground" },
  up: { path: "m7.5 12.5 3 3 6-6.5", color: "text-success" },
  down: { path: "m8.5 8.5 7 7m0-7-7 7", color: "text-destructive" },
  unknown: { path: "M8 12h8", color: "text-muted-foreground" },
};

type Props = { name: string; part: string; status: ServiceStatus; label: string; detail?: string };

function Service({ name, part, status, label, detail }: Props) {
  const { path, color } = icons[status];
  return (
    <li className="flex items-center justify-between gap-4 py-5">
      <div>
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-muted-foreground">
          <span lang="en">{part}</span>
          {detail && <span className="before:mx-2 before:content-['·']">{detail}</span>}
        </p>
      </div>
      <p className={cn("flex items-center gap-2 text-lg font-semibold whitespace-nowrap", color)}>
        <svg viewBox="0 0 24 24" aria-hidden className="size-7 fill-none stroke-current stroke-2">
          <circle cx="12" cy="12" r="10" />
          <path d={path} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {label}
      </p>
    </li>
  );
}

const checking: Health = { backend: "checking", database: "checking" };

export function SystemStatus({ text }: { text: Copy }) {
  const [health, setHealth] = useState(checking);
  const [communities, setCommunities] = useState<number | null>(null);
  const [checkedAt, setCheckedAt] = useState<Date | null>(null);

  async function check() {
    setHealth(checking);
    const [nextHealth, count] = await Promise.all([
      getHealth(),
      // Real rows from the database, to show that data makes the whole trip to this page
      getCommunities().then(
        (rows) => rows.length,
        () => null,
      ),
    ]);
    setHealth(nextHealth);
    setCommunities(count);
    setCheckedAt(new Date());
  }

  useEffect(() => {
    void check();
  }, []);

  const { services, statuses } = text;
  return (
    <section>
      <h2 className="text-2xl font-semibold">{text.statusHeading}</h2>
      <ul role="status" className="mt-3 divide-y border-y">
        {/* This page is the frontend: anyone who reads it has a frontend that works */}
        <Service name={services.frontend} part="Frontend" status="up" label={statuses.up} />
        <Service
          name={services.backend}
          part="Backend"
          status={health.backend}
          label={statuses[health.backend]}
        />
        <Service
          name={services.database}
          part="Database"
          status={health.database}
          label={statuses[health.database]}
          detail={
            health.database === "up" && communities !== null
              ? text.communities(communities)
              : undefined
          }
        />
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button size="lg" onClick={check} disabled={health.backend === "checking"}>
          {text.checkAgain}
        </Button>
        {checkedAt && (
          <p className="text-muted-foreground">
            {text.checkedAt(
              checkedAt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
            )}
          </p>
        )}
      </div>
    </section>
  );
}
