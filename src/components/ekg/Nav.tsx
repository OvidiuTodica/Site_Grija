import { placeholder } from "@/content/placeholder";

export function Nav() {
  return (
    <header className="ekg-nav" data-test="ekg-nav">
      <div className="wrap bar">
        <a href="#acasa" aria-label={placeholder.brand} className="flex min-h-11 min-w-11 items-center gap-2.5 font-semibold tracking-tight">
          <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden>
            <circle cx="16" cy="16" r="15" fill="var(--e-ink)" />
            <path d="M6 17h5l2-5 3 9 2.5-6H26" fill="none" stroke="#ffd2b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span aria-hidden className="hidden whitespace-nowrap sm:inline">
            {placeholder.brand}
          </span>
        </a>
        <nav aria-label="Meniu principal" className="hidden lg:block">
          <ul className="flex gap-7 text-[0.95rem] font-medium">
            {placeholder.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-2 opacity-80 transition-opacity hover:opacity-100">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <span data-test="beat-dot" aria-hidden className="mr-1 hidden size-2.5 rounded-full bg-[#e7705e] sm:block" style={{ transform: "scale(calc(1 + var(--beat) * 0.6))" }} />
          <a href="#implica-te" className="btn btn-solid !min-h-11 !px-5 text-[0.95rem]">
            Donează
          </a>
          <details data-test="mobile-menu" className="relative lg:hidden">
            <summary className="btn btn-glass !min-h-11 !px-4 cursor-pointer list-none text-[0.95rem]">Meniu</summary>
            <nav aria-label="Meniu mobil">
              <ul className="ekg-card absolute right-0 mt-3 w-60 p-2">
                {placeholder.nav.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="flex min-h-11 items-center rounded-2xl px-4 font-medium hover:bg-white/70">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
