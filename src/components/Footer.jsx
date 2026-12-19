import Link from "./Link.jsx";
import { CONTACT, SOCIAL, PARTNERS } from "../data.js";
import { openConsent } from "../consent.js";

export default function Footer() {
  return (
    <footer className="footer light" id="kontakt">
      <div className="wrap footer__grid">
        <div>
          <Link href="/" aria-label="Team Alpha Bar – Startseite">
            {/* white lockup from the brand kit, inverted to black */}
            <img className="footer__lockup invert" src="/assets/img/lockup.png" alt="" width="210" height="115" />
          </Link>
        </div>
        <div>
          <h2>Kontakt</h2>
          <ul role="list">
            <li><a href={`mailto:${CONTACT.office}`}>{CONTACT.office}</a></li>
            <li><a href={`mailto:${CONTACT.course}`}>{CONTACT.course}</a></li>
            <li><a href={CONTACT.maps} rel="noopener">{CONTACT.address}</a></li>
          </ul>
        </div>
        <div>
          <h2>Folge uns</h2>
          <ul role="list">
            {SOCIAL.map((s) => <li key={s.label}><a href={s.href} rel="noopener">{s.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h2>Partner</h2>
          <ul role="list">
            {PARTNERS.map((p) => <li key={p.label}><a href={p.href} rel="noopener">{p.label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap footer__bottom">
        <p>© {new Date().getFullYear()} Team Alpha Bar Sportverein · One big family</p>
        <p>
          <Link href="/impressum">Impressum</Link> · <Link href="/datenschutz">Datenschutz</Link> ·{" "}
          <button className="linklike" type="button" onClick={openConsent}>Datenschutz-Einstellungen</button> ·{" "}
          <a href={CONTACT.portal} rel="noopener">Mitglieder-Login</a>
        </p>
      </div>
    </footer>
  );
}
