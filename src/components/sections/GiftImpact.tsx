import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { estimate, money, memberships } from "@/lib/donations/estimate";
import { Mark } from "./Mark";

export function GiftImpact({
  copy: c,
  amount,
  monthly,
  change,
  focusGift,
}: {
  copy: Dictionary["giving"];
  amount: string;
  monthly: boolean;
  change: (amount: string, monthly: boolean) => void;
  focusGift: () => void;
}) {
  const [people, setPeople] = useState(5);
  const [unit, setUnit] = useState("");
  const [level, setLevel] = useState(1);
  const data = estimate(amount, monthly, people, unit);
  const tier = memberships[level]!;
  return (
    <>
      <section className="impact-lab" id="estimate" aria-labelledby="impact-title">
        <div>
          <span className="kicker">{c.showImpact}</span>
          <h2 id="impact-title">{c.impactTitle}</h2>
          <p>{c.impactLead}</p>
          <div className="control-row">
            <label htmlFor="your-gift">{c.giftFor}</label>
            <input
              id="your-gift"
              value={amount}
              type="number"
              min="1"
              max="999999.99"
              step=".01"
              inputMode="decimal"
              onChange={(e) => change(e.target.value, monthly)}
            />
          </div>
          <input
            aria-label={c.adjust}
            type="range"
            min="1"
            max="1000"
            value={Math.min(1000, Math.round(Number(amount)))}
            onChange={(e) => change(e.target.value, monthly)}
          />
          <div className="control-row">
            <label htmlFor="group-size">{c.count}</label>
            <strong>{people}</strong>
          </div>
          <input
            id="group-size"
            type="range"
            min="1"
            max="100"
            value={people}
            onChange={(e) => setPeople(Number(e.target.value))}
          />
          <label className="check">
            <input
              type="checkbox"
              checked={monthly}
              onChange={(e) => change(amount, e.target.checked)}
            />
            {c.monthlyOption}
          </label>
        </div>
        <div className="pool">
          <Mark name="people" size={35} />
          <p>{monthly ? c.annualGroup : c.onceGroup}</p>
          <div aria-live="polite">
            {data ? (
              <>
                <strong>{money(data.total)}</strong>
                <span>
                  {people} × {money(data.gift)}
                  {monthly ? " × 12" : ""} {c.currency}
                </span>
              </>
            ) : (
              <span>{c.amountError}</span>
            )}
          </div>
          <details>
            <summary>{c.budget}</summary>
            <label>
              {c.cost}
              <input
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                inputMode="decimal"
                min=".01"
                max="999999.99"
                step=".01"
                type="number"
                placeholder={c.costHint}
              />
            </label>
            {unit && data && (
              <b aria-live="polite">
                {data.items === null
                  ? c.invalidCost
                  : data.items.toLocaleString("en-CA") + " " + c.items}
              </b>
            )}
            <p>{c.budgetNote}</p>
          </details>
          <button type="button" onClick={focusGift} className="aio-button">
            {c.apply} {data ? money(data.gift) : ""} →
          </button>
          <small>{c.illustration}</small>
        </div>
      </section>
      <section className="circle-club" aria-labelledby="circle-title" id="hope-circle">
        <div>
          <span className="kicker">{c.monthlyBadge}</span>
          <h2 id="circle-title">{c.circle}</h2>
          <p>
            {c.monthlyLead} {c.monthlyDetail}
          </p>
        </div>
        <div>
          <div className="tiers">
            {memberships.map((m, i) => (
              <button type="button" key={m} aria-pressed={level === i} onClick={() => setLevel(i)}>
                ${m}
              </button>
            ))}
          </div>
          <div className="member" aria-live="polite">
            <Mark name="heart" size={30} />
            <div>
              <b>{c.levels[level]}</b>
              <span>
                ${tier} {c.perMonth} · {money(tier * 1200)} {c.perYear}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="aio-button"
            onClick={() => {
              change(String(tier), true);
              focusGift();
            }}
          >
            {c.chooseMonthly} →
          </button>
        </div>
      </section>
    </>
  );
}
