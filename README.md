# Team Alpha Bar – Website

React + Vite, gehostet als Static Site auf Render.

```bash
npm install
npm run dev      # lokal: http://localhost:5173
npm run build    # fertige Seite in dist/
```

Alle Inhalte (Preise, Team, Shows, Videos, Links) stehen in [`src/data.js`](src/data.js).

## Instagram: neuester Post automatisch

Bei jedem Build holt [`scripts/fetch-instagram.mjs`](scripts/fetch-instagram.mjs) die 4 neuesten Posts von
@team_alpha_bar über die offizielle Instagram-API. Der neueste wird groß angezeigt. Die Vorschaubilder werden auf
unseren eigenen Server kopiert, daher lädt beim Seitenaufruf nichts von Instagram (DSGVO). Ein Render-Cronjob baut
die Seite jeden Tag neu.

Ohne Token oder wenn die API nicht erreichbar ist, nimmt die Seite die Links aus `INSTAGRAM` in `src/data.js`.
Der Build schlägt dabei nie fehl.

### Einmalig einrichten

1. **Instagram-Konto auf „Professionell“ umstellen** (Business oder Creator): in der Instagram-App unter
   Einstellungen → Kontotyp und Tools.
2. **Meta-App anlegen** auf [developers.facebook.com](https://developers.facebook.com/apps): neue App,
   Anwendungsfall „Instagram API“, dann „API-Einrichtung mit Instagram-Login“.
3. Dort das Konto **@team_alpha_bar hinzufügen** und **„Token generieren“**. Das ist ein Langzeit-Token (60 Tage);
   das Build-Skript verlängert ihn bei jedem Build automatisch.
4. **In Render** (Blueprint aus `render.yaml`):
   - Static Site `teamalphabar` → Environment → `INSTAGRAM_TOKEN` = der Token.
   - Optional, empfohlen: `RENDER_API_KEY` (Account Settings → API Keys) und `RENDER_SERVICE_ID` (die `srv-…`-ID
     der Static Site). Falls Instagram beim Verlängern einen neuen Token ausgibt, wird er damit automatisch
     gespeichert.
   - Static Site → Settings → **Deploy Hook** kopieren → beim Cronjob `teamalphabar-daily-rebuild` als
     `DEPLOY_HOOK_URL` eintragen.
5. Einmal manuell deployen. Im Build-Log steht dann z. B. `[instagram] 4 posts saved, newest from …`.

Lokal testen: `INSTAGRAM_TOKEN=… npm run dev`.

> Cronjobs kosten bei Render eine kleine Gebühr. Wenn der Token einmal über 60 Tage nicht verlängert wird
> (z. B. weil keine Builds liefen), muss in der Meta-App ein neuer generiert werden.
