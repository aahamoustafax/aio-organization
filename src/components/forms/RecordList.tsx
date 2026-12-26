"use client";
import { useState, type ReactNode } from "react";

export function RecordList({
  items,
  labels,
  admin,
}: {
  items: { id: string; status: string; content: ReactNode }[];
  labels: { history: string; status: string; email: string; area: string; skills: string };
  admin: boolean;
}) {
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const options = [...new Set(items.map((i) => i.status))];
  // Search the already authorized, rendered records locally. Keep all form state intact.
  const [matches, setMatches] = useState<Set<string> | null>(null);
  const shown = items.filter(
    (i) => (!status || i.status === status) && (!matches || matches.has(i.id)),
  );
  return (
    <div className="bank-records">
      <div className="record-tools">
        <label>
          {labels.status}
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">{labels.history}</option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        {admin && (
          <label>
            {labels.email} · {labels.area} · {labels.skills}
            <input
              type="search"
              autoComplete="off"
              value={query}
              onChange={(e) => {
                const q = e.target.value;
                setQuery(q);
                const needle = q.trim().toLocaleLowerCase();
                if (!needle) {
                  setMatches(null);
                  return;
                }
                const cards = e.target
                  .closest(".bank-records")!
                  .querySelectorAll<HTMLElement>("[data-record]");
                setMatches(
                  new Set(
                    Array.from(cards)
                      .filter((node) =>
                        [...node.querySelectorAll("summary,dd,p")].some((el) =>
                          el.textContent?.toLocaleLowerCase().includes(needle),
                        ),
                      )
                      .map((node) => node.dataset.record!),
                  ),
                );
              }}
            />
          </label>
        )}
        <output>
          {shown.length} / {items.length}
        </output>
      </div>
      {items.map((i) => (
        <div key={i.id} data-record={i.id} hidden={!shown.includes(i)}>
          {i.content}
        </div>
      ))}
    </div>
  );
}
