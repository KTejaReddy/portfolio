'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  EASE_KINETIC,
  EASE_SNAPPY,
  MOTION_STAGGER,
  MOTION_TIMING,
  VIEWPORT_ONCE,
} from '@/lib/motionConfig';
import { MasterTextReveal } from './MasterTextReveal';

export type RevealDirection =
  | 'left'
  | 'right'
  | 'top'
  | 'bottom'
  | 'diagonal-tl'
  | 'diagonal-br'
  | 'zoom';

function getDirectionOffset(direction: RevealDirection, distance = 36) {
  switch (direction) {
    case 'left':
      return { x: -distance, y: 0, scale: 1, rotate: 0 };
    case 'right':
      return { x: distance, y: 0, scale: 1, rotate: 0 };
    case 'top':
      return { x: 0, y: -distance, scale: 1, rotate: 0 };
    case 'bottom':
      return { x: 0, y: distance, scale: 1, rotate: 0 };
    case 'diagonal-tl':
      return { x: -distance * 0.75, y: -distance * 0.75, scale: 0.96, rotate: -1.5 };
    case 'diagonal-br':
      return { x: distance * 0.75, y: distance * 0.75, scale: 0.96, rotate: 1.5 };
    case 'zoom':
      return { x: 0, y: 12, scale: 0.9, rotate: 0 };
  }
}

export function ScrollProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-[#E11D48] shadow-[0_0_10px_rgba(225,29,72,0.75)]"
    />
  );
}

interface DirectionalRevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

export function DirectionalReveal({
  children,
  direction = 'bottom',
  distance = 34,
  delay = 0,
  duration = MOTION_TIMING.card,
  className,
  immediate = false,
}: DirectionalRevealProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const from = getDirectionOffset(direction, distance);
  const target = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 };

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, ...from }}
        animate={target}
        transition={{ duration, delay, ease: EASE_SNAPPY }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...from }}
      whileInView={target}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_SNAPPY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  highlightWords?: string[];
  highlightClassName?: string;
}

export function KineticText({
  text,
  className = '',
  delay = 0,
  immediate = false,
  as = 'span',
  highlightWords = [],
  highlightClassName = 'text-[#E11D48]',
}: KineticTextProps) {
  return (
    <MasterTextReveal
      text={text}
      as={as}
      variant={as === 'h1' ? 'hero' : 'heading'}
      className={className}
      delayMs={Math.round(delay * 1000)}
      immediate={immediate}
      highlightWords={highlightWords}
      highlightClassName={highlightClassName}
    />
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'bottom' | 'center';
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function ImageReveal({
  children,
  direction = 'bottom',
  delay = 0,
  className = '',
  immediate = false,
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, VIEWPORT_ONCE);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const clipFrom =
    direction === 'left'
      ? 'inset(0 100% 0 0 round 12px)'
      : direction === 'right'
        ? 'inset(0 0 0 100% round 12px)'
        : direction === 'center'
          ? 'inset(12% 12% 12% 12% round 16px)'
          : 'inset(100% 0 0 0 round 12px)';

  const show = immediate || inView;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ clipPath: clipFrom, opacity: 0.35, scale: 1.07 }}
        animate={
          show
            ? { clipPath: 'inset(0% 0% 0% 0% round 12px)', opacity: 1, scale: 1 }
            : { clipPath: clipFrom, opacity: 0.35, scale: 1.07 }
        }
        transition={{ duration: MOTION_TIMING.image, delay, ease: EASE_KINETIC }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function AnimatedDivider({
  className = 'h-px bg-white/15',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className} />;
  }
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: MOTION_TIMING.section, delay, ease: EASE_KINETIC }}
      className={`origin-left ${className}`}
    />
  );
}

export function KineticCounter({
  value,
  suffix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced || !inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 520;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {prefersReduced ? value : display}
      {suffix}
    </span>
  );
}

export function StaggerContainer({
  children,
  className = '',
  stagger = MOTION_STAGGER.fast,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_ONCE })}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  direction = 'bottom',
}: {
  children: React.ReactNode;
  className?: string;
  direction?: 'left' | 'right' | 'top' | 'bottom' | 'zoom';
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  const from = getDirectionOffset(direction, 18);
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, ...from },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          transition: { duration: MOTION_TIMING.small, ease: EASE_SNAPPY },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
