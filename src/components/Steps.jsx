export default function Steps({ items, inline = false, label }) {
  return (
    <ol className={`steps reveal${inline ? " steps--inline" : ""}`} aria-label={label}>
      {items.map((s) => (
        <li key={s.title}><strong>{s.title}</strong><span>{s.text}</span></li>
      ))}
    </ol>
  );
}
