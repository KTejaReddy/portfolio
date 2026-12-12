'use client';

import { useEffect, useRef } from 'react';
import {
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

/**
 * Scroll-direction-dependent zoom:
 * - Scrolling UP   -> zooms IN  (zoomInScale, e.g. 1.055)
 * - Scrolling DOWN -> zooms OUT (zoomOutScale, e.g. 0.945)
 * - Smoothly settles toward 1.0 when scrolling pauses.
 */
export function useScrollDirectionZoom(
  zoomOutScale = 0.945,
  zoomInScale = 1.055
) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const prevY = useRef(0);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const targetScale = useMotionValue(1);
  const smoothScale = useSpring(targetScale, {
    stiffness: 60,
    damping: 22,
    mass: 1.1,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (prefersReduced) return;
    const delta = latest - prevY.current;
    prevY.current = latest;

    if (Math.abs(delta) < 1) return;

    if (delta > 0) {
      // Scrolling DOWN -> zoom OUT
      targetScale.set(zoomOutScale);
    } else {
      // Scrolling UP -> zoom IN
      targetScale.set(zoomInScale);
    }

    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      targetScale.set(1);
    }, 380);
  });

  useEffect(() => {
    return () => {
      if (settleTimer.current) clearTimeout(settleTimer.current);
    };
  }, []);

  return prefersReduced ? undefined : smoothScale;
}
