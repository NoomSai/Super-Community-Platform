import { useState } from "react";

import { LanguageSwitch } from "@/components/LanguageSwitch";
import { SystemStatus } from "@/components/SystemStatus";
import { copy, type Language } from "@/lib/copy";

/** There are no communities to show yet, so the page shows whether each part of the system works. */
export function HomePage() {
  const [language, setLanguage] = useState<Language>("thai");
  const text = copy[language];

  return (
    <div lang={text.lang} className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
        <p className="font-semibold">Super Community Platform</p>
        <LanguageSwitch current={language} onChange={setLanguage} />
      </header>
      <main className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-12 px-5 py-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h1 className="text-4xl leading-snug font-semibold sm:text-5xl sm:leading-snug">
            {/* Browsers can break a line inside a Thai word, so each phrase stays in one piece */}
            {text.heading.map((phrase) => (
              <span key={phrase} className="block whitespace-nowrap">
                {phrase}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-pretty">{text.intro}</p>
        </div>
        <SystemStatus text={text} />
      </main>
      <footer className="mx-auto w-full max-w-6xl px-5 py-6 text-sm text-muted-foreground">
        {text.team}
      </footer>
    </div>
  );
}
