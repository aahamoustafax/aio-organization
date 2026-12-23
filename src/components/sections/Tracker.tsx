"use client";
import { useState } from "react";
import Link from "next/link";
import type { plan as projectPlan } from "@/content/community";
import type { Dictionary } from "@/i18n/dictionaries";
export function Tracker({
  copy: c,
  governance,
  plan,
}: {
  copy: Dictionary["stories"];
  governance: string;
  plan: typeof projectPlan;
}) {
  const [index, setIndex] = useState(0);
  const [date, title, body] = plan.quarters[index]!;
  return (
    <div className="project-track">
      <h3>{c.track}</h3>
      <div className="phases">
        {plan.quarters.map(([dates, name], i) => (
          <button type="button" key={dates} aria-pressed={index === i} onClick={() => setIndex(i)}>
            <b>Q{i + 1}</b>
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <strong>
          {date} 2027 · {c.status}
        </strong>
        <h4>{title}</h4>
        <p>{body}</p>
      </div>
      <Link className="text-link" href={governance}>
        {c.reports} ↗
      </Link>
    </div>
  );
}
