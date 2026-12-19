import { useState } from "react";
import { INSTAGRAM, INSTAGRAM_AUTOLOAD, SOCIAL, VIDEOS } from "../data.js";
import Post, { parsePost } from "../components/InstaPost.jsx";

const ig = SOCIAL.find((s) => s.label === "Instagram").href;
const yt = SOCIAL.find((s) => s.label === "YouTube").href;

/* YouTube loads on click only. Instagram: see components/InstaPost.jsx. */

// Links from data.js, newest first
const POSTS = INSTAGRAM.map(parsePost).filter(Boolean);

function Video({ id, title }) {
  const [play, setPlay] = useState(false);
  return (
    <article className="video">
      <div className="video__frame">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button className="video__play" type="button" onClick={() => setPlay(true)} aria-label={`Video abspielen: ${title}`}>
            <img src={`/assets/img/yt/${id}.webp`} alt="" loading="lazy" width="960" height="540" />
            <span className="video__icon" aria-hidden="true">Abspielen</span>
          </button>
        )}
      </div>
      <h3>{title}</h3>
    </article>
  );
}

export default function Media() {
  const [latest, ...older] = POSTS;
  return (
    <section className="section dark" id="media" aria-labelledby="media-title">
      <div className="wrap">
        <header className="head">
          <h2 id="media-title">Videos</h2>
          <p>
            Shows, Wettkämpfe und Parkeröffnungen. Mehr auf unserem{" "}
            <a href={yt} rel="noopener">YouTube-Kanal</a>.
          </p>
        </header>

        <div className="videos">
          {VIDEOS.map((v) => <Video key={v.id} {...v} />)}
        </div>

        {latest && (
          <div className="insta">
            <Post {...latest} main />
            <div className="insta__side">
              <h3>Instagram</h3>
              <p>Unser neuester Beitrag auf @team_alpha_bar. Was gerade bei uns los ist, siehst du zuerst auf Instagram.</p>
              <a className="btn" href={ig} rel="noopener">@team_alpha_bar folgen</a>
              <p className="media__fine">
                {INSTAGRAM_AUTOLOAD
                  ? "Instagram-Beiträge werden direkt von Instagram (Meta) geladen. YouTube-Videos werden erst beim Abspielen geladen."
                  : "Videos und Beiträge werden erst geladen, wenn du sie anklickst. Dabei werden Daten an YouTube (Google) bzw. Instagram (Meta) übertragen."}
              </p>
            </div>
          </div>
        )}

        {older.length > 0 && (
          <div className="insta__more">
            {older.slice(0, 3).map((p) => <Post key={p.code} {...p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
