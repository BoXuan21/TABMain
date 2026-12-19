import { setConsent, useConsent } from "../consent.js";

/* An Instagram post or reel. Loads only with consent (banner, or "Instagram laden" here), see consent.js. */

/** "https://www.instagram.com/reel/ABC/" -> { code: "ABC", type: "Reel", permalink } */
export function parsePost(url) {
  const m = String(url || "").match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
  if (!m) return null;
  return { code: m[2], type: m[1] === "p" ? "Beitrag" : "Reel", permalink: url };
}

const fmtDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString("de-AT", { day: "numeric", month: "long", year: "numeric" }) : null;

export default function Post({ code, type, permalink, caption, date, image, main = false }) {
  const load = useConsent()?.instagram === true;
  const label = main ? (type === "Reel" ? "Neuestes Reel" : "Neuester Beitrag") : `Instagram · ${type}`;
  return (
    <article className={`post${main ? " post--main" : ""}${image ? " post--img" : ""}`}>
      {load ? (
        <iframe src={`https://www.instagram.com/p/${code}/embed/`} title={`Instagram-${type} von Team Alpha Bar`} loading="lazy" />
      ) : (
        <div className="post__ph">
          {image ? (
            <img className="post__cover" src={image} alt="" loading="lazy" />
          ) : (
            <img className="post__logo" src="/assets/img/helmet.png" alt="" width="44" height="44" />
          )}
          <div className="post__body">
            <span className="label">{label}{date && ` · ${fmtDate(date)}`}</span>
            <p>{caption || "@team_alpha_bar"}</p>
            <div className="actions">
              <button className={`btn btn--sm${main ? "" : " btn--line"}`} type="button" onClick={() => setConsent(true)}>
                Instagram laden
              </button>
              {main && <a className="btn btn--sm btn--line" href={permalink} rel="noopener">Auf Instagram öffnen</a>}
            </div>
            <small className="post__note">Lädt alle Beiträge von Instagram (Meta) und überträgt dabei Daten wie deine IP-Adresse.</small>
          </div>
        </div>
      )}
    </article>
  );
}
