import { platformFeatures } from "@/lib/data";
import { Reveal } from "./Reveal";

const flow = [
  { step: "Quote", mod: "Sales" },
  { step: "Order", mod: "Sales" },
  { step: "Pick & pack", mod: "Warehouse" },
  { step: "Deliver", mod: "Logistics" },
  { step: "Invoice", mod: "Finance" },
  { step: "Get paid", mod: "Finance" },
];

export function Platform() {
  return (
    <section id="platform" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              The platform
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Connected by design, not by duct tape
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-lg text-ink-600">
              Most businesses juggle a dozen apps that never quite talk to each other. ClutchERP
              replaces them with one engine, so a sale instantly updates stock, triggers dispatch,
              raises the invoice and posts to the ledger.
            </p>
          </Reveal>
        </div>

        {/* order-to-cash flow */}
        <Reveal delay={150} className="mt-14">
          <div className="rounded-3xl border border-ink-900/10 bg-paper p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              Order-to-cash, fully automated
            </p>
            <ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {flow.map((f, i) => (
                <li
                  key={f.step}
                  className="relative rounded-2xl border border-ink-900/10 bg-white p-4"
                >
                  <span className="font-display text-xs font-bold text-brand-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 font-display font-semibold">{f.step}</p>
                  <p className="text-xs text-ink-400">{f.mod}</p>
                  {i < flow.length - 1 && (
                    <span className="absolute -right-3 top-1/2 z-10 hidden h-px w-3 bg-brand-500 lg:block" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {platformFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={(i % 3) * 80}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink-900 text-brand-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{f.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
