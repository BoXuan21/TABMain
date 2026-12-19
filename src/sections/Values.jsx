import { VALUES } from "../data.js";

export default function Values() {
  return (
    <section className="section dark values" aria-label="Wofür wir stehen">
      <ul className="wrap values__list" role="list">
        {VALUES.map((v) => (
          <li key={v.title}>
            <h2>{v.title}</h2>
            <p>{v.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
