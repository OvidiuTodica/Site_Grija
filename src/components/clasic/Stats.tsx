import { placeholder } from "@/content/placeholder";

export function Stats() {
  return (
    <section className="bg-[var(--c-primary)] text-white">
      <ul className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-center sm:grid-cols-3">
        {placeholder.stats.map((s) => (
          <li key={s.label}>
            <strong className="block font-[family-name:var(--font-clasic-head)] text-5xl font-bold">
              {s.value}
              {s.suffix}
            </strong>
            <span className="mt-1 block text-white/90">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
