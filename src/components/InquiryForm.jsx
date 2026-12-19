import { useId, useRef, useState } from "react";

/**
 * Inquiry form without a backend: validates, then opens the visitor's
 * mail app with a pre-filled e-mail. Swap `submit` for an API call later.
 *
 * fields: [{ name, label, type?, required?, autoComplete?, rows?, placeholder?, half?, options? }]
 * Consecutive `half` fields are paired in one row.
 */
export default function InquiryForm({ to, subject, title, hideTitle, hint, fine, fields }) {
  const uid = useId();
  const formRef = useRef(null);
  const [errors, setErrors] = useState([]);

  const submit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    const invalid = [...form.elements].filter((el) => el.willValidate && !el.checkValidity());
    if (invalid.length) {
      setErrors([...new Set(invalid.map((el) => el.name))]);
      invalid[0].focus();
      return;
    }
    setErrors([]);
    const data = new FormData(form);
    const lines = [...data].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
    const who = [data.get("Vorname"), data.get("Nachname")].filter(Boolean).join(" ");
    const subj = who ? `${subject} – ${who}` : subject;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  const id = (name) => `${uid}-${name}`;
  const invalid = (name) => (errors.includes(name) ? "true" : undefined);

  const renderField = (f) => {
    if (f.options) {
      return (
        <fieldset className="field" key={f.name}>
          <legend>{f.label}{f.required && " *"}</legend>
          <div className="chips">
            {f.options.map((o, i) => (
              <label key={o}>
                <input type="radio" name={f.name} value={o} required={f.required} defaultChecked={i === 0} />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
      );
    }
    const Tag = f.rows ? "textarea" : "input";
    return (
      <div className="field" key={f.name}>
        <label htmlFor={id(f.name)}>{f.label}{f.required && " *"}</label>
        <Tag
          id={id(f.name)}
          name={f.name}
          type={f.rows ? undefined : f.type || "text"}
          rows={f.rows}
          required={f.required}
          autoComplete={f.autoComplete}
          placeholder={f.placeholder}
          aria-invalid={invalid(f.name)}
        />
      </div>
    );
  };

  // group consecutive half-width fields into rows
  const blocks = [];
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    if (f.half && fields[i + 1]?.half) {
      blocks.push(<div className="row" key={f.name}>{renderField(f)}{renderField(fields[i + 1])}</div>);
      i++;
    } else blocks.push(renderField(f));
  }

  return (
    <form ref={formRef} className="card form reveal" onSubmit={submit} noValidate aria-labelledby={id("title")}>
      <h3 id={id("title")} className={hideTitle ? "sr-only" : undefined}>{title}</h3>
      {hint && <p className="form__hint">{hint}</p>}
      {blocks}
      {errors.length > 0 && <p className="form__error" role="alert">Bitte prüfe: {errors.join(", ")}.</p>}
      <button className="btn btn--block" type="submit">Anfrage senden</button>
      {fine && <p className="form__fine">{fine}</p>}
    </form>
  );
}
