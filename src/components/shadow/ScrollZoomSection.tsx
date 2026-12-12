'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useScrollDirectionZoom } from '@/lib/useScrollDirectionZoom';

interface ScrollZoomSectionProps {
  id: string;
  sectionRef?: (el: HTMLElement | null) => void;
  className?: string;
  children: React.ReactNode;
}

/**
 * Scroll-direction-dependent depth zoom container:
 * - Scrolling UP zooms IN
 * - Scrolling DOWN zooms OUT
 * Smoothly reversible in both directions without layout shifts.
 */
export function ScrollZoomSection({
  id,
  sectionRef,
  className = '',
  children,
}: ScrollZoomSectionProps) {
  const prefersReduced = useReducedMotion();
  const localRef = useRef<HTMLElement | null>(null);
  const directionScale = useScrollDirectionZoom(0.955, 1.045);

  const { scrollYProgress } = useScroll({
    target: localRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.86, 1], [0.78, 1, 1, 0.78]);

  return (
    <section
      id={id}
      ref={(el) => {
        localRef.current = el;
        sectionRef?.(el);
      }}
      className={className}
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { scale: directionScale, opacity }
        }
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
