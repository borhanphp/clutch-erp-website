"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

export function DemoCTA() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire up to your CRM / email endpoint.
    setSubmitted(true);
  }

  return (
    <section id="demo" className="scroll-mt-16 px-4 pb-24 sm:px-6 sm:pb-32 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-500 px-6 py-14 text-white sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[40px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[40px] border-white/10" />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Ready to put your business in gear?
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/85">
              Book a 30-minute walkthrough tailored to your industry, or start a free 14-day trial
              with sample data.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 text-ink-900 shadow-2xl sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-signal-500" />
                <p className="mt-4 font-display text-xl font-bold">Thanks, we&apos;ll be in touch!</p>
                <p className="mt-2 text-sm text-ink-600">
                  A ClutchERP specialist will contact you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" autoComplete="name" />
                <Field label="Work email" name="email" type="email" autoComplete="email" />
                <Field label="Company" name="company" autoComplete="organization" />
                <label className="block text-sm font-medium">
                  Company size
                  <select
                    name="size"
                    className="mt-1.5 block w-full rounded-xl border border-ink-900/15 bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  >
                    <option>1–10</option>
                    <option>11–50</option>
                    <option>51–200</option>
                    <option>201–1,000</option>
                    <option>1,000+</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-ink-800 sm:col-span-2"
                >
                  Book my demo
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </button>
                <p className="text-center text-xs text-ink-400 sm:col-span-2">
                  No spam. We&apos;ll only use your details to arrange your demo.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        required
        name={name}
        type={type}
        autoComplete={autoComplete}
        className="mt-1.5 block w-full rounded-xl border border-ink-900/15 bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
      />
    </label>
  );
}
