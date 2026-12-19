import { useState } from "react";
import { INSTAGRAM_AUTOLOAD } from "../data.js";

/* An Instagram post or reel. Loads on click unless INSTAGRAM_AUTOLOAD is true (data.js). */

/** "https://www.instagram.com/reel/ABC/" -> { code: "ABC", type: "Reel", permalink } */
export function parsePost(url) {
  const m = String(url || "").match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
  if (!m) return null;
  return { code: m[2], type: m[1] === "p" ? "Beitrag" : "Reel", permalink: url };
}

const fmtDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString("de-AT", { day: "numeric", month: "long", year: "numeric" }) : null;

export default function Post({ code, type, permalink, caption, date, image, main = false }) {
  const [load, setLoad] = useState(INSTAGRAM_AUTOLOAD);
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
              <button className={`btn btn--sm${main ? "" : " btn--line"}`} type="button" onClick={() => setLoad(true)}>
                {type === "Reel" ? "Reel abspielen" : "Beitrag laden"}
              </button>
              {main && <a className="btn btn--sm btn--line" href={permalink} rel="noopener">Auf Instagram öffnen</a>}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
