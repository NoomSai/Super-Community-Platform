import { useRef, useState, type MouseEvent } from "react";

import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Lanterns, type Lantern } from "@/components/Lanterns";
import { SongthaewButton } from "@/components/Songthaew";
import { ThaPhaeScene } from "@/components/ThaPhaeScene";
import { Button, buttonClass } from "@/components/ui/button";
import type { Community } from "@/lib/api";
import type { Copy, Language } from "@/lib/copy";

type Props = {
  text: Copy;
  communities: Community[];
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Hero({ text, communities, language, onLanguageChange }: Props) {
  const [night, setNight] = useState(false);
  const [released, setReleased] = useState<Lantern[]>([]);
  const nextId = useRef(0);

  /** Pressing anywhere on the picture lets go of one more lantern. */
  function release(event: MouseEvent<HTMLElement>) {
    if ((event.target as Element).closest("a, button")) return;
    const box = event.currentTarget.getBoundingClientRect();
    const id = nextId.current++;
    const lantern = {
      id,
      x: event.clientX - box.left,
      y: event.clientY - box.top,
      size: 30 + ((id * 13) % 22),
    };
    setReleased((current) => [...current.slice(-19), lantern]);
  }

  return (
    <header
      onClick={release}
      data-night={night || undefined}
      className="group/hero relative isolate flex min-h-[46rem] flex-col overflow-hidden bg-[#f7a63b] text-foreground transition-colors duration-1000 select-none data-night:bg-[#22102f] data-night:text-[#fff1d8] md:min-h-[clamp(42rem,calc(100svh-5rem),54rem)]"
    >
      <ThaPhaeScene communities={communities} />
      <Lanterns
        night={night}
        released={released}
        onGone={(id) => setReleased((current) => current.filter((lantern) => lantern.id !== id))}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5">
        <div className="flex items-center justify-between gap-4 py-5">
          <p className="font-semibold">Super Community Platform</p>
          <LanguageSwitch current={language} onChange={onLanguageChange} />
        </div>
        <h1 className="mt-6 font-display text-[3.4rem] leading-[1.2] sm:text-7xl sm:leading-[1.2] md:mt-10 lg:text-[5.5rem] lg:leading-[1.15]">
          {/* Browsers can break a line inside a Thai word, so each phrase stays in one piece */}
          {text.heading.map((phrase) => (
            <span key={phrase} className="block whitespace-nowrap">
              {phrase}
            </span>
          ))}
        </h1>
        <p className="mt-4 max-w-[25rem] text-lg leading-relaxed text-pretty">{text.intro}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#communities" className={buttonClass("default", "lg")}>
            {text.browse}
          </a>
          <Button
            size="lg"
            onClick={() => setNight(!night)}
            className="bg-foreground text-[#ffd98a] hover:bg-foreground/88 group-data-night/hero:bg-[#ffc062] group-data-night/hero:text-foreground group-data-night/hero:hover:bg-[#ffd08a]"
          >
            {night ? text.backToEvening : text.releaseLanterns}
          </Button>
        </div>
      </div>

      <div className="road absolute inset-x-0 bottom-0 h-14" />
      <div className="absolute bottom-3 left-[3%] w-38 motion-safe:animate-drive-in md:left-[22%] md:w-72">
        <SongthaewButton talkative />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-[14%] left-[95%] h-[42%] w-[90%] bg-linear-to-r from-[#ffe6a3]/70 to-transparent opacity-0 transition-opacity duration-1000 [clip-path:polygon(0_38%,100%_0,100%_100%,0_58%)] group-data-night/hero:opacity-100"
        />
      </div>
    </header>
  );
}
