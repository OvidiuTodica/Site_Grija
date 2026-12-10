import { HeartPulse, Menu, Phone, Mail } from "lucide-react";
import { placeholder } from "@/content/placeholder";

export function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 font-bold text-[var(--c-primary-dark)]">
      <span className="grid size-10 place-items-center rounded-full bg-[var(--c-primary)] text-white">
        <HeartPulse className="size-5" aria-hidden />
      </span>
      <span className="leading-tight">{placeholder.brand}</span>
    </a>
  );
}

export function Header() {
  return (
    <>
      <div className="bg-[var(--c-primary-dark)] text-sm text-white/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-2">
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="size-4" aria-hidden /> 07xx xxx xxx
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Mail className="size-4" aria-hidden /> contact@exemplu.ro
            </span>
          </span>
          <span>Timiș, România</span>
        </div>
      </div>
      <header className="sticky top-0 z-20 border-b border-[var(--c-line)] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Logo />
          <nav aria-label="Meniu principal" className="hidden lg:block">
            <ul className="flex gap-7 font-medium">
              {placeholder.nav.map((l) => (
                <li key={l.href}>
                  <a className="hover:text-[var(--c-primary)]" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#implica-te" className="btn btn-primary">
              Donează
            </a>
            <details className="relative lg:hidden">
              <summary
                className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-[var(--c-line)]"
                aria-label="Deschide meniul"
              >
                <Menu className="size-5" aria-hidden />
              </summary>
              <ul className="absolute right-0 mt-2 w-56 rounded-xl border border-[var(--c-line)] bg-white p-2 shadow-lg">
                {placeholder.nav.map((l) => (
                  <li key={l.href}>
                    <a className="block rounded-lg px-3 py-2 hover:bg-[var(--c-bg-alt)]" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}
