import { SOCIAL } from "../data.js";
import { day, longDate, month, upcomingEvents } from "../eventList.js";
import Post, { parsePost } from "../components/InstaPost.jsx";

const ig = SOCIAL.find((s) => s.label === "Instagram").href;

function When({ date, end, time }) {
  const range = end ? `${longDate(date)} bis ${longDate(end)}` : longDate(date);
  return <span className="event__when">{range}{time && ` · ${time} Uhr`}</span>;
}

/** Events come from src/events.json (portal admin page /tabiatenadmin, or by hand). */
export default function Events() {
  const events = upcomingEvents();
  return (
    <section className="section light" id="events" aria-labelledby="events-title">
      <div className="wrap">
        <header className="head">
          <h2 id="events-title">Events</h2>
          <p>
            Jams, Workshops, Wettkämpfe und Vereinsabende. Was als Nächstes ansteht, steht hier. Neues kündigen wir
            zuerst auf <a href={ig} rel="noopener">Instagram</a> an.
          </p>
        </header>

        {events.length ? (
          <ol className="events" role="list">
            {events.map((e) => {
              const post = parsePost(e.link);
              return (
                <li className={`event${post ? " event--post" : ""}`} key={e.id}>
                  <time className="event__date" dateTime={e.date}>
                    <strong>{day(e.date)}</strong>
                    <span>{month(e.date)}</span>
                  </time>
                  <div className="event__body">
                    <h3>{e.title}</h3>
                    <When {...e} />
                    {e.place && <span className="event__place">{e.place}</span>}
                    {e.text && <p className="event__text">{e.text}</p>}
                    {post && (
                      <a className="btn btn--sm btn--line event__more" href={e.link} rel="noopener">Auf Instagram öffnen</a>
                    )}
                  </div>
                  {post ? (
                    <div className="event__post"><Post {...post} /></div>
                  ) : (
                    <>
                      {e.link && (
                        <a className="btn btn--sm btn--line event__link" href={e.link} rel="noopener">Mehr Infos</a>
                      )}
                      {e.image && <img className="event__img" src={e.image} alt="" loading="lazy" width="160" height="160" />}
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="events__empty">
            <p>Gerade ist kein Event angekündigt. Das nächste kommt bestimmt, folg uns, dann verpasst du es nicht.</p>
            <a className="btn btn--line" href={ig} rel="noopener">@team_alpha_bar folgen</a>
          </div>
        )}
      </div>
    </section>
  );
}
