"use client";
import { useState, useSyncExternalStore } from "react";
import type { copy } from "@/lib/content";

const subscribe = () => () => {};

export function ServiceProgress({
  levels,
  verified,
  next,
  title,
  minutes,
}: {
  levels: typeof copy.levels;
  verified: string;
  next: string;
  title: string;
  minutes?: number;
}) {
  const [trial, setTrial] = useState(0);
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const value = minutes === undefined ? trial * 60 : minutes;
  const hours = Number((value / 60).toFixed(2));
  const current = levels.filter(([n]) => value >= n * 60).at(-1);
  const target = levels.find(([n]) => value < n * 60);
  return (
    <div className="service-progress">
      <span>{title}</span>
      <div aria-live="polite">
        <strong>
          {hours} <small>{verified}</small>
        </strong>
        {current && <b>{current[1]}</b>}
        {target && (
          <div>
            {next} · {Number((target[0] - value / 60).toFixed(2))} ({target[1]})
          </div>
        )}
      </div>
      {minutes === undefined ? (
        <input
          aria-label={verified}
          min={0}
          max={levels.at(-1)![0]}
          step={1}
          type="range"
          disabled={!ready}
          value={trial}
          onChange={(e) => setTrial(Number(e.target.value))}
        />
      ) : (
        <progress
          aria-label={verified}
          value={value}
          max={Math.max(value, (target?.[0] ?? levels.at(-1)![0]) * 60)}
        />
      )}
      <div className="hour-marks" aria-hidden="true">
        {levels.map(([n]) => (
          <span data-reached={value >= n * 60} key={n}>
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
