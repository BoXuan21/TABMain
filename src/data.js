// All site content in one place — edit here, not in the components.

export const CONTACT = {
  office: "office@teamalphabar.at",
  course: "kurs@teamalphabar.com",
  portal: "https://portal-teamalphabar.com/",
  address: "Huglgasse 4, 1150 Wien",
  maps: "https://maps.app.goo.gl/kiHgsRZ6hyYW21Sk9",
};

export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/team_alpha_bar/" },
  { label: "YouTube", href: "https://www.youtube.com/@TeamAlphaBar" },
  { label: "Facebook", href: "https://www.facebook.com/Teamalphabar" },
];

export const PARTNERS = [{ label: "Barzflex", href: "https://barzflex.com/park-in-deiner-gemeinde" }];

export const NAV = [
  { id: "events", label: "Events" },
  { id: "kurs", label: "Basic Kurs" },
  { id: "opengym", label: "Open Gym" },
  { id: "mitglied", label: "Mitglied werden" },
  { id: "shows", label: "Shows" },
  { id: "media", label: "Videos" },
  { id: "team", label: "Team" },
];

export const PATHS = [
  { href: "#kurs", title: "Basic Kurs", text: "Samstags, Skills und Basics mit Trainer" },
  { href: "#opengym", title: "Open Gym", text: "Offenes Training, ab 7 € pro Tag" },
  { href: "#mitglied", title: "Mitglied werden", text: "140 € im Jahr" },
  { href: "#shows", title: "Show buchen", text: "Messen, Firmenfeiern, Parkeröffnungen" },
];

// From the previous website, verbatim.
export const VALUES = [
  { title: "One big family", text: "Wir wollen dich so wie du bist und nicht anders. Werde ein Teil unserer Calisthenics Familie." },
  { title: "Wachstum", text: "Dein Bizeps soll wachsen und so auch unser Sport. Team Alpha Bar treibt den Sport Calisthenics voran." },
  { title: "Ein Zuhause", text: "In unserem einzigartigen Calisthenics Gym in Wien haben bereits Weltklasse Athlet*innen trainiert. Komm nach Hause." },
];

export const PILLARS = [
  { title: "Basics", text: "Klimmzüge, Dips, Liegestütze" },
  { title: "Statics", text: "Handstand, Planche, Front- und Backlever" },
  { title: "Dynamics", text: "Schwünge und explosive Moves an der Stange" },
  { title: "Combos", text: "Alles zusammen in einer Sequenz" },
];

export const COURSE_FACTS = [
  { label: "Wann", value: "Samstag, ab 10:00" },
  { label: "Dauer", value: "60 bis 90 Minuten" },
  { label: "Wo", value: "Huglgasse 4, 1150 Wien", href: CONTACT.maps },
  { label: "Level", value: "Alle, Einstieg jederzeit" },
  { label: "Alter", value: "Ab 16, unter 18 mit Einverständnis der Eltern" },
  { label: "Inhalt", value: "Skills, Kraft, Hypertrophie, Gesundheit" },
];

// Basic Kurs: own tickets, only valid for the course. Members need one too (member price).
export const PRICES = [
  { title: "Mitglieder", amount: 79, single: 8 },
  { title: "Externe", amount: 189, single: 19 },
];

export const COURSE_STEPS = [
  { title: "Im Portal registrieren", text: "Konto anlegen, als Mitglied mit derselben E-Mail wie im Verein." },
  { title: "Kurs-Ticket buchen", text: "Unter Tickets → Basic Kurs. Bezahlt wird per Überweisung, mit QR-Code für die Banking-App." },
  { title: "Bestätigung abwarten", text: "Nach dem Zahlungseingang kommen Rechnung und der Link zur WhatsApp-Gruppe per Mail." },
];

export const MEMBERSHIP = { price: 140, period: "Jahr" };

export const BENEFITS = [
  "Open Gym und Sessions ohne Ticket",
  "Basic Kurs zum Mitgliederpreis: 79 € statt 189 €",
  "Training mit qualifizierten Trainerinnen und Trainern",
  "Günstigere Workshops",
  "Community-Events",
];

export const MEMBER_STEPS = [
  { title: "Probetraining anfragen", text: "Unverbindlich, über das Formular." },
  { title: "Vorbeikommen", text: "Team und Gym kennenlernen." },
  { title: "Anmeldeformular ausfüllen", text: "Ausgefüllt und unterschrieben an uns schicken oder im Gym abgeben. Danach im Portal mit derselben E-Mail registrieren, du wirst automatisch als Mitglied erkannt." },
];

export const MEMBER_FORM = "/assets/docs/anmeldeformular.pdf";

// Portal (portal-teamalphabar.com), see the TAB_External repo README.
export const PORTAL_FEATURES = [
  { title: "Kalender", text: "Alle Kurse und Sessions auf einen Blick, auch als Kalender-Abo fürs Handy." },
  { title: "Anmelden", text: "Zu Kursen und Sessions an- und abmelden. Ist es voll, kommst du auf die Warteliste und rückst automatisch nach." },
  { title: "Tickets", text: "Day Pass, 10er Block oder Season Pass buchen. Bar oder per Überweisung zahlen, Rechnung als PDF." },
  { title: "Check-in", text: "Dein eigener QR-Code fürs Training. Funktioniert auch ohne Internet." },
  { title: "Train with me", text: "Trainingspläne vom Trainerteam für Statics, Basics und Weights, mit Erklärungen für Anfänger." },
  { title: "Meine Pläne", text: "Dein persönlicher Trainingsplan, geschrieben von deinem Trainer." },
  { title: "Bestenliste", text: "Jeder Besuch im Open Gym und im Kurs zählt. Dazu Sammelkarten mit deinem eigenen Foto." },
  { title: "Login", text: "Mit Passwort oder Passkey: Face ID, Fingerabdruck oder Handy-PIN." },
];

export const SESSION_TYPES = ["Open Gym", "Freestyle", "Outdoor", "Endurance", "Mädelstraining"];

// Tickets for Open Gym and sessions (not valid for the course).
export const TICKETS = [
  { title: "Day Pass", amount: 7, text: "Ein Tag" },
  { title: "10er Block", amount: 60, text: "10 Sessions, 12 Monate gültig" },
  { title: "Season Pass", amount: 85, text: "6 Monate" },
];

export const SHOWS = [
  { title: "Messen", img: "show-messe", alt: "Zwei Athleten an der Stange auf einer Messe, Publikum rundherum.", text: "Show, Challenge oder Workshop direkt an eurem Stand." },
  { title: "Firmenfeiern", img: "show-flag", alt: "Athlet in einer Human Flag an einer Calisthenics-Anlage im Freien.", text: "Eine Show, abgestimmt auf euren Anlass und euer Publikum." },
  { title: "Parkeröffnungen", img: "show-workshop", alt: "Trainer zeigen Kindern Übungen in einem neuen Calisthenics-Park.", text: "Wir zeigen, was an den neuen Geräten geht, und geben Übungstipps." },
];

export const SHOW_CATALOG = "/assets/docs/showkatalog-2025.pdf";

// Thumbnails are stored locally (public/assets/img/yt/<id>.webp), so nothing loads from YouTube until play.
export const VIDEOS = [
  { id: "vLDCv2-utqA", title: "Team Alpha Bar Show Trailer" },
  { id: "nww3Hji2Fvo", title: "Image Clip Showteam" },
  { id: "Rn-V_DXfbdg", title: "Barzflex Park Opening, Hallwang" },
  { id: "h6Brw36Zi38", title: "BodyweightDay Show" },
];

// true  = Instagram posts are shown right away (data goes to Meta on page load).
// false = posts load only after a click (strictest GDPR option).
export const INSTAGRAM_AUTOLOAD = true;

// Instagram: paste post/reel links here, NEWEST FIRST.
// The first one is shown large as the main post, the next three below it.
// (In Instagram: post → "…" → "Link kopieren".)
export const INSTAGRAM = [
  "https://www.instagram.com/reel/DIMOpQ6NUCO/",
  "https://www.instagram.com/reel/CqQJsNpjgoI/",
  "https://www.instagram.com/reel/CkDgFfDjkWc/",
  "https://www.instagram.com/p/B0wJv2ehins/",
];

export const BOARD = [
  { name: "Florian Schachner", role: "Obmann, Gründer", img: "flo" },
  { name: "David Jandrisevits", role: "Kassier, Gründer", img: "david" },
];

export const STRATEGY_TEAM = [
  { name: "Iris Weißenböck", role: "„Kampfschlumpf“", img: "iris" },
  { name: "Vahan Guiragossian", role: "Mobility, Balancing", img: "vahan" },
  { name: "Patrick „Pezi“ Kreuzer", role: "Trainer- und Showteam", img: "pezi" },
  { name: "Niko Michalitsch", role: "Sportwissenschaft", img: "niko" },
  { name: "Daniel Schreiblehner", role: "Strategieteam", img: "daniel" },
  { name: "Elias Aderl", role: "Dabei seit 2017", img: "eli" },
  { name: "Cem Yildirim", role: "Statics", img: "cem" },
  { name: "Amelie Stickler", role: "Gymnastik, Calisthenics", img: "amelie" },
];
