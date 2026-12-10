import { placeholder } from "@/content/placeholder";

export function Hero({ visual }: { visual?: React.ReactNode }) {
  const h = placeholder.hero;
  return (
    <section className="screen relative overflow-hidden" aria-labelledby="hero-title">
      <div className="wrap grid items-center gap-6 pt-8 lg:gap-10 lg:pt-16 lg:grid-cols-[1.05fr_1fr]">
        <div data-enter>
          <p className="kicker">{h.kicker}</p>
          <h1 id="hero-title" className="mt-5">
            {h.title}
          </h1>
          <p className="lead mt-7">{h.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={h.primary.href} className="btn btn-solid">
              {h.primary.label} <span className="arrow" aria-hidden>→</span>
            </a>
            <a href={h.secondary.href} className="btn btn-ghost">
              {h.secondary.label}
            </a>
          </div>
        </div>
        <div
          data-test="hero-visual"
          className="relative mx-auto aspect-square w-full max-w-[220px] sm:max-w-[400px] lg:max-w-[560px]"
        >
          {visual ?? (
            <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#d9e6e9_55%,#b9d3d7)]" />
          )}
        </div>
      </div>
    </section>
  );
}
