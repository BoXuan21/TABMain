import Img from "../components/Img.jsx";
import InquiryForm from "../components/InquiryForm.jsx";
import Steps from "../components/Steps.jsx";
import CountUp from "../components/CountUp.jsx";
import { BENEFITS, CONTACT, MEMBER_FORM, MEMBER_STEPS, MEMBERSHIP } from "../data.js";

const FIELDS = [
  { name: "Vorname", label: "Vorname", required: true, autoComplete: "given-name", half: true },
  { name: "Nachname", label: "Nachname", required: true, autoComplete: "family-name", half: true },
  { name: "E-Mail", label: "E-Mail", type: "email", required: true, autoComplete: "email" },
  { name: "Telefon", label: "Telefon", type: "tel", required: true, autoComplete: "tel", half: true },
  { name: "Geburtsdatum", label: "Geburtsdatum", type: "date", required: true, autoComplete: "bday", half: true },
  { name: "Woher kennst du uns", label: "Woher kennst du uns?" },
  { name: "Nachricht", label: "Nachricht", rows: 3 },
];

export default function Membership() {
  return (
    <section className="section dark" id="mitglied" aria-labelledby="mitglied-title">
      <div className="wrap split">
        <div>
          <h2 id="mitglied-title">Mitglied werden</h2>
          <p>
            TAB ist ein Verein und funktioniert wie eine große Familie. Du bist willkommen, so wie du bist, egal ob du
            gerade anfängst oder schon lange trainierst.
          </p>

          <div className="member-price">
            <span className="label">Mitgliedsbeitrag</span>
            <p className="price__amount"><CountUp to={MEMBERSHIP.price} /><small>€ / {MEMBERSHIP.period}</small></p>
          </div>

          <ul className="benefits" role="list">
            {BENEFITS.map((b) => <li key={b}>{b}</li>)}
          </ul>

          <Steps items={MEMBER_STEPS} label="In drei Schritten Mitglied werden" />
          <a className="btn btn--line member__form" href={MEMBER_FORM} download>
            Anmeldeformular <span className="muted-inline">PDF, 160 KB</span>
          </a>

          <figure>
            <Img
              name="hero"
              sizes="(min-width: 980px) 50vw, 100vw"
              w={900}
              h={600}
              alt="Zwei Athleten von Team Alpha Bar bei einer Bühnenshow vor Publikum."
            />
          </figure>
        </div>

        <InquiryForm
          to={CONTACT.office}
          subject="Anfrage Probetraining"
          title="Probetraining anfragen"
          hint="Unverbindlich. Pflichtfelder sind mit * markiert."
          fine="Beim Absenden öffnet sich dein E-Mail-Programm mit der fertigen Nachricht. Bei Fragen helfen dir Vahan und Cem."
          fields={FIELDS}
        />
      </div>
    </section>
  );
}
