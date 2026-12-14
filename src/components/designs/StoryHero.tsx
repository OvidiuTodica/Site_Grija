import Image from "next/image";
import "@/components/poveste/poveste.css";
import { chapters } from "@/components/poveste/chapters";
import { StoryMotion } from "@/components/poveste/StoryMotion";

/**
 * The scroll story from /poveste, reused as-is: same film, same stills, same
 * scrub. Only the header and the closing "help" block are left out, because
 * each design brings its own. Nothing here changes the background.
 */
export function StoryHero({
  className = "",
  after,
}: {
  className?: string;
  /** optional content under a chapter's words, inside its section */
  after?: (chapter: number) => React.ReactNode;
}) {
  return (
    <div className={`poveste ${className}`} data-active="0">
      <StoryMotion />

      <div className="stage" aria-hidden="true">
        {chapters.map((c, i) => (
          <div key={c.id} className="layer" data-layer={i} style={{ "--pos": c.pos } as React.CSSProperties}>
            <Image src={c.image} alt="" fill sizes="100vw" priority={i === 0} />
          </div>
        ))}
        {/* the story film, drawn frame by frame; StoryMotion loads it only when motion is allowed */}
        <canvas className="film" />
        <div className="shade shade-l" />
        <div className="shade shade-r" />
      </div>

      <div className="story-chapters">
        {chapters.map((c, i) => (
          <section
            key={c.id}
            id={c.id}
            className="chapter"
            data-chapter={i}
            data-side={c.side}
            aria-label={c.kicker}
            // seconds of film to the next resting scene: sets how much scroll the move takes
            style={{ "--travel": i < chapters.length - 1 ? chapters[i + 1].at - c.at : 0 } as React.CSSProperties}
          >
            <div className="card" data-card>
              <p className="kicker">{c.kicker}</p>
              {i === 0 ? <h1>{c.title}</h1> : <h2>{c.title}</h2>}
              <p className="lead">{c.text}</p>
              {i === 0 && <p className="hint">Derulează ca să vezi povestea</p>}
            </div>
            {after?.(i)}
            <p className="sr-only">{c.alt}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
