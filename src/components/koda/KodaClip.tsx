"use client";

import { useEffect, useRef, useState } from "react";

/** The Higgsfield-animated Koda loops in public/koala/video. Each starts and ends on the same pose, so it loops without a seam. */
export type KodaClipName = "wave" | "read" | "heart" | "climb";

const CLIP_SRC = (name: KodaClipName) => `/koala/video/koda-${name}.mp4`;
const POSTER_SRC = (name: KodaClipName) => `/koala/video/koda-${name}.webp`;

/**
 * One looping Koda clip. It loads nothing until it is near the screen, pauses
 * when it scrolls away, and shows the still poster instead of playing for
 * visitors who prefer reduced motion. Decorative: give the surrounding UI the words.
 */
export function KodaClip({ name, className = "", isEager = false }: { readonly name: KodaClipName; readonly className?: string; readonly isEager?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isNear, setIsNear] = useState(isEager);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanPlay(!isReducedMotion);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsNear(true);
        if (isReducedMotion) return;
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { rootMargin: "200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      className={`koda-clip ${className}`}
      poster={POSTER_SRC(name)}
      src={isNear ? CLIP_SRC(name) : undefined}
      autoPlay={canPlay}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
    />
  );
}
