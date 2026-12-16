/**
 * The formular230.ro form, framed in our page on every screen.
 * Donors fill and sign it here; the platform sends the PDF to our account.
 * The note keeps a way out for browsers that block the frame's session cookie (Safari).
 */
export function F230Frame({ src }: { src: string }) {
  return (
    <>
      <div className="f-online-frame">
        <iframe
          src={src}
          title="Formularul 230 online pentru Asociația Grijă pentru Viață Timiș, pe formular230.ro"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <p className="f-online-note">
        Formularul e găzduit gratuit de formular230.ro. Dacă nu se încarcă sau nu te lasă să trimiți, deschide-l{" "}
        <a href={src} target="_blank" rel="noreferrer">
          într-o pagină nouă
        </a>
        .
      </p>
    </>
  );
}
