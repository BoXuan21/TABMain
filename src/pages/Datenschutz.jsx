import Link from "../components/Link.jsx";
import { CONTACT, INSTAGRAM_AUTOLOAD } from "../data.js";
import { CLUB } from "./Impressum.jsx";

const mail = <a href={`mailto:${CONTACT.office}`}>{CONTACT.office}</a>;

export default function Datenschutz() {
  return (
    <main id="main" className="legal dark">
      <div className="wrap">
        <h1>Datenschutz&shy;erklärung</h1>
        <p>
          Der Schutz deiner Daten ist uns wichtig. Wir verarbeiten sie ausschließlich auf Grundlage der
          Datenschutz-Grundverordnung (DSGVO) und des österreichischen Datenschutzgesetzes (DSG). Hier steht, welche
          Daten beim Besuch dieser Website anfallen und was damit passiert.
        </p>

        <h2>Verantwortlicher</h2>
        <p>
          {CLUB.name}, {CLUB.address}, ZVR {CLUB.zvr}, vertreten durch den Obmann {CLUB.chair}. Kontakt: {mail}.
        </p>

        <h2>Hosting</h2>
        <p>
          Diese Website wird bei Render Services, Inc. (USA) gehostet und über deren Content Delivery Network
          ausgeliefert. Beim Aufruf verarbeitet Render technisch notwendige Daten in Server-Logfiles: IP-Adresse, Datum
          und Uhrzeit, aufgerufene Seite, übertragene Datenmenge, Browser und Betriebssystem sowie die zuvor besuchte
          Seite. Das ist nötig, um die Website sicher und stabil auszuliefern (berechtigtes Interesse, Art. 6 Abs. 1
          lit. f DSGVO). Die Logfiles werden nicht mit anderen Daten zusammengeführt und nach kurzer Zeit gelöscht.
        </p>
        <p>
          Render verarbeitet die Daten als Auftragsverarbeiter. Für die Übermittlung in die USA gelten die
          Standardvertragsklauseln der EU-Kommission (Art. 46 DSGVO) aus dem Auftragsverarbeitungsvertrag von Render.
        </p>
        <p>Die Verbindung zur Website ist per TLS verschlüsselt (https).</p>

        <h2>Cookies und Speicher im Browser</h2>
        <p>
          Wir setzen keine Cookies und verwenden keine Analyse-, Tracking- oder Werbetools. Schriften und Bilder liegen
          auf unserem eigenen Server; beim Seitenaufruf werden dafür keine Daten an Dritte (z. B. Google) übertragen.
        </p>
        <p>
          Im Speicher deines Browsers legen wir zwei kleine Einträge ohne personenbezogene Daten ab: dass die
          Logo-Animation in dieser Sitzung schon lief (<code>tab-intro</code>, gelöscht beim Schließen des Browsers) und
          welchen Event-Hinweis du geschlossen hast (<code>tab-event-seen</code>). Beides bleibt auf deinem Gerät und wird
          nicht an uns übertragen. Du kannst es jederzeit in den Browser-Einstellungen löschen.
        </p>

        <h2>Kontakt und Anfrageformulare</h2>
        <p>
          Die Formulare für Probetraining und Show-Anfragen senden nichts an unseren Server. Beim Absenden öffnet sich
          dein E-Mail-Programm mit einer vorausgefüllten Nachricht. Erst wenn du diese E-Mail abschickst, erhalten wir
          deine Angaben. Wir verwenden sie nur, um deine Anfrage zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO), und löschen
          sie, sobald sie dafür nicht mehr nötig sind und keine gesetzlichen Aufbewahrungspflichten bestehen. Dasselbe
          gilt, wenn du uns direkt per E-Mail schreibst.
        </p>

        <h2>Mitgliedschaft, Anmeldeformular und Portal</h2>
        <p>
          Die Angaben im Anmeldeformular und im Mitgliederportal (
          <a href={CONTACT.portal} rel="noopener">portal-teamalphabar.com</a>) verarbeiten wir zur Verwaltung deiner
          Mitgliedschaft, Kurse und Beiträge (Art. 6 Abs. 1 lit. b DSGVO) und für gesetzliche Pflichten wie die
          Buchhaltung (Art. 6 Abs. 1 lit. c DSGVO). Für das Portal gelten zusätzlich die dort angegebenen
          Datenschutzhinweise.
        </p>

        <h2>Videos und Instagram</h2>
        {INSTAGRAM_AUTOLOAD ? (
          <>
            <p>
              Auf der Startseite binden wir Beiträge unseres Instagram-Kontos ein. Beim Aufruf der Seite werden dafür
              Inhalte direkt von Instagram (Meta Platforms Ireland Limited, 4 Grand Canal Square, Dublin 2, Irland)
              geladen. Dabei werden Daten wie deine IP-Adresse an Meta übertragen und gegebenenfalls Cookies gesetzt;
              Meta kann Daten auch in die USA übermitteln. Weitere Informationen:{" "}
              <a href="https://privacycenter.instagram.com/policy" rel="noopener">Datenschutzrichtlinie von Instagram</a>.
            </p>
            <p>
              YouTube-Videos werden erst geladen, wenn du sie anklickst (Einwilligung, Art. 6 Abs. 1 lit. a DSGVO). Bis
              dahin zeigen wir nur ein Vorschaubild von unserem eigenen Server. Nach dem Klick werden Daten wie deine
              IP-Adresse an YouTube (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) übertragen;
              wir nutzen dafür den erweiterten Datenschutzmodus (youtube-nocookie.com).
            </p>
          </>
        ) : (
          <p>
            Auf der Startseite zeigen wir Videos von YouTube und Beiträge von Instagram. Sie werden erst geladen, wenn du
            sie anklickst (Einwilligung, Art. 6 Abs. 1 lit. a DSGVO). Bis dahin werden keine Daten an die Anbieter
            übertragen; die Vorschaubilder liegen auf unserem eigenen Server. Nach dem Klick werden Daten wie deine
            IP-Adresse an YouTube (Google Ireland Limited, über youtube-nocookie.com) bzw. Instagram (Meta Platforms
            Ireland Limited) übertragen. Es gelten deren Datenschutzbestimmungen.
          </p>
        )}

        <h2>Links zu anderen Diensten</h2>
        <p>
          Links zu Instagram, YouTube, Facebook, Google Maps und unserem Mitgliederportal führen zu externen Angeboten.
          Erst wenn du sie anklickst, werden Daten an den jeweiligen Anbieter übertragen; dort gelten deren
          Datenschutzbestimmungen.
        </p>

        <h2>Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung, auf
          Datenübertragbarkeit und auf Widerspruch. Eine erteilte Einwilligung kannst du jederzeit für die Zukunft
          widerrufen. Schreib uns dazu an {mail}.
        </p>
        <p>
          Wenn du meinst, dass wir deine Daten nicht rechtmäßig verarbeiten, kannst du dich bei der Österreichischen
          Datenschutzbehörde beschweren: Barichgasse 40–42, 1030 Wien,{" "}
          <a href="https://www.dsb.gv.at/" rel="noopener">www.dsb.gv.at</a>.
        </p>

        <p className="legal__more">
          Stand: Dezember 2026 · <Link href="/impressum">Impressum</Link>
        </p>
      </div>
    </main>
  );
}
