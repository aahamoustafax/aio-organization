"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui";
import type { Campaign } from "@/content/campaign";
import { Mark } from "./Mark";

export function Appeals({
  slides,
  labels,
}: {
  slides: Campaign["slides"];
  labels: { titles: string[]; help: string; helpPath: string; dots: string };
}) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  if (!slide) return null;
  return (
    <section className="appeal" aria-labelledby="appeal-title">
      <Image
        className={index ? "story-image second" : "story-image"}
        src={slide.image}
        alt={slide.alt}
        fill
        sizes="100vw"
        fetchPriority="high"
        loading="eager"
        unoptimized
      />
      <Container>
        <div className="story-copy" aria-live="polite">
          <h1 id="appeal-title">
            {slide.lines[0]}
            <br /> {slide.lines[1]}
            <br />{" "}
            <em>
              {slide.lines[2]}
              <svg viewBox="0 0 240 19" aria-hidden="true" preserveAspectRatio="none">
                <path fill="currentColor" d="M1 17Q80 -10 232 8L239 11Q105 5 8 19Z" />
              </svg>
            </em>
          </h1>
          <p>{slide.description}</p>
          <div className="story-actions">
            <Link className="aio-button" href={slide.href}>
              <Mark name="heart" />
              {labels.titles[index]}
            </Link>
            <Link className="aio-button ghost" href={labels.helpPath}>
              {labels.help}
            </Link>
          </div>
        </div>
        <div className="story-dots" role="group" aria-label={labels.dots}>
          {slides.map((s, i) => (
            <button
              type="button"
              key={s.image}
              aria-label={s.lines.join(" ")}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
