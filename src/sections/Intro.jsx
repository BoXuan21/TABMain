import Img from "../components/Img.jsx";
import { PILLARS } from "../data.js";

export default function Intro() {
  return (
    <section className="section dark" aria-labelledby="what-title">
      <div className="wrap intro">
        <div>
          <h2 id="what-title">Was ist Calisthenics?</h2>
          <p>
            Das Wort kommt aus dem Griechischen und heißt ungefähr „schöne Kraft“. Trainiert wird mit dem eigenen
            Körpergewicht, an Stangen, Ringen und am Boden. Man braucht wenig Equipment, und jede und jeder kann
            anfangen.
          </p>
          <ul className="rows rows--list" role="list">
            {PILLARS.map((p) => (
              <li key={p.title}><strong>{p.title}</strong><span>{p.text}</span></li>
            ))}
          </ul>
        </div>
        <figure>
          <Img
            name="planche"
            sizes="(min-width: 900px) 40vw, 100vw"
            w={900}
            h={1350}
            alt="Athletin in der Planche auf Parallettes, im Hintergrund Wien."
          />
        </figure>
      </div>
    </section>
  );
}
