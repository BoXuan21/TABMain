import { CONTACT, INSTAGRAM_AUTOLOAD } from "../data.js";

const IMPRINT = [
  ["Verein", "Team Alpha Bar Sportverein"],
  ["ZVR-Zahl", "113068917"],
  ["Anschrift", "Sparbach 80, 2393 Sparbach, Österreich"],
  ["Vereinssitz", "2340 Mödling"],
  ["Vereinszweck", "Trainingsgemeinschaft"],
  ["Obmann", "Florian Schachner (organschaftlicher Vertreter)"],
  ["E-Mail", <a href={`mailto:${CONTACT.office}`}>{CONTACT.office}</a>],
  ["Trainingsort", "Team Alpha Bar HQ, Huglgasse 4, 1150 Wien"],
];

const mail = <a href={`mailto:${CONTACT.office}`}>{CONTACT.office}</a>;

export default function Impressum() {
  return (
    <main id="main" className="legal dark">
      <div className="wrap">
        <h1>Impressum</h1>
        <p>Informationen gemäß § 5 ECG, § 14 UGB, § 63 GewO und Offenlegungspflicht gemäß § 25 MedienG.</p>
        <dl className="rows">
          {IMPRINT.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        <h3>EU-Streitschlichtung</h3>
        <p>
          Gemäß der Verordnung über Online-Streitbeilegung in Verbraucherangelegenheiten (ODR-Verordnung) informieren
          wir Sie über die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform der EU zu richten:{" "}
          <a href="https://ec.europa.eu/consumers/odr/" rel="noopener">ec.europa.eu/consumers/odr</a>.
        </p>

        <h3>Urheberrecht &amp; Bildrechte</h3>
        <p>Die Inhalte dieser Website unterliegen dem Urheberrecht. Die Bildrechte liegen bei Team Alpha Bar.</p>

        <h2>Datenschutzerklärung</h2>
        <p className="draft">Entwurf – bitte vor Veröffentlichung prüfen und Hosting-Anbieter ergänzen.</p>

        <h3>Verantwortlicher</h3>
        <p>Team Alpha Bar Sportverein, vertreten durch Florian Schachner, {mail}.</p>

        <h3>Keine Cookies, kein Tracking</h3>
        <p>
          Diese Website setzt selbst keine Cookies und verwendet keine Analyse- oder Tracking-Tools (zu eingebetteten Instagram-Inhalten siehe unten). Schriftarten werden
          lokal von unserem Server geladen; es werden dabei keine Daten an Dritte (z. B. Google) übertragen.
        </p>

        <h3>Hosting</h3>
        <p>
          Beim Aufruf der Website verarbeitet unser Hosting-Anbieter technisch notwendige Daten (z. B. IP-Adresse,
          Zeitpunkt, aufgerufene Seite) in Server-Logfiles, um den sicheren Betrieb zu gewährleisten (Art. 6 Abs. 1
          lit. f DSGVO). Hosting-Anbieter: <em>[bitte ergänzen]</em>.
        </p>

        <h3>Kontaktaufnahme &amp; Anfrageformulare</h3>
        <p>
          Die Formulare für Probetraining und Show-Anfragen übertragen keine Daten an unseren Server. Beim Absenden
          öffnet sich Ihr E-Mail-Programm mit einer vorausgefüllten Nachricht. Erst wenn Sie diese E-Mail senden,
          erhalten wir Ihre Angaben und verarbeiten sie zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO).
          Die Daten werden gelöscht, sobald sie dafür nicht mehr benötigt werden, sofern keine gesetzlichen
          Aufbewahrungspflichten bestehen.
        </p>

        <h3>YouTube- und Instagram-Inhalte</h3>
        {INSTAGRAM_AUTOLOAD ? (
          <p>
            Auf der Startseite binden wir Beiträge unseres Instagram-Kontos ein. Beim Aufruf der Seite werden dafür
            Inhalte direkt von Instagram (Meta Platforms Ireland Limited) geladen; dabei werden Daten wie Ihre
            IP-Adresse an Meta übertragen und ggf. Cookies gesetzt. YouTube-Videos werden erst geladen, wenn Sie sie
            anklicken (Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO); danach werden Daten an YouTube (Google Ireland
            Limited, über youtube-nocookie.com) übertragen. Es gelten die Datenschutzbestimmungen der Anbieter.
          </p>
        ) : (
          <p>
            Auf der Startseite zeigen wir Videos von YouTube und Beiträge von Instagram. Diese werden erst geladen,
            wenn Sie sie anklicken (Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO). Bis dahin werden keine Daten an
            die Anbieter übertragen; die Vorschaubilder liegen auf unserem eigenen Server. Nach dem Klick werden Daten
            wie Ihre IP-Adresse an YouTube (Google Ireland Limited, über youtube-nocookie.com) bzw. Instagram (Meta
            Platforms Ireland Limited) übertragen. Es gelten deren Datenschutzbestimmungen.
          </p>
        )}

        <h3>Externe Links</h3>
        <p>
          Links zu Instagram, YouTube, Facebook, Google Maps und unserem Mitgliederportal führen zu externen
          Angeboten. Erst durch Anklicken werden Daten an den jeweiligen Anbieter übertragen; dort gelten deren
          Datenschutzbestimmungen.
        </p>

        <h3>Ihre Rechte</h3>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit und Widerspruch. Wenden Sie sich dazu an {mail}. Sie können sich außerdem bei der
          Österreichischen Datenschutzbehörde beschweren: Barichgasse 40–42, 1030 Wien,{" "}
          <a href="https://www.dsb.gv.at/" rel="noopener">www.dsb.gv.at</a>.
        </p>
      </div>
    </main>
  );
}
