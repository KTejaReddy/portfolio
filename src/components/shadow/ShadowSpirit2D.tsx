'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { assetPath } from '@/lib/assetPath';
import { useScrollDirectionZoom } from '@/lib/useScrollDirectionZoom';
import type { ShadowSectionIndex } from './useShadowStore';

export const SHADOW_POSE_ASSETS: Record<
  ShadowSectionIndex,
  { src: string; alt: string; label: string }
> = {
  0: {
    src: '/images/shadow-spirit/pose-intro.webp',
    alt: 'Shadow Spirit standing centered with both hands extended outward',
    label: 'Introduction Pose',
  },
  1: {
    src: '/images/shadow-spirit/pose-about.webp',
    alt: 'Shadow Spirit turning head left with left hand raised',
    label: 'About Pose',
  },
  2: {
    src: '/images/shadow-spirit/pose-build.webp',
    alt: 'Shadow Spirit in two-hand presentation pose',
    label: 'What I Build Pose',
  },
  3: {
    src: '/images/shadow-spirit/pose-projects.webp',
    alt: 'Shadow Spirit raising both hands to support project showcase',
    label: 'Projects Pose',
  },
  4: {
    src: '/images/shadow-spirit/pose-featured.webp',
    alt: 'Shadow Spirit turning head right with right hand raised',
    label: 'Featured Pose',
  },
  5: {
    src: '/images/shadow-spirit/pose-engineering.webp',
    alt: 'Shadow Spirit in focused supporting hand pose',
    label: 'Engineering Focus Pose',
  },
  6: {
    src: '/images/shadow-spirit/pose-contact.webp',
    alt: 'Shadow Spirit facing forward presenting final contact interface',
    label: 'Contact Pose',
  },
};

interface ShadowSpirit2DProps {
  activeSection: ShadowSectionIndex;
  backdropOpacity?: number;
}

/**
 * Permanently centered 2D anime Shadow Spirit illustration layer.
 * Crossfades slowly (~950ms) across all 7 WebP pose assets and responds to scroll direction:
 * scrolling UP zooms IN, scrolling DOWN zooms OUT.
 */
export function ShadowSpirit2D({
  activeSection,
  backdropOpacity = 1,
}: ShadowSpirit2DProps) {
  const prefersReduced = useReducedMotion();
  const directionScale = useScrollDirectionZoom(0.935, 1.065);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 flex items-start justify-center pt-16 transition-opacity duration-700 lg:items-center lg:pt-6"
      style={{ opacity: backdropOpacity }}
      aria-hidden="true"
    >
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
        style={prefersReduced ? undefined : { scale: directionScale }}
        className="relative h-[340px] w-[604px] max-w-[115vw] sm:h-[420px] sm:w-[746px] lg:h-[620px] lg:w-[1102px] xl:h-[680px] xl:w-[1208px]"
      >
        {(Object.keys(SHADOW_POSE_ASSETS) as unknown as ShadowSectionIndex[]).map((key) => {
          const idx = Number(key) as ShadowSectionIndex;
          const pose = SHADOW_POSE_ASSETS[idx];
          const isActive = activeSection === idx;

          return (
            <img
              key={pose.src}
              src={assetPath(pose.src)}
              alt={pose.alt}
              width={1344}
              height={756}
              decoding="async"
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              className="absolute inset-0 h-full w-full object-contain select-none transition-opacity duration-[950ms] ease-out"
              style={{
                opacity: isActive ? 1 : 0,
              }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}
