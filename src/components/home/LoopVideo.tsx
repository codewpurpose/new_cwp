"use client";

import { useEffect, useRef } from "react";

/** Start loading a little before a clip scrolls into view. */
const NEAR_SCREEN = "200px";

/**
 * A short silent loop laid over its still, which shows until the first frame
 * arrives. Nothing downloads until the clip is near the screen, and it pauses
 * again once it scrolls away. React leaves `muted` out of the server HTML, so
 * it is set here before play() to satisfy autoplay rules. With reduced motion
 * it never plays, and CSS hides it so the still shows instead.
 */
export function LoopVideo({ src, className = "" }: { readonly src: string; readonly className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
          return;
        }
        video.play().catch(() => {
          // Autoplay refused (power saving, data saver): the still underneath stays.
        });
      },
      { rootMargin: NEAR_SCREEN },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      className={`render-loop pointer-events-none absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
