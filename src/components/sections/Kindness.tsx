"use client";
import { useState, useRef } from "react";
import { type wishes as messages, tributes } from "@/content/collection";
import { Container } from "@/components/ui";
import type { Dictionary } from "@/i18n/dictionaries";
import { Mark } from "./Mark";
export function Kindness({
  copy: c,
  email,
  wishes,
}: {
  wishes: typeof messages;
  copy: Dictionary["stories"];
  email: string;
}) {
  const [name, setName] = useState("");
  const [index, setIndex] = useState(0);
  const card = useRef<SVGSVGElement>(null);
  const message = wishes[index]!;
  const cut = message.lastIndexOf(" ", Math.round(message.length * 0.58));
  function save() {
    const svg = card.current!.cloneNode(true) as SVGSVGElement;
    const style = getComputedStyle(card.current!);
    for (const color of ["ink", "cta", "brand-sky", "on-primary", "primary", "accent"])
      svg.style.setProperty("--color-" + color, style.getPropertyValue("--color-" + color));
    svg.setAttribute("width", "1080");
    svg.setAttribute("height", "810");
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(svg)], {
        type: "image/svg+xml;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "AIO-heart.svg";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section className="kindness" aria-labelledby="wall-title">
      <Container>
        <div>
          <span className="kicker">{c.wallLabel}</span>
          <h2 id="wall-title">{c.wall}</h2>
          <p>{c.wallText}</p>
          <small>{c.choose}</small>
          <div className="hearts">
            {wishes.map((w, i) => (
              <button
                type="button"
                key={w}
                aria-pressed={i === index}
                aria-label={w}
                title={w}
                onClick={() => setIndex(i)}
              >
                <Mark name="heart" size={24} />
              </button>
            ))}
          </div>
          <input
            type="text"
            value={name}
            maxLength={22}
            placeholder={c.input}
            aria-label={c.input}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="story-actions">
            <button type="button" className="aio-button" onClick={save}>
              {c.download} ↓
            </button>
            <a
              className="text-link"
              href={
                "mailto:" +
                email +
                "?subject=" +
                encodeURIComponent(c.subject) +
                "&body=" +
                encodeURIComponent(c.request)
              }
            >
              {c.review}
            </a>
          </div>
          <small>{c.privacy}</small>
        </div>
        <div className="tribute-card" aria-live="polite">
          <svg
            ref={card}
            viewBox="0 0 480 360"
            role="img"
            aria-label={[name, message].join(" ")}
            xmlns="http://www.w3.org/2000/svg"
            fontFamily="Georgia,serif"
            textAnchor="middle"
            fill="var(--color-on-primary)"
          >
            <defs>
              <radialGradient id="inkGlow" cy="0.1" r="1">
                <stop stopColor="var(--color-accent)" />
                <stop offset="1" stopColor="var(--color-ink)" />
              </radialGradient>
              <path id="heartCard" d="M0 22C-55 -12 -15 -40 0 -19C15 -40 55 -12 0 22Z" />
            </defs>
            <rect width="480" height="360" fill="url(#inkGlow)" rx="24" />
            {[85, 111, 136, 162, 197, 235, 277].map((r, i) => (
              <g key={r}>
                <circle
                  cx="240"
                  cy="80"
                  r={r}
                  fill="none"
                  stroke="var(--color-brand-sky)"
                  opacity=".17"
                />
                {[-1, 1].map((n) => (
                  <use
                    key={n}
                    href="#heartCard"
                    fill={i % 2 ? "var(--color-cta)" : "var(--color-brand-sky)"}
                    transform={
                      "translate(" +
                      (240 + n * r * 0.88) +
                      " " +
                      (80 + (i % 2 ? 1 : -1) * r * 0.475) +
                      ") scale(.23)"
                    }
                  />
                ))}
              </g>
            ))}
            <use
              href="#heartCard"
              transform="translate(240 80) scale(1.18)"
              fill="var(--color-cta)"
            />
            <text x="240" y="148" fontSize="16" fontStyle="italic">
              {c.dedicated}
            </text>
            <text x="240" y="190" fontSize={name.length > 14 ? 18 : 31} fontWeight="bold">
              {name.trim() || "♡"}
            </text>
            <text x="240" y="234" fontSize={Math.min(19, 680 / Math.max(1, cut))}>
              {message.slice(0, cut)}
            </text>
            <text x="240" y="259" fontSize={Math.min(19, 680 / Math.max(1, message.length - cut))}>
              {message.slice(cut + 1)}
            </text>
            <text
              x="240"
              y="326"
              fontFamily="Arial,sans-serif"
              fontWeight="bold"
              fontSize="12"
              letterSpacing="1.4"
            >
              AZAN INTERNATIONAL ORGANIZATION
            </text>
          </svg>
          <small>{c.preview}</small>
        </div>
        {tributes.length > 0 && (
          <div>
            <h3>{c.publicLabel}</h3>
            {tributes.map((t) => (
              <blockquote key={t.message}>
                {t.message}
                <cite>{t.alias}</cite>
              </blockquote>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
