import { placeholder } from "@/content/placeholder";

export function Footer() {
  return (
    <footer id="contact" className="bg-[var(--m-dark)] text-white/75">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-2xl tracking-tight text-white">{placeholder.brand}</p>
          <p className="mt-3 max-w-xs">O frază despre asociație. Text provizoriu.</p>
        </div>
        <nav aria-label="Linkuri subsol">
          <ul className="space-y-2">
            {placeholder.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2">
          <li>contact@exemplu.ro</li>
          <li>Localitate, Timiș</li>
        </ul>
      </div>
      <p className="wrap border-t border-white/10 py-6 text-sm">© {placeholder.brand}</p>
    </footer>
  );
}
