"use client";
import { useState, type ReactNode } from "react";

export function VolunteerShelf({
  labels,
  items,
}: {
  labels: string[];
  items: { group: number; id: string; card: ReactNode }[];
}) {
  const [selected, setSelected] = useState(0);
  const visible = items.filter((item) => selected === 0 || item.group === selected);
  return (
    <>
      <div className="vol-filters" role="group" aria-labelledby="volunteer-picker">
        {labels.map((label, i) => (
          <button
            key={i}
            type="button"
            aria-controls="volunteer-shelf"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="bank-cards" id="volunteer-shelf" aria-live="polite">
        {visible.map((item) => (
          <div className={item.group === 3 ? "vol-shortcut" : "vol-product"} key={item.id}>
            {item.card}
          </div>
        ))}
      </div>
    </>
  );
}
