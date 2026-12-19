import { GALLERY } from "../data.js";

export default function Gallery() {
  return (
    <section className="gallery" aria-label="Eindrücke">
      <ul className="gallery__track" role="list">
        {GALLERY.map((g) => (
          <li key={g.img}>
            <img src={`/assets/img/${g.img}-sm.webp`} alt={g.alt} loading="lazy" width={g.w} height={g.h} />
          </li>
        ))}
      </ul>
    </section>
  );
}
