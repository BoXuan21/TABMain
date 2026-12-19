import InquiryForm from "../components/InquiryForm.jsx";
import { CONTACT, SHOWS, SHOW_CATALOG } from "../data.js";

const FIELDS = [
  { name: "Firma", label: "Firma", autoComplete: "organization" },
  { name: "Vorname", label: "Vorname", required: true, autoComplete: "given-name", half: true },
  { name: "Nachname", label: "Nachname", required: true, autoComplete: "family-name", half: true },
  { name: "E-Mail", label: "E-Mail", type: "email", required: true, autoComplete: "email", half: true },
  { name: "Telefon", label: "Telefon", type: "tel", autoComplete: "tel", half: true },
  { name: "Nachricht", label: "Nachricht", rows: 4, placeholder: "Was für ein Event? Wann, wo, wie viele Gäste?" },
];

export default function Shows() {
  return (
    <section className="section light" id="shows" aria-labelledby="shows-title">
      <div className="wrap">
        <header className="head">
          <h2 id="shows-title">Shows</h2>
          <p>
            Unser Showteam tritt auf Messen, Firmenfeiern und Parkeröffnungen auf. Jede Show wird an das Event
            angepasst, als Vorführung, Challenge oder Workshop zum Mitmachen.
          </p>
        </header>

        <div className="shows">
          {SHOWS.map((s) => (
            <article className="show" key={s.title}>
              <img src={`/assets/img/${s.img}-sm.webp`} alt={s.alt} loading="lazy" width="900" height="675" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>

        <div className="booking">
          <div>
            <h3>Show anfragen</h3>
            <p>Schreib uns kurz, was du vorhast. Wir melden uns mit einem Vorschlag.</p>
            <a className="btn btn--line" href={SHOW_CATALOG} download>Showkatalog 2025 <span className="muted-inline">PDF, 5 MB</span></a>
          </div>
          <InquiryForm to={CONTACT.office} subject="Show-Anfrage" title="Show-Anfrage" hideTitle fields={FIELDS} />
        </div>
      </div>
    </section>
  );
}
