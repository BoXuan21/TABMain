import { CONTACT, PORTAL_FEATURES } from "../data.js";

export default function Portal() {
  return (
    <section className="section light" id="portal" aria-labelledby="portal-title">
      <div className="wrap">
        <header className="head">
          <h2 id="portal-title">Das Portal</h2>
          <p>
            Auf <a href={CONTACT.portal} rel="noopener">portal-teamalphabar.com</a> läuft alles zusammen, für
            Externe, Vereinsmitglieder und das Trainerteam. Es läuft im Browser und lässt sich wie eine App aufs Handy
            legen.
          </p>
        </header>

        <ul className="features" role="list">
          {PORTAL_FEATURES.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>

        <div className="portal__foot">
          <p>
            <strong>Vereinsmitglied?</strong> Registriere dich mit derselben E-Mail-Adresse wie in deiner
            Mitgliedschaft. Nach der Bestätigung erkennt dich das Portal automatisch als Mitglied.
          </p>
          <a className="btn" href={CONTACT.portal} rel="noopener">Zum Portal</a>
        </div>
      </div>
    </section>
  );
}
