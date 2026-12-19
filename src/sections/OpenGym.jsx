import { CONTACT, MEMBERSHIP, SESSION_TYPES, TICKETS } from "../data.js";
import Link from "../components/Link.jsx";
import CountUp from "../components/CountUp.jsx";

export default function OpenGym() {
  return (
    <section className="section dark" id="opengym" aria-labelledby="opengym-title">
      <div className="wrap">
        <header className="head">
          <h2 id="opengym-title">Open Gym &amp; Sessions</h2>
          <p>
            Neben dem Kurs gibt es offene Trainings mit dem Trainerteam. Alle Termine stehen im Kalender im Portal, dort
            meldest du dich auch an.
          </p>
        </header>

        <ul className="tags" role="list" aria-label="Arten von Sessions">
          {SESSION_TYPES.map((t) => <li key={t}>{t}</li>)}
        </ul>

        <div className="tickets">
          {TICKETS.map((t) => (
            <div className="ticket" key={t.title}>
              <span className="label">{t.title}</span>
              <p className="price__amount"><CountUp to={t.amount} /><small>€</small></p>
              <p>{t.text}</p>
            </div>
          ))}
          <div className="ticket ticket--member">
            <span className="label">Vereinsmitglieder</span>
            <p className="price__amount">0<small>€</small></p>
            <p>Kein Ticket nötig, im Mitgliedsbeitrag ({MEMBERSHIP.price} € im {MEMBERSHIP.period}) enthalten.</p>
          </div>
        </div>

        <div className="actions og__cta">
          <a className="btn" href={CONTACT.portal} rel="noopener">Ticket im Portal buchen</a>
          <Link className="btn btn--line" href="#mitglied">Mitglied werden</Link>
        </div>
        <p className="note">
          Bezahlt wird bar vor Ort oder per Überweisung, die Rechnung bekommst du als PDF. Unter 18 braucht es die
          Bestätigung eines Elternteils, die läuft per Mail über das Portal.
        </p>
      </div>
    </section>
  );
}
