"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { modules } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Modules() {
  const [activeId, setActiveId] = useState(modules[0].id);
  const active = modules.find((m) => m.id === activeId) ?? modules[0];
  const ActiveIcon = active.icon;

  return (
    <section id="modules" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            12 modules · 1 platform
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Everything you need to run the business
          </h2>
          <p className="mt-5 text-lg text-ink-600">
            Start with what you need today and switch on more as you grow. Every module shares one
            database, so data flows everywhere without re-keying.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* module picker */}
          <div
            role="tablist"
            aria-label="ERP modules"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2"
          >
            {modules.map((m) => {
              const Icon = m.icon;
              const selected = m.id === active.id;
              return (
                <button
                  key={m.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="module-panel"
                  onClick={() => setActiveId(m.id)}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm font-medium transition ${
                    selected
                      ? "border-ink-900 bg-ink-900 text-white shadow-lg"
                      : "border-ink-900/10 bg-white text-ink-800 hover:border-ink-900/25"
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                      selected ? "bg-brand-500 text-white" : "bg-brand-50 text-brand-600"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="leading-tight">{m.name}</span>
                </button>
              );
            })}
          </div>

          {/* detail panel */}
          <div
            id="module-panel"
            role="tabpanel"
            key={active.id}
            className="relative overflow-hidden rounded-3xl bg-ink-950 p-6 text-white sm:p-10 lg:col-span-7"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500">
                  <ActiveIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold">{active.name}</h3>
                  <p className="text-sm text-brand-300">{active.tagline}</p>
                </div>
              </div>

              <p className="mt-6 leading-relaxed text-ink-300">{active.description}</p>

              <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                {active.metrics.map((x) => (
                  <div
                    key={x.label}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:p-4"
                  >
                    <p className="text-[11px] text-ink-400 sm:text-xs">{x.label}</p>
                    <p className="mt-1 font-display text-lg font-bold sm:text-2xl">{x.value}</p>
                    <p className="text-[11px] font-medium text-signal-400 sm:text-xs">{x.trend}</p>
                  </div>
                ))}
              </div>

              <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {active.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
