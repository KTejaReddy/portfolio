'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import type { ProjectScreenshotEntry } from '@/data/screenshotManifest';
import { assetPath } from '@/lib/assetPath';
import { ImageReveal } from '@/components/motion/MotionPrimitives';
import { EASE_SNAPPY, MOTION_TIMING } from '@/lib/motionConfig';

interface ProjectGalleryProps {
  projectName: string;
  entry: ProjectScreenshotEntry;
}

export default function ProjectGallery({ projectName, entry }: ProjectGalleryProps) {
  const { screenshots, captureNote, status } = entry;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const count = screenshots.length;
  const active = screenshots[activeIndex] ?? screenshots[0];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      else if (e.key === 'ArrowLeft' && count > 1) goPrev();
      else if (e.key === 'ArrowRight' && count > 1) goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, count, goPrev, goNext]);

  if (!active) return null;

  return (
    <section aria-label={`${projectName} application screenshots`} className="mt-8">
      <div className="overflow-hidden rounded-[28px] border border-white/18 bg-[#101014] p-3 sm:p-4">
        {/* Header bar */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#E11D48]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
              Application Interface{count > 1 ? ` · ${activeIndex + 1} / ${count}` : ''}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {status === 'partial-auth-gate' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E11D48]/35 bg-[#2A0A10] px-2.5 py-0.5 text-[11px] font-medium text-[#FF1E2D]">
                <Info className="h-3 w-3" />
                Auth-gated live view
              </span>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3 py-1 text-xs font-medium text-white transition hover:border-white/50 hover:bg-white/10"
              aria-label="Enlarge screenshot"
            >
              <Expand className="h-3.5 w-3.5" />
              Enlarge
            </button>
          </div>
        </div>

        {/* Main Hero Screenshot */}
        <ImageReveal direction="center" immediate className="group relative overflow-hidden rounded-2xl border border-white/12 bg-black">
          <AnimatePresence mode="wait">
            <motion.button
              key={active.path}
              type="button"
              onClick={() => setLightboxOpen(true)}
              initial={prefersReduced ? false : { opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0.4, scale: 0.99 }}
              transition={{ duration: MOTION_TIMING.small, ease: EASE_SNAPPY }}
              className="block w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              aria-label={`Open ${active.title} in full screen`}
            >
              <img
                src={assetPath(active.path)}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="aspect-[16/10] w-full bg-[#14110f] object-contain transition duration-300 group-hover:scale-[1.008]"
              />
            </motion.button>
          </AnimatePresence>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/55 p-2 text-white backdrop-blur-sm transition hover:bg-black/80 active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/55 p-2 text-white backdrop-blur-sm transition hover:bg-black/80 active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </ImageReveal>

        {/* Caption + Capture Note */}
        <div className="mt-3 flex flex-col gap-1 px-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">{active.title}</p>
            <p className="text-xs text-zinc-400">{active.caption}</p>
          </div>
          {captureNote && (
            <p className="text-[11px] text-zinc-500 sm:max-w-sm sm:text-right">{captureNote}</p>
          )}
        </div>

        {/* Thumbnail strip */}
        {count > 1 && (
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {screenshots.map((shot, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={shot.path}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${shot.title}`}
                  aria-pressed={isSelected}
                  className={`group cursor-pointer overflow-hidden rounded-xl border text-left transition ${
                    isSelected
                      ? 'border-[#E11D48] ring-2 ring-[#E11D48]/30 bg-[#16161C]'
                      : 'border-white/12 bg-black/50 hover:border-white/35'
                  }`}
                >
                  <img
                    src={assetPath(shot.path)}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="px-2.5 py-1.5">
                    <p className="truncate text-[11px] font-medium text-zinc-200">{shot.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} screenshot lightbox`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#12100e] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
              <div className="min-w-0 pr-4">
                <p className="truncate text-sm font-semibold">{active.title}</p>
                <p className="truncate text-xs text-white/70">{active.caption}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {count > 1 && (
                  <span className="text-xs text-white/70">
                    {activeIndex + 1} / {count}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="rounded-lg border border-white/15 bg-white/10 p-1.5 text-white transition hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black p-2 sm:p-4">
              <img
                src={assetPath(active.path)}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain"
              />
              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/65 p-2.5 text-white transition hover:bg-black/90"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/65 p-2.5 text-white transition hover:bg-black/90"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
