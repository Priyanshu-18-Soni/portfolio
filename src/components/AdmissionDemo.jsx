"use client";

import { useState } from "react";

export default function AdmissionDemo({ demo }) {
  const { fields } = demo;
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map(({ id, initial }) => [id, initial]))
  );
  const prediction = fields.reduce(
    (sum, { id, weight }) => sum + weight * values[id], demo.intercept
  );
  const percent = Math.max(0, Math.min(100, prediction * 100)).toFixed(1);

  function change(event) {
    const { id, value } = event.target;
    setValues(previous => ({ ...previous, [id]: Number(value) }));
  }

  function control({ id, label, min, max, step }) {
    if (id === "research") {
      return (
        <div key={id} className="control">
          <label htmlFor={id}>{label}</label>
          <select id={id} value={values[id]} onChange={change}>
            {demo.researchOptions.map((option, i) => <option key={option} value={i}>{option}</option>)}
          </select>
        </div>
      );
    }
    return (
      <div key={id} className="control">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{values[id]}</output>
        <input type="range" id={id} min={min} max={max} step={step}
          value={values[id]} onChange={change} />
      </div>
    );
  }

  const primary = fields.filter(({ id }) => id === "gre" || id === "cgpa");
  return (
    <aside className="demo" aria-labelledby="demo-title">
      <h2 id="demo-title">{demo.title}</h2>
      <div className="result">
        <span id="estimate-label">{demo.result}</span>
        <output aria-labelledby="estimate-label" htmlFor={fields.map(f => f.id).join(" ")}>
          {percent}%
        </output>
      </div>
      {primary.map(control)}
      <details>
        <summary>{demo.more}</summary>
        {fields.filter(field => !primary.includes(field)).map(control)}
      </details>
      <p className="footnote">{demo.footnote}</p>
    </aside>
  );
}
