import { integrations } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Integrations() {
  const row = [...integrations, ...integrations];
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Plays nicely with the tools you already use
          </h2>
          <p className="mt-3 text-ink-600">
            Pre-built connectors, plus an open API and webhooks for everything else.
          </p>
        </Reveal>
      </div>

      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="animate-marquee flex w-max gap-4">
          {row.map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= integrations.length}
              className="whitespace-nowrap rounded-full border border-ink-900/10 bg-white px-6 py-3 font-display text-sm font-semibold text-ink-700"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
