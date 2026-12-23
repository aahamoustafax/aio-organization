"use client";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { estimateZakat } from "@/lib/zakat";
const money = (value: number) =>
  new Intl.NumberFormat("en-CA", { currency: "CAD", style: "currency" }).format(value);
export function Zakat({ copy: c }: { copy: Dictionary["zakat"] }) {
  const [mode, setMode] = useState(0);
  const [price, setPrice] = useState("");
  const [values, setValues] = useState<string[]>(c.fields.map(() => ""));
  const total = estimateZakat(
    values.slice(0, -1).map(Number),
    Number(values.at(-1)),
    Number(price) * [1, 87.48, 612.36][mode]!,
  );
  return (
    <section className="tool duo">
      <div>
        <h2>{c.assets}</h2>
        <p>{c.hint}</p>
        <div className="inputs">
          {c.fields.map((field, index) => (
            <label key={field}>
              {field}
              <span className="field">
                $
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step=".01"
                  placeholder="0.00"
                  value={values[index]}
                  onChange={(e) =>
                    setValues(values.map((v, i) => (i === index ? e.target.value : v)))
                  }
                />
              </span>
            </label>
          ))}
        </div>
        <h3>{c.threshold}</h3>
        <p>{c.method}</p>
        <div className="switcher">
          {c.modes.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={mode === i}
              onClick={() => {
                setPrice("");
                setMode(i);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <label>
          {c.prices[mode]}
          <span className="field">
            $
            <input
              type="number"
              min="0.01"
              step="any"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
            />
          </span>
        </label>
      </div>
      <div>
        <div className="result" aria-live="polite">
          <h2>{c.result}</h2>
          {total ? (
            <>
              <p>
                {c.net}
                <strong>{money(total.net)}</strong>
              </p>
              <p>
                {c.threshold}
                <strong>{total.nisab ? money(total.nisab) : "—"}</strong>
              </p>
              <output>{total.due === null ? "—" : money(total.due)}</output>
              <span>
                {total.due === null ? c.missing : total.net < total.nisab ? c.below : c.above}
              </span>
            </>
          ) : (
            <p>{c.invalid}</p>
          )}
        </div>
        <button
          type="button"
          className="edit"
          onClick={() => {
            setPrice("");
            setMode(0);
            setValues(c.fields.map(() => ""));
          }}
        >
          {c.reset}
        </button>
        <p>{c.disclaimer}</p>
        <a
          className="text-link"
          href="https://www.islamicreliefcanada.org/our-work/zakat_calculator"
          rel="noreferrer"
        >
          {c.source}
        </a>
      </div>
    </section>
  );
}
