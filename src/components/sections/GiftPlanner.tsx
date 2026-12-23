"use client";
import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { Mark } from "./Mark";

export function GiftPlanner({
  copy,
  email,
  inline = false,
}: {
  copy: Dictionary["giving"];
  email: string;
  inline?: boolean;
}) {
  const [monthly, setMonthly] = useState(false);
  const [fund, setFund] = useState(copy.options[0]);
  const [amount, setAmount] = useState("50");
  const review = useRef<HTMLDialogElement>(null);
  const money = (n: number) =>
    new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(n);
  const summary = [
    fund,
    monthly ? copy.monthly : copy.once,
    money(Number(amount)) + " " + copy.currency,
  ].join(" · ");
  return (
    <div className={inline ? "gift inline-gift" : "gift"}>
      <form
        aria-label={copy.title}
        onSubmit={(e) => {
          e.preventDefault();
          review.current?.showModal();
        }}
      >
        <h2>
          <Mark name="hand" size={34} />
          {copy.title}
        </h2>
        <div className="switcher">
          {[copy.once, copy.monthly].map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setMonthly(!!i)}
              aria-pressed={!!i === monthly}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="choice">
          <span className="sr-only">{copy.fund}</span>
          <select value={fund} onChange={(e) => setFund(e.target.value)}>
            {copy.options.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <Mark name="chevron" size={18} />
        </label>
        <label className="amount">
          <span>$</span>
          <input
            aria-label={copy.amount}
            type="number"
            inputMode="decimal"
            min="1"
            max="1000000"
            step=".01"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <small>{copy.currency}</small>
        </label>
        <button type="submit" className="aio-button">
          <Mark name="heart" />
          {copy.button}
        </button>
      </form>
      {inline && (
        <div className="amounts">
          {[25, 50, 100, 250].map((n) => (
            <button
              type="button"
              key={n}
              aria-pressed={Number(amount) === n}
              onClick={() => setAmount(String(n))}
            >
              ${n}
            </button>
          ))}
          <p>{copy.helper}</p>
        </div>
      )}
      <dialog ref={review} aria-labelledby="gift-review" data-lenis-prevent="">
        <h2 id="gift-review">{copy.review}</h2>
        <strong>{summary}</strong>
        {monthly && (
          <p>
            {copy.annual} · {money(Number(amount) * 12)}
          </p>
        )}
        <p>{copy.notice}</p>
        <p>{copy.policy}</p>
        <a
          className="aio-button"
          href={`mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(summary + "\n\n" + copy.body)}`}
        >
          <Mark name="mail" />
          {copy.enquire}
        </a>
        <button type="button" className="edit" onClick={() => review.current?.close()}>
          {copy.edit}
        </button>
      </dialog>
    </div>
  );
}
