import InquiryForm from "../components/InquiryForm.jsx";
import { CONTACT, SHOWS, SHOW_CATALOG } from "../data.js";

const FIELDS = [
  { name: "Firma", label: "Firma", autoComplete: "organization" },
  { name: "Vorname", label: "Vorname", required: true, autoComplete: "given-name", half: true },
  { name: "Nachname", label: "Nachname", required: true, autoComplete: "family-name", half: true },
  { name: "E-Mail", label: "E-Mail", type: "email", required: true, autoComplete: "email", half: true },
  { name: "Telefon", label: "Telefon", type: "tel", autoComplete: "tel", half: true },
  { name: "Nachricht", label: "Nachricht", rows: 4, placeholder: "Art des Events, Datum, Ort, erwartete Gäste …" },
];

export default function Shows() {
  return (
    <section className="section section--alt" id="shows" aria-labelledby="shows-title">
      <div className="wrap">
        <header className="section__head reveal">
          <p className="eyebrow">Shows &amp; Workshops</p>
          <h2 id="shows-title">Kraft, die man sehen muss.</h2>
          <p className="lead">
            Unsere Athlet*innen bringen Calisthenics auf die Bühne – maßgeschneidert für dein Event, mit Show,
            Challenge oder Mitmach-Workshop.
          </p>
        </header>

        <div className="shows">
          {SHOWS.map((s) => (
            <article className="show reveal" key={s.title}>
              <img src={`/assets/img/${s.img}-sm.webp`} alt={s.alt} loading="lazy" width="900" height="675" />
              <div className="show__body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="booking">
          <div className="booking__text reveal">
            <h3>Show anfragen</h3>
            <p>Erzähl uns von deinem Event – Datum, Ort, Publikum. Wir melden uns mit einem passenden Konzept.</p>
            <a className="btn btn--ghost" href={SHOW_CATALOG} download>Showkatalog 2025 (PDF)</a>
          </div>
          <InquiryForm to={CONTACT.office} subject="Show-Anfrage" title="Show-Anfrage" hideTitle fields={FIELDS} />
        </div>
      </div>
    </section>
  );
}
