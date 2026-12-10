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
        <nav aria-label="Meniu principal" className="hidden md:block">
          <ul className="flex gap-8 text-[0.95rem]">
            {placeholder.nav.slice(0, 4).map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw py-1">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#implica-te" className="btn btn-solid !min-h-11 !px-5 text-[0.95rem]">
          Donează
        </a>
      </div>
    </header>
  );
}
