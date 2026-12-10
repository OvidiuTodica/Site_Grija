import { placeholder } from "@/content/placeholder";
import { SectionTitle } from "./Services";

export function Partners() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <SectionTitle kicker="Parteneri" title="Alături de noi" />
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {placeholder.partners.map((p) => (
          <li key={p} className="ph h-24 rounded-xl">
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
