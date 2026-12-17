import { Database, Rocket, Settings2 } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  {
    icon: Database,
    title: "Bring your data",
    body: "We migrate customers, suppliers, products, open balances and history from your spreadsheets, accounting package or legacy system.",
  },
  {
    icon: Settings2,
    title: "Configure your way",
    body: "Switch on the modules you need, set up approval rules, document templates and roles, with our onboarding team alongside you.",
  },
  {
    icon: Rocket,
    title: "Go live & grow",
    body: "Train your team, go live in weeks, and add modules, entities and users whenever you are ready. No re-implementation.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-16 relative overflow-hidden bg-ink-950 py-24 text-white sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Live in weeks, not years
          </h2>
          <p className="mt-5 text-lg text-ink-300">
            ERP projects have a reputation. We built ClutchERP so you can skip the multi-year
            rollout.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 120}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-5xl font-bold text-white/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-300">{s.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
