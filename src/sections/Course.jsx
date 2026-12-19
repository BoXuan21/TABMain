import Steps from "../components/Steps.jsx";
import { CONTACT, COURSE_FACTS, COURSE_STEPS, PRICES } from "../data.js";

export default function Course() {
  return (
    <section className="section light" id="kurs" aria-labelledby="kurs-title">
      <div className="wrap">
        <header className="head">
          <h2 id="kurs-title">Calisthenics-Kurs</h2>
          <p>
            Jeden Samstag in unserem Gym in der Huglgasse. Kleine Gruppen, qualifizierte Trainer, und jeden Monat
            ein bis zwei Skills im Fokus, zum Beispiel Handstand oder Backlever. Du kannst jederzeit einsteigen.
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
                  <p className="price__amount">{p.amount}<small>€</small></p>
                  <p>10 Einheiten, 5 Monate gültig</p>
                  <p>Probetraining {p.trial} €</p>
                </div>
              ))}
            </div>
            <div className="course__cta">
              <a className="btn btn--block" href={CONTACT.portal} rel="noopener">Im Portal anmelden</a>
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
