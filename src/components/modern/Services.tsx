import { placeholder } from "@/content/placeholder";

export function Services() {
  return (
    <section id="ce-facem" className="screen" aria-labelledby="ce-facem-title">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <p className="kicker">Ce facem</p>
            <h2 id="ce-facem-title" className="mt-4">
              Titlu secțiune servicii
            </h2>
            <p className="lead mt-6">Un paragraf scurt care leagă serviciile între ele. Text provizoriu.</p>
          </div>
          <div className="ph aspect-[4/3] rounded-[20px]">Foto</div>
        </div>
        <ol className="self-center border-t border-[var(--m-line)]">
          {placeholder.services.map((s, i) => (
            <li
              key={s.title}
              className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-[var(--m-line)] py-7 transition-colors hover:bg-[var(--m-surface)] sm:grid-cols-[4rem_1fr] sm:px-3"
            >
              <span className="pt-1 text-sm tabular-nums text-[var(--m-accent)]">0{i + 1}</span>
              <div>
                <h3 className="text-[clamp(1.5rem,2.2vw,2rem)] transition-transform duration-300 group-hover:translate-x-1">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-md text-[var(--m-muted)]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
