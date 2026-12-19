import Link from "../components/Link.jsx";
import { CONTACT } from "../data.js";

export const CLUB = {
  name: "Team Alpha Bar Sportverein",
  zvr: "113068917",
  address: "Sparbach 80, 2393 Sparbach, Österreich",
  seat: "2340 Mödling",
  chair: "Florian Schachner",
};

const IMPRINT = [
  ["Verein", CLUB.name],
  ["ZVR-Zahl", CLUB.zvr],
  ["Anschrift", CLUB.address],
  ["Vereinssitz", CLUB.seat],
  ["Vereinszweck", "Trainingsgemeinschaft"],
  ["Obmann", `${CLUB.chair} (organschaftlicher Vertreter)`],
  ["E-Mail", <a href={`mailto:${CONTACT.office}`}>{CONTACT.office}</a>],
  ["Trainingsort", "Team Alpha Bar HQ, Huglgasse 4, 1150 Wien"],
];

export default function Impressum() {
  return (
    <main id="main" className="legal dark">
      <div className="wrap">
        <h1>Impressum</h1>
        <p>Informationen gemäß § 5 ECG, § 14 UGB und Offenlegung gemäß § 25 MedienG.</p>
        <dl className="rows">
          {IMPRINT.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        <h3>Grundlegende Richtung</h3>
        <p>Information über den Verein Team Alpha Bar, seine Angebote (Kurse, Training, Shows) und Veranstaltungen.</p>

        <h3>Haftung für Inhalte</h3>
        <p>
          Wir erstellen die Inhalte dieser Website mit Sorgfalt, übernehmen aber keine Gewähr für Richtigkeit,
          Vollständigkeit und Aktualität. Preise, Termine und Angebote können sich ändern; verbindlich sind die Angaben
          im Mitgliederportal bzw. in der Anmeldung.
        </p>

        <h3>Haftung für Links</h3>
        <p>
          Diese Website enthält Links zu externen Websites. Für deren Inhalte sind ausschließlich die jeweiligen Betreiber
          verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar; werden uns solche bekannt,
          entfernen wir den Link umgehend.
        </p>

        <h3>Urheberrecht &amp; Bildrechte</h3>
        <p>
          Texte, Fotos, Videos und Logos dieser Website unterliegen dem Urheberrecht. Die Bildrechte liegen bei Team
          Alpha Bar. Eine Verwendung ist nur mit unserer Zustimmung erlaubt.
        </p>

        <p className="legal__more">
          Wie wir mit Daten umgehen, steht in der <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </p>
      </div>
    </main>
  );
}
