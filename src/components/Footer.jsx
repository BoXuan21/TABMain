import Link from "./Link.jsx";
import { CONTACT, SOCIAL, PARTNERS } from "../data.js";

export default function Footer() {
  return (
    <footer className="footer" id="kontakt">
      <div className="wrap footer__grid">
        <div>
          <Link className="brand" href="/">
            <img src="/assets/img/helmet.png" alt="" width="32" height="32" />
            <span className="brand__word">Team Alpha Bar</span>
          </Link>
          <p className="footer__claim">One big family.</p>
        </div>
        <div>
          <h2 className="footer__title">Kontakt</h2>
          <ul role="list">
            <li><a href={`mailto:${CONTACT.office}`}>{CONTACT.office}</a></li>
            <li><a href={`mailto:${CONTACT.course}`}>{CONTACT.course}</a></li>
            <li><a href={CONTACT.maps} rel="noopener">{CONTACT.address}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="footer__title">Folge uns</h2>
          <ul role="list">
            {SOCIAL.map((s) => <li key={s.label}><a href={s.href} rel="noopener">{s.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="footer__title">Partner</h2>
          <ul role="list">
            {PARTNERS.map((p) => <li key={p.label}><a href={p.href} rel="noopener">{p.label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="wrap footer__bottom">
        <p>© {new Date().getFullYear()} Team Alpha Bar Sportverein</p>
        <p>
          <Link href="/impressum">Impressum &amp; Datenschutz</Link> ·{" "}
          <a href={CONTACT.portal} rel="noopener">Mitglieder-Login</a>
        </p>
      </div>
    </footer>
  );
}
