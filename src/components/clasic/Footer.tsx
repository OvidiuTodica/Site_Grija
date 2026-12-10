import { Mail, MapPin, Phone } from "lucide-react";
import { placeholder } from "@/content/placeholder";

export function Footer() {
  return (
    <footer id="contact" className="bg-[var(--c-primary-dark)] text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-bold text-white">{placeholder.brand}</p>
          <p className="mt-3 text-base">Două rânduri despre asociație. Text provizoriu.</p>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Linkuri</h2>
          <ul className="space-y-2 text-base">
            {placeholder.nav.map((l) => (
              <li key={l.href}>
                <a className="hover:text-white hover:underline" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Contact</h2>
          <ul className="space-y-2 text-base">
            <li className="flex items-center gap-2"><Phone className="size-4" aria-hidden /> 07xx xxx xxx</li>
            <li className="flex items-center gap-2"><Mail className="size-4" aria-hidden /> contact@exemplu.ro</li>
            <li className="flex items-center gap-2"><MapPin className="size-4" aria-hidden /> Localitate, Timiș</li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Date asociație</h2>
          <p className="text-base">CIF: 00000000<br />IBAN: RO00 XXXX 0000 0000 0000 0000</p>
        </div>
      </div>
      <p className="border-t border-white/15 px-5 py-5 text-center text-sm">
        © {placeholder.brand}. Toate drepturile rezervate.
      </p>
    </footer>
  );
}
