"use client";
import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { beginGift } from "@/actions/giving";
import { GiftImpact } from "./GiftImpact";
import { cents, money, presets } from "@/lib/donations/estimate";
import { Appeals } from "./Appeals";
import type { Campaign } from "@/content/campaign";
import en from "@/i18n/messages/en.json";
import { Mark } from "./Mark";

export function GiftPlanner({
  copy,
  email,
  frame,
  children,
  mode,
}: {
  copy: Dictionary["giving"];
  email: string;
  children?: React.ReactNode;
  frame?: {
    slide: Campaign["slides"][number];
    labels: {
      donate: string;
      help: string;
      helpPath: string;
      volunteer: string;
      volunteerPath: string;
    };
  };
  mode: "live" | "test" | "off";
}) {
  const [copied, setCopied] = useState(false);
  const [monthly, setMonthly] = useState(false);
  const [fund, setFund] = useState(copy.options[0]);
  const [amount, setAmount] = useState("20");
  const formRef = useRef<HTMLFormElement>(null);
  const [dedicate, setDedicate] = useState(false);
  const [name, setName] = useState("");
  const [kind, setKind] = useState(copy.honour);
  const [comment, setComment] = useState("");
  const [writing, setWriting] = useState(false);
  const dedication = dedicate && name.trim() ? kind + " " + name.trim() : undefined;
  const note = writing ? comment.trim() || undefined : undefined;
  const gift = cents(amount);
  function focusGift() {
    formRef.current?.scrollIntoView({ block: "center" });
    formRef.current?.focus({ preventScroll: true });
  }
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const attempt = useRef("");
  const enabled = mode !== "off";
  async function checkout() {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      const url = await beginGift({
        amount,
        fund: en.giving.options[copy.options.indexOf(fund!)],
        monthly,
        dedication,
        comment: note,
        attempt: attempt.current,
      });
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

  const summary = [
    fund,
    monthly ? copy.monthly : copy.once,
    money(gift ?? 0) + " " + copy.currency,
  ].join(" · ");
  const form = (
    <div className="gift gift-card">
      <form
        id="gift"
        ref={formRef}
        tabIndex={-1}
        aria-label={copy.donationForm}
        onSubmit={(e) => {
          e.preventDefault();
          if (!gift || (dedicate && !dedication)) return;
          if (enabled) attempt.current = crypto.randomUUID();
          setCopied(false);
          setFailed(false);
          review.current?.showModal();
        }}
      >
        <h2>
          <Mark name="hand" size={28} />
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
              {i === 1 && <Mark name="heart" size={16} />}
              {label}
            </button>
          ))}
        </div>
        <div className="presets" role="group" aria-label={copy.quick}>
          {presets.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={Number(amount) === n}
              onClick={() => setAmount(String(n))}
            >
              ${n}
            </button>
          ))}
        </div>
        <label className="other-amount" htmlFor="custom-donation">
          {copy.own}
        </label>
        <label className="amount">
          <span>$</span>
          <input
            id="custom-donation"
            aria-label={copy.amount}
            onFocus={(e) => e.target.select()}
            type="number"
            inputMode="decimal"
            min="1"
            max="999999.99"
            step=".01"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <small>
            {copy.currency}
            {monthly ? " " + copy.perMonth : ""}
          </small>
        </label>
        {amount && !gift && <small role="alert">{copy.amountError}</small>}
        {monthly && gift && (
          <div className="year">
            <span>{copy.annual}</span>
            <b>{money(gift * 12)}</b>
          </div>
        )}
        <label className="choice">
          <span>{copy.designate}</span>
          <select aria-label={copy.fund} value={fund} onChange={(e) => setFund(e.target.value)}>
            {copy.options.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <Mark name="chevron" size={18} />
        </label>
        <div className="personal">
          <label className="check">
            <input
              type="checkbox"
              checked={dedicate}
              onChange={(e) => setDedicate(e.target.checked)}
            />
            {copy.dedicate}
          </label>
          <button type="button" aria-expanded={writing} onClick={() => setWriting(!writing)}>
            {writing ? "− " : "+ "}
            {copy.comment}
          </button>
        </div>
        {dedicate && (
          <div className="tribute-fields">
            <select
              aria-label={copy.dedicate}
              value={kind}
              onChange={(e) => setKind(e.target.value)}
            >
              <option>{copy.honour}</option>
              <option>{copy.memory}</option>
            </select>
            <input
              type="text"
              required
              pattern=".*\S.*"
              maxLength={55}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={copy.name}
              aria-label={copy.name}
            />
          </div>
        )}
        {writing && (
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            aria-label={copy.message}
            maxLength={200}
            placeholder={copy.message}
          />
        )}
        {(dedicate || writing) && (
          <small>
            {copy.privateNote} {enabled && copy.stripeNote}
          </small>
        )}
        <button type="submit" className="aio-button">
          <Mark name="heart" size={18} />
          {copy.button}
        </button>
        <small>{enabled ? copy.liveHelp : monthly ? copy.notice : copy.helper}</small>
      </form>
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
            {copy.annual} · {money((gift ?? 0) * 12)}
          </p>
        )}
        {dedication && <p>{dedication}</p>}
        {note && <p>{note}</p>}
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
            {monthly ? (
              <p>{copy.notice}</p>
            ) : (
              <>
                <p>{copy.verifyAmount}</p>
                <button
                  className="text-link"
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(((gift ?? 0) / 100).toFixed(2));
                      setCopied(true);
                    } catch {
                      setCopied(false);
                    }
                  }}
                >
                  {copied ? copy.copied : copy.copyAmount} · {money(gift ?? 0)}
                </button>
                <p>{copy.noReceipt}</p>
                <a
                  className="aio-button"
                  referrerPolicy="no-referrer"
                  href={
                    gift
                      ? `https://buy.stripe.com/4gM28reRialbfpydfh1B600?prefilled_amount=${gift}`
                      : undefined
                  }
                >
                  {copy.publicLink} <bdi dir="ltr">{money(gift ?? 0)}</bdi>
                </a>
                <p>{copy.separate}</p>
              </>
            )}
            <a
              className={monthly ? "aio-button" : "secondary-email"}
              href={`mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent([summary, dedication, note, copy.body].filter(Boolean).join("\n\n"))}`}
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

  const impact = (
    <GiftImpact
      amount={amount}
      monthly={monthly}
      change={(next, m) => {
        setAmount(next);
        setMonthly(m);
      }}
      copy={copy}
      focusGift={focusGift}
    />
  );
  return frame ? (
    <>
      <Appeals {...frame} copy={copy}>
        {form}
      </Appeals>
      {children}
      <div className="give-width">{impact}</div>
    </>
  ) : (
    <div className="dedicated-giving">
      {form}
      {impact}
    </div>
  );
}
