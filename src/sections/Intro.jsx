import Img from "../components/Img.jsx";
import { PILLARS } from "../data.js";

export default function Intro() {
  return (
    <section className="section intro wrap" aria-labelledby="what-title">
      <div className="intro__text reveal">
        <p className="eyebrow">Was ist Calisthenics?</p>
        <h2 id="what-title">Die schöne Kraft.</h2>
        <p>
          Der Begriff kommt aus dem Griechischen – <em>kalos</em> (schön) und <em>sthenos</em> (Kraft). Trainiert
          wird mit dem eigenen Körpergewicht, an Stangen, Ringen und am Boden. Das Beste daran:{" "}
          <strong>jede*r kann es machen.</strong>
        </p>
        <ul className="pillars" role="list">
          {PILLARS.map((p) => (
            <li key={p.title}><strong>{p.title}</strong><span>{p.text}</span></li>
          ))}
        </ul>
      </div>
      <figure className="intro__media reveal">
        <Img
          name="planche"
          sizes="(min-width: 900px) 40vw, 100vw"
          w={900}
          h={1350}
          alt="Athletin in der Planche auf Parallettes, im Hintergrund die Skyline von Wien."
        />
      </figure>
    </section>
  );
}
