# Team Alpha Bar – Website

React + Vite, gehostet als Static Site auf Render.

```bash
npm install
npm run dev      # lokal: http://localhost:5173
npm run build    # fertige Seite in dist/
```

Alle Inhalte (Preise, Team, Shows, Videos, Links) stehen in [`src/data.js`](src/data.js).

## Events eintragen

**Normal: über das Portal.** [teamalphabar.com/tabiatenadmin](https://teamalphabar.com/tabiatenadmin) öffnen (leitet zu
*Portal → Trainer → Website-Events*), mit dem Portal-Konto anmelden – nur Admins haben Zugriff. Dort Instagram-Post
verlinken (in Instagram beim Post: ··· → Link kopieren), Titel, Datum und Beschreibung eintragen, speichern.

Das Portal schreibt die Events in [`src/events.json`](src/events.json) in diesem Repo (ein Commit pro Änderung).
Render baut die Seite danach automatisch neu, nach 1–2 Minuten ist das Event online. Die Website selbst fragt das
Portal nie – ist es mal offline, bleiben die Events trotzdem sichtbar. Weil das Portal hier Commits macht: vor eigenen
Änderungen `git pull`.

Auf der Seite: vergangene Events verschwinden von selbst, ein verlinkter Instagram-Post wird beim Event angezeigt,
andere Links als Button „Mehr Infos“. Das nächste Event in den kommenden 45 Tagen erscheint zusätzlich als kleiner
Hinweis unten links.

**Einrichtung (einmalig):** bei GitHub einen *Fine-grained personal access token* anlegen – nur für dieses Repo,
Berechtigung *Contents: Read and write* – und beim Portal auf Render als `WEBSITE_GITHUB_TOKEN` eintragen. Nie ins
Repo oder in einen Chat kopieren. Läuft er ab, meldet die Admin-Seite „Kein Zugriff auf das Website-Repo“.

**Notfalls von Hand:** `src/events.json` auf GitHub im Browser bearbeiten. Nur `title` und `date` sind Pflicht:

```json
[
  {
    "title": "Calisthenics Jam",
    "date": "2027-01-24",
    "end": "2027-01-25",
    "time": "18:00",
    "place": "TAB Gym, Huglgasse 4",
    "text": "Open Session für alle Level, danach Battles.",
    "link": "https://www.instagram.com/p/…/"
  }
]
```

## Instagram-Posts

Die Links stehen in `INSTAGRAM` in [`src/data.js`](src/data.js), neuester zuerst (in Instagram: ··· → Link
kopieren). Der erste wird groß angezeigt.
