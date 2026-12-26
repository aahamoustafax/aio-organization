import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui";
import type { Campaign } from "@/content/campaign";
import type { Dictionary } from "@/i18n/dictionaries";
import { Film } from "../motion/Film";
import { Mark } from "./Mark";
export function Appeals({
  slide,
  labels,
  copy,
  children,
}: {
  slide: Campaign["slides"][number];
  labels: {
    donate: string;
    help: string;
    helpPath: string;
    volunteer: string;
    volunteerPath: string;
  };
  copy: Dictionary["giving"];
  children: ReactNode;
}) {
  return (
    <section className="appeal cinema" aria-labelledby="appeal-title">
      <Container>
        <div className="story-copy">
          <Film copy={copy} poster={slide.image} alt={slide.alt} />
          <div className="travel">
            <i />
            {copy.from}
            <svg width="72" height="18" viewBox="0 0 72 18" aria-hidden="true">
              <path d="M0 14Q34 -9 70 13" stroke="currentColor" strokeDasharray="3 3" fill="none" />
              <path fill="currentColor" d="m28 4 6-1-4-3h4l6 3 6 1-6 1-6 4h-4l4-4-6 1z" />
            </svg>
            {copy.to}
            <i />
          </div>
          <h1 id="appeal-title">
            {slide.lines[0]} <br />
            {slide.lines[1]} <br />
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
              <Mark name="heart" size={17} />
              {labels.donate}
            </Link>
            <Link className="aio-button ghost" href={labels.helpPath}>
              <Mark name="people" size={18} />
              {labels.help}
            </Link>
            <Link className="aio-button join" href={labels.volunteerPath}>
              {labels.volunteer} <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="film-info">
            <a href="#estimate">{copy.showImpact} ↓</a>
          </div>
        </div>
        {children}
      </Container>
    </section>
  );
}
