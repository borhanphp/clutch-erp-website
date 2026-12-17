import { ArrowRight, Check } from "lucide-react";
import { DashboardMockup } from "./DashboardMockup";

const stats = [
  { value: "12", label: "connected modules" },
  { value: "1", label: "single source of truth" },
  { value: "99.9%", label: "uptime SLA" },
  { value: "4–8 wks", label: "typical go-live" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink-950 pt-32 text-white sm:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <a
            href="#platform"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-3 text-xs font-medium text-ink-300 transition hover:border-white/20"
          >
            <span className="rounded-full bg-brand-500 px-2 py-0.5 text-[11px] font-semibold text-white">
              New
            </span>
            Meet ClutchAI, your built-in ERP copilot
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Engage every part of your business.{" "}
            <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
              In one platform.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-300 sm:text-lg">
            ClutchERP connects finance, sales, inventory, procurement, manufacturing, people,
            projects and logistics on a single real-time platform, so every team works from the
            same numbers.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#demo"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-500/30 transition hover:bg-brand-600 sm:w-auto"
            >
              Start your free trial
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href="#modules"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5 sm:w-auto"
            >
              Explore the modules
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-400">
            {["14-day free trial", "No credit card required", "Free data migration"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-signal-400" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-16 max-w-6xl sm:mt-20">
          <div className="pointer-events-none absolute -inset-x-10 -bottom-10 top-10 rounded-[40px] bg-gradient-to-b from-brand-500/20 to-transparent blur-3xl" />
          <div className="relative">
            <DashboardMockup />
          </div>
        </div>

        <dl className="relative mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 mt-16 mb-20 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink-950 px-6 py-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-bold text-white">{s.value}</dd>
              <dd className="mt-1 text-xs text-ink-400">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
