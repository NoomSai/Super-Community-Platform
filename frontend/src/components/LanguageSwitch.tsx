import { copy, type Language } from "@/lib/copy";
import { cn } from "@/lib/utils";

type Props = { current: Language; onChange: (language: Language) => void };

/** One button for each language in lib/copy.ts. */
export function LanguageSwitch({ current, onChange }: Props) {
  return (
    <div role="group" aria-label="ภาษา / Language" className="flex shrink-0 rounded-md border-2 border-current">
      {(Object.keys(copy) as Language[]).map((language) => (
        <button
          key={language}
          type="button"
          lang={copy[language].lang}
          aria-pressed={language === current}
          onClick={() => onChange(language)}
          className={cn(
            "h-9 cursor-pointer px-2.5 text-sm font-semibold whitespace-nowrap transition-colors hover:bg-current/10 sm:px-4",
            "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current",
            language === current &&
              "bg-foreground text-[#ffd98a] hover:bg-foreground group-data-night/hero:bg-[#fff1d8] group-data-night/hero:text-foreground",
          )}
        >
          {copy[language].label}
        </button>
      ))}
    </div>
  );
}
