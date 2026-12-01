"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Short, muted, looping clip that only plays while on screen, and never
 * plays for visitors who prefer reduced motion (they see the poster).
 * Nothing is downloaded until the video scrolls into view.
 */
export function AutoplayVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className={cn("absolute inset-0 size-full object-cover", className)}
    />
  );
}
