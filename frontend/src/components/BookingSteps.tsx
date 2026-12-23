import type { Copy } from "@/lib/copy";

export function BookingSteps({ text }: { text: Copy }) {
  return (
    <section className="relative isolate bg-primary text-primary-foreground">
      {/* Gold stencil on red lacquer, as on the walls of Lanna temples */}
      <div className="absolute inset-0 -z-10 bg-[url(/art/lai-kham.svg)] bg-size-[7rem] opacity-15" />
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="font-display text-4xl leading-snug md:text-5xl">{text.stepsHeading}</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {text.steps.map(({ title, text: detail }, index) => (
            <li key={index} className="flex gap-5 md:block">
              <span
                aria-hidden
                className="w-12 shrink-0 font-display text-7xl leading-none text-gold md:text-8xl"
              >
                {text.numerals[index]}
              </span>
              <div className="md:mt-4">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1 leading-relaxed">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
