import { CopyButton } from "./ui";
import { F230Frame } from "./F230Frame";
import { faq230, groupIban, org, tel } from "./data";

/** Content of the Formular 230 page; each design styles it under its own root class. */
export function Formular230() {
  return (
    <>
      <section className="f-hero" data-f-hero>
        <div className="f-wrap">
          <p className="f-kicker">Formularul 230 · redirecționează 3,5%</p>
          <h1 className="f-title">
            Dă <em>3,5%</em> din impozit satelor din Timiș.
          </h1>
          <p className="f-lead">
            Nu te costă nimic. Impozitul l-ai plătit deja; tu alegi doar ca o parte din el să ajungă la noi, nu înapoi
            la buget.
          </p>
          <p className="f-deadline">
            <span>Termen</span> {org.deadline230}, pentru veniturile din 2026
          </p>
          <div className="f-actions">
            <a className="f-btn" href="#online">
              Completează online
            </a>
            <a className="f-btn f-btn-ghost" href="#date">
              Copiază datele noastre
            </a>
          </div>
        </div>
      </section>

      <section className="f-facts" aria-label="Pe scurt">
        <div className="f-wrap f-facts-in">
          <div data-pop>
            <strong>3,5%</strong>
            <span>din impozitul pe venit merge unde alegi tu</span>
          </div>
          <div data-pop>
            <strong>0 lei</strong>
            <span>în plus din buzunarul tău</span>
          </div>
          <div data-pop>
            <strong>2 ani</strong>
            <span>valabil, dacă bifezi opțiunea pe formular</span>
          </div>
        </div>
      </section>

      <section id="online" className="f-online">
        <div className="f-wrap">
          <div className="f-online-head">
            <div>
              <h2 className="f-h2">Completează și semnează online</h2>
              <p className="f-muted">
                Scrii datele tale, semnezi cu degetul sau cu mouse-ul și apeși „Trimite”. Formularul ajunge la noi, iar
                noi îl depunem la ANAF. Durează cam trei minute.
              </p>
            </div>
            <a className="f-btn f-online-open" href={org.f230Url} target="_blank" rel="noreferrer">
              Deschide formularul pe tot ecranul
            </a>
          </div>
          <F230Frame src={org.f230Url} />
        </div>
      </section>

      <section id="cum" className="f-ways">
        <div className="f-wrap">
          <h2 className="f-h2">Sau depune-l altfel</h2>
          <ol className="f-ways-list">
            <li data-pop>
              <span className="f-num">1</span>
              <h3>Online, din contul ANAF</h3>
              <p>
                Intri în Spațiul Privat Virtual (SPV), alegi Formularul 230, scrii CIF-ul și IBAN-ul nostru și îl trimiți.
                Câteva minute, de pe telefon.
              </p>
              <a href="https://www.anaf.ro/" target="_blank" rel="noreferrer">
                Deschide anaf.ro
              </a>
            </li>
            <li data-pop>
              <span className="f-num">2</span>
              <h3>Pe hârtie, prin noi</h3>
              <p>Completezi formularul, îl semnezi și ni-l dai nouă. Îl depunem noi la ANAF, tu nu mai alergi nicăieri.</p>
              <a href={tel(org.phones[0])}>Sună-ne: {org.phones[0]}</a>
            </li>
            <li data-pop>
              <span className="f-num">3</span>
              <h3>La ANAF sau prin poștă</h3>
              <p>
                Îl duci la administrația financiară de care aparții sau îl trimiți prin poștă, cu confirmare de primire.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section id="date" className="f-data">
        <div className="f-wrap f-data-in">
          <div>
            <h2 className="f-h2">Datele de trecut pe formular</h2>
            <p className="f-muted">
              Secțiunea II a formularului: bifezi „susținerea unei entități nonprofit”, apoi copiezi datele de mai jos.
              Suma: 3,5%.
            </p>
          </div>
          <dl className="f-fields">
            <div data-pop>
              <dt>Denumire entitate nonprofit</dt>
              <dd>{org.name}</dd>
              <CopyButton value={org.name} />
            </div>
            <div data-pop>
              <dt>Cod de identificare fiscală</dt>
              <dd>{org.cif}</dd>
              <CopyButton value={org.cif} />
            </div>
            <div data-pop>
              <dt>Cont bancar (IBAN)</dt>
              <dd>{groupIban(org.ibanRon)}</dd>
              <CopyButton value={org.ibanRon} />
            </div>
          </dl>
        </div>
      </section>

      <section className="f-sheet-sec" aria-label="Unde scrii pe formular">
        <div className="f-wrap f-sheet-in">
          <div>
            <h2 className="f-h2">Unde scrii pe formular</h2>
            <p className="f-muted">Patru locuri, atât. Restul sunt datele tale: nume, CNP, adresă și semnătura.</p>
          </div>
          <div className="f-sheet" aria-hidden="true">
            <p className="f-sheet-head">Cerere privind destinația sumei reprezentând până la 3,5% din impozitul anual</p>
            <div className="f-sheet-block">
              <p>I. Date de identificare a contribuabilului</p>
              <i />
              <i />
              <i className="short" />
            </div>
            <div className="f-sheet-block">
              <p>II. Destinația sumei</p>
              <div className="f-sheet-row" data-pin="1">
                <b className="tick">✓</b> Susținerea unei entități nonprofit
              </div>
              <div className="f-sheet-row" data-pin="2">
                <b className="tick">✓</b> Pentru o perioadă de 2 ani
              </div>
              <div className="f-sheet-row" data-pin="3">
                <span>Denumire · CIF</span> {org.short} · {org.cif}
              </div>
              <div className="f-sheet-row" data-pin="4">
                <span>IBAN · Suma</span> {groupIban(org.ibanRon)} · 3,5%
              </div>
            </div>
            <div className="f-sheet-sign">Semnătura</div>
          </div>
        </div>
      </section>

      <section className="f-faq">
        <div className="f-wrap">
          <h2 className="f-h2">Întrebări despre Formularul 230</h2>
          <div className="f-faq-list">
            {faq230.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
