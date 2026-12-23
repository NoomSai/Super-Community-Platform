import { useEffect, useState } from "react";

import { BookingSteps } from "@/components/BookingSteps";
import { CommunityList } from "@/components/CommunityList";
import { Hero } from "@/components/Hero";
import { ScrollRoad } from "@/components/ScrollRoad";
import { getCommunities, type Community } from "@/lib/api";
import { copy, type Copy, type Language } from "@/lib/copy";

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; communities: Community[] };

export function HomePage() {
  const [state, setState] = useState<State>({ status: "loading" });
  const [language, setLanguage] = useState<Language>("thai");
  const text = copy[language];

  useEffect(() => {
    const request = new AbortController();
    getCommunities(request.signal)
      .then((communities) => setState({ status: "ready", communities }))
      .catch((error: unknown) => {
        if (request.signal.aborted) return;
        console.error(error);
        setState({ status: "error" });
      });
    return () => request.abort();
  }, []);

  return (
    <div lang={text.lang}>
      <Hero
        text={text}
        communities={state.status === "ready" ? state.communities : []}
        language={language}
        onLanguageChange={setLanguage}
      />
      {/* Woven hem in the style of Mae Chaem tin chok */}
      <div className="h-24 bg-[url(/art/tin-chok.svg)] bg-size-[auto_100%] bg-repeat-x md:h-32" />
      <main>
        <section id="communities" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h2 className="font-display text-4xl leading-snug md:text-5xl">{text.listHeading}</h2>
          <div className="mt-3 min-h-96">
            <Communities state={state} text={text} />
          </div>
        </section>
        <BookingSteps text={text} />
      </main>
      <footer className="bg-foreground pb-16 text-background">
        <div className="mx-auto max-w-6xl px-5 py-10 text-sm leading-relaxed">
          <p className="text-base font-semibold">Super Community Platform</p>
          <p className="mt-2">{text.trialNotice}</p>
          <p>{text.team}</p>
        </div>
      </footer>
      <ScrollRoad />
    </div>
  );
}

function Communities({ state, text }: { state: State; text: Copy }) {
  if (state.status === "loading") {
    return <p role="status">{text.loading}</p>;
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="text-destructive">
        {text.loadFailed}
      </p>
    );
  }
  return <CommunityList communities={state.communities} text={text} />;
}
