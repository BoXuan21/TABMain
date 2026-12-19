import Steps from "../components/Steps.jsx";
import { CONTACT, COURSE_FACTS, COURSE_STEPS, PRICES } from "../data.js";

export default function Course() {
  return (
    <section className="section section--alt" id="kurs" aria-labelledby="kurs-title">
      <div className="wrap">
        <header className="section__head reveal">
          <p className="eyebrow">Calisthenics-Kurs in Wien</p>
          <h2 id="kurs-title">Lerne die Skills, die du auf Instagram siehst.</h2>
          <p className="lead">
            Wöchentlich, unter professioneller Betreuung, in kleinen Gruppen. Push- und Pull-Progressionen, Skills wie
            Handstand und Backlever – angepasst an dein Level. Einstieg jederzeit möglich.
          </p>
        </header>

        <div className="course">
          <dl className="facts reveal">
            {COURSE_FACTS.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.href ? <a href={f.href} rel="noopener">{f.value}</a> : f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="prices">
            {PRICES.map((p) => (
              <article className="price reveal" key={p.title}>
                <h3>{p.title}</h3>
                <p className="price__amount"><span>€</span>{p.amount}</p>
                <p className="price__meta">{p.meta}</p>
                <p className="price__trial">{p.trial}</p>
                <a className={`btn btn--block${p.featured ? "" : " btn--ghost"}`} href={CONTACT.portal} rel="noopener">
                  Jetzt anmelden
                </a>
              </article>
            ))}
          </div>
        </div>

        <Steps items={COURSE_STEPS} inline label="So meldest du dich an" />
        <p className="note">
          Fragen zum Kurs? <a href={`mailto:${CONTACT.course}`}>{CONTACT.course}</a> · Tipp: Als Mitglied zahlst du
          weniger als die Hälfte.
        </p>
      </div>
    </section>
  );
}
