import Steps from "../components/Steps.jsx";
import CountUp from "../components/CountUp.jsx";
import { CONTACT, COURSE_FACTS, COURSE_STEPS, PRICES } from "../data.js";

export default function Course() {
  return (
    <section className="section light" id="kurs" aria-labelledby="kurs-title">
      <div className="wrap">
        <header className="head">
          <h2 id="kurs-title">Basic Kurs</h2>
          <p>
            Calisthenics Kurs Skills &amp; Basics: jeden Samstag in der Huglgasse, in kleinen Gruppen mit
            qualifizierten Trainern. Jeden Monat stehen ein bis zwei Skills im Fokus, zum Beispiel Handstand oder
            Backlever. Du kannst jederzeit einsteigen.
          </p>
        </header>

        <div className="course">
          <dl className="rows">
            {COURSE_FACTS.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.href ? <a href={f.href} rel="noopener">{f.value}</a> : f.value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <div className="prices">
              {PRICES.map((p) => (
                <div className="price" key={p.title}>
                  <span className="label">{p.title}</span>
                  <p className="price__amount"><CountUp to={p.amount} /><small>€</small></p>
                  <p>10er Block, 5 Monate ab der ersten Einheit</p>
                  <p>Einzeleinheit zum Reinschnuppern {p.single} € (einmalig)</p>
                </div>
              ))}
            </div>
            <p className="callout">
              Der Basic Kurs ist ein eigenes Angebot mit eigenen Tickets. Auch Vereinsmitglieder brauchen eines, zahlen
              aber den Mitgliederpreis. Day Pass, 10er Block und Season Pass fürs Open Gym gelten im Kurs nicht.
            </p>
            <div className="course__cta">
              <a className="btn btn--block" href={CONTACT.portal} rel="noopener">Kurs-Ticket im Portal buchen</a>
            </div>
          </div>
        </div>

        <Steps items={COURSE_STEPS} row label="Anmeldung in drei Schritten" />
        <p className="note">
          Fragen zum Kurs: <a href={`mailto:${CONTACT.course}`}>{CONTACT.course}</a>
        </p>
      </div>
    </section>
  );
}
