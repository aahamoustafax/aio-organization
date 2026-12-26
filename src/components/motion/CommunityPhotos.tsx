"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { photos as photoList } from "@/content/collection";
import { Container } from "@/components/ui";
export function CommunityPhotos({
  copy: c,
  photos,
}: {
  photos: typeof photoList;
  copy: Dictionary["stories"];
}) {
  const row = useRef<HTMLDivElement>(null);
  const [auto, setAuto] = useState(false);
  const [hover, setHover] = useState(false);
  const [index, setIndex] = useState(0);
  function move(step: number) {
    const el = row.current!;
    const first = el.children[0] as HTMLElement;
    const max = el.scrollWidth - el.clientWidth;
    const stops = [
      ...Array.from(el.children)
        .map((child) => (child as HTMLElement).offsetLeft - first.offsetLeft)
        .filter((x) => x < max - 2),
      max,
    ];
    const next =
      step > 0
        ? (stops.find((x) => x > el.scrollLeft + 2) ?? 0)
        : (stops.reverse().find((x) => x < el.scrollLeft - 2) ?? max);
    el.scrollTo({
      left: next,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAuto(!mq.matches);
    const id = window.requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(id);
      mq.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => {
    if (!auto || hover) return;
    const timer = setInterval(() => {
      const rect = row.current?.getBoundingClientRect();
      if (!document.hidden && rect && rect.top < innerHeight && rect.bottom > 0) move(1);
    }, 4400);
    return () => clearInterval(timer);
  }, [auto, hover]);
  return (
    <section id="volunteer-gallery" className="photo-stories" aria-labelledby="stories-title">
      <Container>
        <div className="section-heading">
          <div>
            <span className="kicker">{c.label}</span>
            <h2 id="stories-title">{c.title}</h2>
          </div>
          <div className="photo-controls">
            <button
              type="button"
              aria-label={c.prev}
              onClick={() => {
                setAuto(false);
                move(-1);
              }}
            >
              ←
            </button>
            <button
              type="button"
              aria-label={auto ? c.pause : c.play}
              onClick={() => setAuto(!auto)}
            >
              {auto ? "Ⅱ" : "▶"}
            </button>
            <button
              type="button"
              aria-label={c.next}
              onClick={() => {
                setAuto(false);
                move(1);
              }}
            >
              →
            </button>
          </div>
        </div>
        <div
          ref={row}
          className="photo-row"
          role="group"
          tabIndex={0}
          aria-label={c.label}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setAuto(false)}
          onPointerDown={() => setAuto(false)}
          onScroll={(e) => {
            const el = e.currentTarget;
            setIndex(
              Math.round((el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)) * 100),
            );
          }}
        >
          {photos.map(([image, title, alt], i) => (
            <figure key={image}>
              <Image
                src={"/images/" + image + ".webp"}
                fill
                unoptimized
                alt={alt}
                sizes="(max-width:700px) 85vw,450px"
              />
              <figcaption>
                <span>0{i + 1}</span>
                {title}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="photo-meter">
          <i style={{ left: index * 0.72 + "%" }} />
        </div>
      </Container>
    </section>
  );
}
