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
  { id: "kurs", label: "Kurs" },
  { id: "mitglied", label: "Mitglied werden" },
  { id: "shows", label: "Shows" },
  { id: "media", label: "Videos" },
  { id: "team", label: "Team" },
];

export const PATHS = [
  { href: "#kurs", title: "Kurs", text: "Samstags, für Anfänger und Fortgeschrittene" },
  { href: "#mitglied", title: "Mitglied werden", text: "Probetraining anfragen" },
  { href: "#shows", title: "Show buchen", text: "Messen, Firmenfeiern, Parkeröffnungen" },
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
  { label: "Inhalt", value: "Skills, Kraft, Hypertrophie, Gesundheit" },
];

export const PRICES = [
  { title: "Mitglieder", amount: 79, trial: 8 },
  { title: "Externe", amount: 189, trial: 19 },
];

export const COURSE_STEPS = [
  { title: "Im Portal registrieren", text: "Über den Login oben rechts." },
  { title: "E-Mail abwarten", text: "Mit allen Details und dem Link zur WhatsApp-Gruppe." },
  { title: "Samstag vorbeikommen", text: "Den Rest klären wir vor Ort." },
];

export const BENEFITS = [
  "Freies Training in unserem Indoor-Gym in Wien",
  "Training mit qualifizierten Trainerinnen und Trainern",
  "Günstigere Kurse und Workshops",
  "Community-Events",
];

export const MEMBER_STEPS = [
  { title: "Probetraining anfragen", text: "Unverbindlich, über das Formular." },
  { title: "Vorbeikommen", text: "Team und Gym kennenlernen." },
  { title: "Anmeldeformular ausfüllen", text: "Und du bist dabei." },
];

export const SECTIONS = ["Wien", "Mödling", "Mitterndorf"];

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
// (In Instagram: post → "…" → "Link kopieren".) Loaded on click only.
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
