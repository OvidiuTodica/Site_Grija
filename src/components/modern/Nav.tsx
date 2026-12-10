import { placeholder } from "@/content/placeholder";

export function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="wrap flex items-center justify-between gap-6 py-5">
        <a href="#" className="flex items-center gap-2.5 text-[1.05rem] font-medium tracking-tight">
          <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
            <circle cx="16" cy="16" r="15" fill="var(--m-ink)" />
            <path d="M6 17h5l2-5 3 9 2.5-6H26" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {placeholder.brand}
        </a>
        <nav aria-label="Meniu principal" className="hidden lg:block">
          <ul className="flex gap-8 text-[0.95rem]">
            {placeholder.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw py-1">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#implica-te" className="btn btn-solid !min-h-11 !px-5 text-[0.95rem]">
            Donează
          </a>
          <details data-test="mobile-menu" className="relative lg:hidden">
            <summary className="btn btn-ghost !min-h-11 !px-4 cursor-pointer list-none text-[0.95rem]">Meniu</summary>
            <nav aria-label="Meniu mobil">
              <ul className="absolute right-0 mt-2 w-60 rounded-2xl border border-[var(--m-line)] bg-[var(--m-bg)] p-2 shadow-lg">
                {placeholder.nav.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="flex min-h-11 items-center rounded-xl px-4 hover:bg-[var(--m-surface)]">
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
