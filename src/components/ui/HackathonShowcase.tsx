"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import type { Hackathon } from "@/data/content";
import { useDialog } from "@/hooks/useDialog";
import { PhotoCarousel } from "@/components/ui/PhotoCarousel";

type Photo = Hackathon["photos"][number];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-text-muted";

/** An entry drawn as an event pass: the event on the stub, what we made below the tear line. */
function Entry({ hackathon: h, onPhoto }: { hackathon: Hackathon; onPhoto: (index: number) => void }) {
  const { name, summary, repo, demo, live } = h.project;
  // Repo paths may wrap after the slash on narrow screens.
  const [owner, repoName] = repo?.replace("https://github.com/", "").split("/") ?? [];
  const links = [
    live && { label: "Live", href: live, text: new URL(live).hostname.replace(".vercel.app", "") },
    demo && { label: "Demo", href: demo, text: "YouTube" },
    repo && {
      label: "Repo",
      href: repo,
      text: (
        <>
          {owner}/<wbr />
          {repoName}
        </>
      ),
    },
  ].filter((link) => !!link);
  const location = h.location ?? h.format;
  // "Oct 27 – Nov 5" -> the two ends, stacked on the stub.
  const [start, end] = h.dates.split(/\s*–\s*/);
  const month = start.split(" ")[0];
  const days = [start, end && (end.includes(" ") ? end : `${month} ${end}`)].filter(Boolean);
  // Half circles cut into the pass edges at the tear line.
  const notch = "absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-foreground/20 bg-brand-dark";

  return (
    <article
      id={h.id}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-foreground/20 bg-foreground/[0.03]"
    >
      <header className="flex items-stretch gap-4 p-5 sm:gap-5 sm:p-6">
        <p className="flex shrink-0 flex-col justify-center border-r border-foreground/15 pr-4 font-mono leading-tight tabular-nums sm:pr-5">
          {days.map((day) => (
            <span key={day} className="whitespace-nowrap text-[0.9375rem] font-semibold text-foreground">
              {day}
            </span>
          ))}
          <span className="text-[0.75rem] text-brand-text-muted">{h.year}</span>
        </p>
        <div className="min-w-0 self-center">
          <h2 className="text-balance text-[1.25rem] font-semibold leading-snug tracking-[-0.01em] text-foreground">
            {h.event}
          </h2>
          {location && (
            <p className="mt-1.5 flex items-center gap-1.5 text-[0.84375rem] text-brand-text-muted">
              <MapPin size={13} aria-hidden className="shrink-0" />
              {location}
            </p>
          )}
        </div>
      </header>

      <div aria-hidden className="relative h-5">
        <span className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-foreground/20" />
        <span className={`${notch} -left-[11px]`} />
        <span className={`${notch} -right-[11px]`} />
      </div>

      <div className="p-5 pt-4 sm:p-6 sm:pt-4">
        <h3 className="text-[1.625rem] font-semibold leading-tight tracking-[-0.015em] text-foreground">
          {name}
        </h3>
        {summary && (
          <p className="mt-2.5 text-pretty text-[0.96875rem] leading-relaxed text-foreground/85">
            {summary}
          </p>
        )}
        {links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-lg border border-foreground/25 px-3.5 py-2 font-mono text-[0.8125rem] transition-colors hover:border-foreground hover:bg-foreground hover:text-background ${focusRing}`}
              >
                <span className="opacity-60">{link.label}</span>
                <span className="min-w-0 break-words font-semibold">{link.text}</span>
                <ArrowUpRight size={14} className="shrink-0" />
              </a>
            ))}
          </div>
        )}

        {h.photos.length > 0 && <PhotoCarousel photos={h.photos} onOpen={onPhoto} />}
      </div>
    </article>
  );
}

export function HackathonList({ hackathons }: { hackathons: Hackathon[] }) {
  const [lightbox, setLightbox] = useState<{ photos: Photo[]; index: number } | null>(null);
  const isOpen = lightbox !== null;
  const closing = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Opening adds a history entry, so the phone's Back button closes the viewer.
  const open = (photos: Photo[], index: number) => {
    closing.current = false;
    window.history.pushState({ photoViewer: true }, "");
    setLightbox({ photos, index });
  };
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (window.history.state?.photoViewer) window.history.back();
    else setLightbox(null);
  }, []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((o) =>
        o ? { ...o, index: (o.index + dir + o.photos.length) % o.photos.length } : o
      ),
    []
  );
  const dialogRef = useDialog<HTMLDivElement>(isOpen, close);

  // Arrow keys move between photos; useDialog covers Escape, Tab and focus.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onBack = () => setLightbox(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onBack);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onBack);
    };
  }, [isOpen, step]);

  const onSwipeEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !lightbox || lightbox.photos.length < 2) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  const activePhoto = lightbox ? lightbox.photos[lightbox.index] : null;
  const viewerButton =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <>
      {/* Index: one row per hackathon, jumps to its entry */}
      <ol className="mt-8 divide-y divide-brand-border border-y border-brand-border">
        {hackathons.map((h, i) => (
          <li key={h.id}>
            <a
              href={"#" + h.id}
              className={`flex w-full cursor-pointer items-start gap-4 rounded-lg py-4 text-left transition-colors hover:bg-foreground/[0.04] ${focusRing}`}
            >
              <span className="w-6 shrink-0 font-mono text-[0.8125rem] tabular-nums text-brand-text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.78125rem] text-brand-text-muted">
                  {h.dates}, {h.year}
                </span>
                <span className="mt-0.5 block text-[1rem] font-medium text-foreground">
                  {h.project.name}
                </span>
                <span className="block text-[0.875rem] text-brand-text-muted">{h.event}</span>
              </span>
              {(h.result || h.format) && (
                <span
                  className={`mt-0.5 inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[0.78125rem] font-medium ${
                    h.result
                      ? "border-[var(--sidebar-accent)]/40 bg-[var(--sidebar-accent)]/10 text-foreground"
                      : "border-brand-border text-brand-text-muted"
                  }`}
                >
                  {h.result ?? h.format}
                </span>
              )}
            </a>
          </li>
        ))}
      </ol>

      <div className="mt-10 space-y-8">
        {hackathons.map((h) => (
          <Entry
            key={h.id}
            hackathon={h}
            onPhoto={(index) => open(h.photos, index)}
          />
        ))}
      </div>

      {/* Photo viewer */}
      <AnimatePresence>
        {activePhoto && lightbox && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            tabIndex={-1}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 px-4 pb-4 pt-[calc(env(safe-area-inset-top)+4.5rem)] outline-none backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={close}
            onTouchStart={(e) => {
              touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }}
            onTouchEnd={onSwipeEnd}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close photo"
              className={`absolute right-4 top-[max(1rem,env(safe-area-inset-top))] ${viewerButton}`}
            >
              <X size={20} />
            </button>
            <div
              className="flex min-h-0 max-w-full flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                sizes="100vw"
                className="max-h-[calc(100dvh-13rem)] w-auto max-w-[92vw] rounded-lg object-contain landscape:max-h-[calc(100dvh-10.5rem)]"
              />
              <p className="mt-3 text-center text-[0.84375rem] text-white/80">{activePhoto.caption}</p>
              {lightbox.photos.length > 1 && (
                <div className="mt-3 flex items-center gap-5">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={viewerButton}>
                    <ChevronLeft size={22} />
                  </button>
                  <p aria-live="polite" className="font-mono text-[0.8125rem] tabular-nums text-white/80">
                    {lightbox.index + 1} / {lightbox.photos.length}
                  </p>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className={viewerButton}>
                    <ChevronRight size={22} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
