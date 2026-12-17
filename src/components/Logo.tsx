export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" className="fill-brand-500" />
      <circle cx="16" cy="16" r="9" fill="none" stroke="white" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="3" fill="white" />
      <path
        d="M16 7v4M16 21v4M7 16h4M21 16h4"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          dark ? "text-white" : "text-ink-900"
        }`}
      >
        Clutch<span className="text-brand-500">ERP</span>
      </span>
    </span>
  );
}
