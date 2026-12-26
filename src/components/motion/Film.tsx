"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
export function Film({
  copy: c,
  poster,
  alt,
}: {
  copy: Dictionary["giving"];
  poster: string;
  alt: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const el = video.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (reduce.matches) el.pause();
    };
    if (!reduce.matches) void el.play().catch(() => {});
    reduce.addEventListener("change", stop);
    return () => reduce.removeEventListener("change", stop);
  }, []);
  return (
    <>
      <div className="film">
        <Image src={poster} alt={alt} fill unoptimized loading="eager" fetchPriority="high" />
        <video
          ref={video}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          src="/in-action.mp4"
          className={started ? "started" : ""}
          onPlaying={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          onError={() => {
            setUnavailable(true);
            setStarted(false);
          }}
          onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        />
      </div>
      {!unavailable && (
        <button
          type="button"
          className="movie"
          aria-label={playing ? c.pauseFilm : c.playFilm}
          onClick={() => {
            const el = video.current!;
            if (el.paused) void el.play().catch(() => {});
            else el.pause();
          }}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M5 4h3v12H5zM12 4h3v12h-3z" : "M5 3v14l12-7z"} />
          </svg>
          <span>
            <i style={{ width: (elapsed / 15) * 100 + "%" }} />
          </span>
          {c.filmLength}
        </button>
      )}
    </>
  );
}
