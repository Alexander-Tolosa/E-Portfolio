"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Hackathon } from "@/data/content";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-text-muted";

/** Landscape slides on native scroll snapping, so touch swiping needs no code. */
export function PhotoCarousel({
  photos,
  onOpen,
}: {
  photos: Hackathon["photos"];
  onOpen: (index: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = photos.length > 1;

  const go = (next: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: ((next + photos.length) % photos.length) * el.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const arrow = `flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background ${focusRing}`;

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Photos" className="mt-5">
      <div
        ref={track}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-xl border border-brand-border"
      >
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => onOpen(i)}
            tabIndex={i === index ? 0 : -1}
            aria-label={`Enlarge photo: ${photo.caption}`}
            className="relative aspect-video w-full shrink-0 cursor-zoom-in snap-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 90vw, 590px"
              className={`h-full w-full object-cover ${
                photo.height > photo.width ? "object-[50%_68%]" : "object-center"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="mt-2 flex min-h-11 items-center justify-between gap-3">
        <p aria-live="polite" className="min-w-0 text-[0.8125rem] leading-snug text-brand-text-muted">
          {photos[index]?.caption}
        </p>
        {many && (
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className={arrow}>
              <ChevronLeft size={18} />
            </button>
            <span className="font-mono text-[0.75rem] tabular-nums text-brand-text-muted">
              {index + 1}/{photos.length}
            </span>
            <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className={arrow}>
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
