import { copy, type Language } from "@/lib/copy";
import { cn } from "@/lib/utils";

type Props = { current: Language; onChange: (language: Language) => void };

/** One button for each language in lib/copy.ts. */
export function LanguageSwitch({ current, onChange }: Props) {
  return (
    <div role="group" aria-label="ภาษา / Language" className="-mx-3 flex shrink-0 gap-1 sm:mx-0">
      {(Object.keys(copy) as Language[]).map((language) => (
        <button
          key={language}
          type="button"
          lang={copy[language].lang}
          aria-pressed={language === current}
          onClick={() => onChange(language)}
          className={cn(
            "h-11 cursor-pointer rounded-md px-3 whitespace-nowrap text-muted-foreground hover:text-foreground",
            "focus-visible:outline-2 focus-visible:outline-ring",
            language === current && "bg-muted font-semibold text-foreground",
          )}
        >
          {copy[language].label}
        </button>
      ))}
    </div>
  );
}
