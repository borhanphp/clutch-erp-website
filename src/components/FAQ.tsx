import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import { Reveal } from "./Reveal";

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mt-4 text-ink-600">
            Can&apos;t find what you&apos;re looking for?{" "}
            <a href="#demo" className="font-semibold text-brand-600 hover:underline">
              Talk to our team
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-2">
          <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-brand-500 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 pr-10 leading-relaxed text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
