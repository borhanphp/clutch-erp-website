"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { plans } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">Pricing</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Simple, per-user pricing
          </h2>
          <p className="mt-5 text-lg text-ink-600">
            No implementation surprises. No per-module fees on Growth.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-ink-900/10 bg-paper p-1 text-sm font-semibold">
            {[
              { label: "Monthly", value: false },
              { label: "Annual · save 20%", value: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                onClick={() => setAnnual(o.value)}
                aria-pressed={annual === o.value}
                className={`rounded-full px-5 py-2 transition ${
                  annual === o.value ? "bg-ink-900 text-white shadow" : "text-ink-600"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price =
              p.monthly === null ? null : annual ? Math.round(p.monthly * 0.8) : p.monthly;
            return (
              <Reveal key={p.name} delay={i * 100}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-8 ${
                    p.featured
                      ? "bg-ink-950 text-white shadow-2xl shadow-ink-900/30 ring-2 ring-brand-500"
                      : "border border-ink-900/10 bg-paper"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-xl font-bold">{p.name}</h3>
                  <p className={`mt-2 text-sm ${p.featured ? "text-ink-300" : "text-ink-600"}`}>
                    {p.blurb}
                  </p>
                  <div className="mt-6 flex items-baseline gap-1.5">
                    {price === null ? (
                      <span className="font-display text-4xl font-bold">Custom</span>
                    ) : (
                      <>
                        <span className="font-display text-5xl font-bold">${price}</span>
                        <span
                          className={`text-sm ${p.featured ? "text-ink-300" : "text-ink-600"}`}
                        >
                          / user / month
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 h-5 text-xs text-ink-400">
                    {price !== null && (annual ? "billed annually" : "billed monthly")}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            p.featured ? "text-signal-400" : "text-brand-500"
                          }`}
                        />
                        <span className={p.featured ? "text-ink-300" : "text-ink-700"}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#demo"
                    className={`mt-8 block rounded-full px-6 py-3 text-center text-sm font-semibold transition ${
                      p.featured
                        ? "bg-brand-500 text-white hover:bg-brand-600"
                        : "bg-ink-900 text-white hover:bg-ink-800"
                    }`}
                  >
                    {p.cta}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
