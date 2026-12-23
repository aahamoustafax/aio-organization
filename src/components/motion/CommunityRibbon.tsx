"use client";
import Link from "next/link";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { Mark } from "../sections/Mark";

export function CommunityRibbon({ labels, plan }: { labels: Dictionary["ribbon"]; plan: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <aside className="action-ribbon" aria-label={labels.name}>
      <div className="ribbon-wrap">
        <Link className="ribbon-label" href={plan}>
          <Mark name="heart" size={16} />
          {labels.name}
        </Link>
        <div className="ribbon-window" tabIndex={0} role="group" aria-label={labels.name}>
          <div className="ribbon-track" data-paused={paused}>
            {[0, 1].map((n) => (
              <ul key={n} aria-hidden={n === 1}>
                {labels.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? labels.play : labels.pause}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M5 3v14l12-7z" : "M5 4h3v12H5zM12 4h3v12h-3z"} />
          </svg>
        </button>
      </div>
    </aside>
  );
}
