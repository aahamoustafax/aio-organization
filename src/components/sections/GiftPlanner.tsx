"use client";
import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { beginGift } from "@/actions/giving";
import { Mark } from "./Mark";

export function GiftPlanner({
  copy,
  email,
  inline = false,
  mode,
}: {
  copy: Dictionary["giving"];
  email: string;
  inline?: boolean;
  mode: "live" | "test" | "off";
}) {
  const [monthly, setMonthly] = useState(false);
  const [fund, setFund] = useState(copy.options[0]);
  const [amount, setAmount] = useState("50");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const attempt = useRef("");
  const enabled = mode !== "off";
  async function checkout() {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      const url = await beginGift({ amount, fund, monthly, attempt: attempt.current });
      if (url) {
        window.location.assign(url);
        return;
      }
    } catch {
      /* Keep the selection for a retry. */
    }
    setFailed(true);
    setBusy(false);
  }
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
          if (enabled) attempt.current = crypto.randomUUID();
          setFailed(false);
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
            max="999999.99"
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
          <p>{enabled ? copy.liveHelp : copy.helper}</p>
        </div>
      )}
      <dialog
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
        ref={review}
        aria-labelledby="gift-review"
        data-lenis-prevent=""
      >
        <h2 id="gift-review">{copy.review}</h2>
        <strong>{summary}</strong>
        {monthly && (
          <p>
            {copy.annual} · {money(Number(amount) * 12)}
          </p>
        )}
        {enabled ? (
          <>
            {mode === "test" && <strong>{copy.sandbox}</strong>}
            <p>{copy.live}</p>
            {monthly && <p>{copy.monthlyNotice}</p>}
            <p>{copy.livePolicy}</p>
            {failed && (
              <p role="alert">
                {copy.failed} <a href={"mailto:" + email}>{email}</a>
              </p>
            )}
            <button type="button" disabled={busy} className="aio-button" onClick={checkout}>
              {busy ? copy.busy : copy.secure}
            </button>
          </>
        ) : (
          <>
            <p>{copy.notice}</p>
            <p>{copy.policy}</p>
            <a
              className="aio-button"
              href={`mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(summary + "\n\n" + copy.body)}`}
            >
              <Mark name="mail" />
              {copy.enquire}
            </a>
          </>
        )}
        <button
          type="button"
          disabled={busy}
          className="edit"
          onClick={() => review.current?.close()}
        >
          {copy.edit}
        </button>
      </dialog>
    </div>
  );
}
