import Img from "../components/Img.jsx";
import InquiryForm from "../components/InquiryForm.jsx";
import Steps from "../components/Steps.jsx";
import { BENEFITS, CONTACT, MEMBER_STEPS, SECTIONS } from "../data.js";

const FIELDS = [
  { name: "Sektion", label: "Sektion", required: true, options: SECTIONS },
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
    <section className="section" id="mitglied" aria-labelledby="mitglied-title">
      <div className="wrap split">
        <div className="split__text">
          <header className="reveal">
            <p className="eyebrow">Mitglied werden</p>
            <h2 id="mitglied-title">Werde Teil unserer Familie.</h2>
            <p className="lead">
              Bei uns bist du willkommen, so wie du bist. Wir wachsen gemeinsam – im Training und als Verein.
            </p>
          </header>

          <ul className="benefits reveal" role="list">
            {BENEFITS.map((b) => <li key={b}>{b}</li>)}
          </ul>

          <Steps items={MEMBER_STEPS} label="In 3 Schritten Mitglied werden" />

          <figure className="split__media reveal">
            <Img
              name="family"
              sizes="(min-width: 900px) 45vw, 100vw"
              w={900}
              h={600}
              alt="Gruppenfoto der Team-Alpha-Bar-Mitglieder im Calisthenics-Gym."
            />
          </figure>
        </div>

        <InquiryForm
          to={CONTACT.office}
          subject="Anfrage Probetraining"
          title="Probetraining anfragen"
          hint="Unverbindlich. Felder mit * sind Pflicht."
          fine="Öffnet dein E-Mail-Programm mit der vorausgefüllten Anfrage. Erste Fragen beantworten dir gerne Vahan & Cem."
          fields={FIELDS}
        />
      </div>
    </section>
  );
}
