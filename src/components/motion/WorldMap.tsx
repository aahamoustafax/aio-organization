"use client";
import Link from "next/link";
import { useState } from "react";
import type { journey } from "@/lib/content";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/config";
import { InView } from "./InView";
import { Mark } from "../sections/Mark";

export function WorldMap({ places, locale }: { places: typeof journey.places; locale: Locale }) {
  const [selected, select] = useState(0);
  const place = places[selected]!;
  return (
    <div className="route-layout">
      <InView className="route-chart" animateOnLoad>
        <svg aria-hidden="true" viewBox="0 0 1000 420">
          <path className="flight" d="M278 120 Q490 -72 683 146" pathLength="1" fill="none" />
          <path className="glint" d="M278 120 Q490 -72 683 146" pathLength="1" fill="none" />
        </svg>
        {places.map((p, i) => (
          <button
            key={p.href}
            aria-controls="place-focus"
            aria-pressed={selected === i}
            onClick={() => select(i)}
            type="button"
          >
            <span aria-hidden="true" />
            <strong>{p.name}</strong>
          </button>
        ))}
      </InView>
      <div className="route-copy" id="place-focus" aria-live="polite" aria-atomic="true">
        <span>
          <Mark name="pin" size={17} />
          {place.status}
        </span>
        <h3>{selected === 0 ? place.name + " · " + place.region : place.region}</h3>
        <p>{place.text}</p>
        <Link href={localePath(locale, place.href)}>{place.action}</Link>
      </div>
    </div>
  );
}
