import { modules } from "@/lib/data";
import { LogoMark } from "./Logo";

const bars = [42, 55, 48, 62, 58, 71, 66, 79, 74, 88, 83, 96];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

const kpis = [
  { label: "Revenue (MTD)", value: "$842,310", trend: "+12.4%" },
  { label: "Open orders", value: "1,284", trend: "+6.1%" },
  { label: "Stock value", value: "$2.31M", trend: "-2.3%" },
  { label: "On-time delivery", value: "97.3%", trend: "+1.8%" },
];

const activity = [
  { tag: "Sales", text: "SO-20481 approved · $14,250", tone: "bg-brand-500" },
  { tag: "Stock", text: "Reorder raised for SKU HX-220", tone: "bg-signal-500" },
  { tag: "Fleet", text: "Truck T-12 delivered 18 drops", tone: "bg-sky-400" },
  { tag: "AP", text: "42 supplier bills auto-matched", tone: "bg-violet-400" },
];

export function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/50 ring-1 ring-white/5">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-ink-950/60 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <div className="ml-4 hidden h-6 flex-1 max-w-xs items-center rounded-md bg-white/5 px-3 text-[11px] text-ink-400 sm:flex">
          app.clutcherp.com/dashboard
        </div>
      </div>

      <div className="flex">
        {/* sidebar */}
        <aside className="hidden w-14 shrink-0 flex-col items-center gap-3 border-r border-white/10 py-4 sm:flex">
          <LogoMark className="h-7 w-7" />
          <div className="my-1 h-px w-6 bg-white/10" />
          {modules.slice(0, 8).map((m, i) => {
            const Icon = m.icon;
            return (
              <span
                key={m.id}
                className={`grid h-8 w-8 place-items-center rounded-lg ${
                  i === 0 ? "bg-brand-500/15 text-brand-400" : "text-ink-400"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
            );
          })}
        </aside>

        {/* main */}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink-400">Overview</p>
              <p className="font-display text-lg font-semibold text-white">Good morning, Alex</p>
            </div>
            <span className="hidden rounded-full bg-white/5 px-3 py-1 text-[11px] text-ink-300 sm:inline">
              All entities · FY27
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {kpis.map((k) => (
              <div key={k.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="truncate text-[11px] text-ink-400">{k.label}</p>
                <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                  {k.value}
                </p>
                <p
                  className={`text-[11px] font-medium ${
                    k.trend.startsWith("-") ? "text-rose-400" : "text-signal-400"
                  }`}
                >
                  {k.trend}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-ink-300">Revenue vs. target</p>
                <p className="text-[11px] text-ink-400">Last 12 months</p>
              </div>
              <div className="mt-4 flex h-32 items-end gap-1.5">
                {bars.map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                    <div
                      className={`animate-grow w-full rounded-t-[3px] ${
                        i === bars.length - 1 ? "bg-brand-500" : "bg-brand-500/35"
                      }`}
                      style={{ height: `${h}%`, animationDelay: `${300 + i * 60}ms` }}
                    />
                    <span className="text-[9px] text-ink-400">{months[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-2">
              <p className="text-xs font-medium text-ink-300">Live activity</p>
              <ul className="mt-3 space-y-2.5">
                {activity.map((a) => (
                  <li key={a.text} className="flex items-center gap-2.5">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${a.tone}`} />
                    <span className="w-10 shrink-0 text-[10px] font-semibold uppercase tracking-wide text-ink-400">
                      {a.tag}
                    </span>
                    <span className="truncate text-[11px] text-ink-300">{a.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
