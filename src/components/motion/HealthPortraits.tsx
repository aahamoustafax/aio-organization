"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Portrait = { image: string; title: string; href: string };
export function HealthPortraits({
  slides,
  pause,
  play,
}: {
  slides: Portrait[];
  pause: string;
  play: string;
}) {
  const [current, setCurrent] = useState(0);
  const [running, setRunning] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const group = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => setRunning(!mq.matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(group.current!);
    const raf = requestAnimationFrame(reset);
    mq.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      mq.removeEventListener("change", reset);
    };
  }, []);
  useEffect(() => {
    if (!visible || hover || !running) return;
    const timer = setInterval(() => {
      if (!document.hidden) setCurrent((i) => (i + 1) % slides.length);
    }, 5600);
    return () => clearInterval(timer);
  }, [visible, hover, running, slides.length]);
  function choose(n: number) {
    setRunning(false);
    setCurrent((n + slides.length) % slides.length);
  }
  return (
    <div ref={group} className="portrait-group">
      <div
        className="portraits"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onTouchStart={(e) => {
          const t = e.touches[0];
          swiped.current = false;
          touch.current = t ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0],
            start = touch.current;
          if (!start || !t) return;
          const dx = t.clientX - start.x;
          if (Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(t.clientY - start.y)) {
            const dir = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1;
            choose(current - Math.sign(dx) * dir);
            swiped.current = true;
          }
        }}
      >
        {slides.map((slide, i) => (
          <button
            type="button"
            key={slide.image}
            aria-label={slide.title}
            aria-pressed={current === i}
            className="portrait"
            data-position={(i - current + slides.length) % slides.length}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) setRunning(false);
            }}
            onClick={(e) => {
              if (swiped.current && e.detail) {
                swiped.current = false;
                return;
              }
              choose(i);
            }}
          >
            <Image
              src={slide.image}
              alt=""
              width={900}
              height={1350}
              sizes="(max-width: 800px) 56vw, 320px"
            />
          </button>
        ))}
      </div>
      <div className="portrait-controls">
        <button
          type="button"
          aria-label={running ? pause : play}
          onClick={() => setRunning(!running)}
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20">
            <path
              fill="currentColor"
              d={running ? "M5 3h3v14H5zm7 0h3v14h-3z" : "M4 2l13 8-13 8z"}
            />
          </svg>
        </button>
        <span dir="ltr" className="portrait-index" aria-hidden="true">
          0{current + 1} / 03
        </span>
        <Link
          href={slides[current]!.href}
          onFocus={() => setRunning(false)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {slides[current]!.title}
        </Link>
      </div>
    </div>
  );
}
