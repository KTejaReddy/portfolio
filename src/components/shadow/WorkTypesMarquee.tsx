'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { DirectionalReveal } from '@/components/motion/MotionPrimitives';
import { MasterTextReveal } from '@/components/motion/MasterTextReveal';
import { MOTION_TIMING } from '@/lib/motionConfig';

const WORK_TYPES: Array<{
  title: string;
  direction: 'left' | 'right';
  alignClass: string;
  delay: number;
}> = [
  {
    title: 'AUTOMATION & WORKFLOW DEVELOPMENT',
    direction: 'left',
    alignClass: 'text-left lg:pl-2',
    delay: 0,
  },
  {
    title: 'WEBSITE DEVELOPMENT',
    direction: 'right',
    alignClass: 'text-right lg:pr-4',
    delay: 0.08,
  },
  {
    title: 'SAAS DEVELOPMENT',
    direction: 'left',
    alignClass: 'text-left lg:pl-12',
    delay: 0.16,
  },
  {
    title: 'CYBERSECURITY',
    direction: 'right',
    alignClass: 'text-right lg:pr-10',
    delay: 0.24,
  },
  {
    title: 'APPLICATION DEVELOPMENT',
    direction: 'left',
    alignClass: 'text-left lg:pl-6',
    delay: 0.32,
  },
  {
    title: 'GAME DEVELOPMENT',
    direction: 'right',
    alignClass: 'text-right lg:pr-14',
    delay: 0.4,
  },
];

function WorkTypeRow({
  title,
  direction,
  alignClass,
  delay,
  scrollProgress,
  prefersReduced,
}: {
  title: string;
  direction: 'left' | 'right';
  alignClass: string;
  delay: number;
  scrollProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  prefersReduced: boolean | null;
}) {
  const scrollX = useTransform(
    scrollProgress,
    [0, 1],
    direction === 'left' ? [-22, 22] : [22, -22]
  );

  return (
    <motion.div
      style={prefersReduced ? undefined : { x: scrollX }}
      className={`w-full ${alignClass}`}
    >
      <DirectionalReveal
        direction={direction}
        distance={52}
        delay={delay}
        duration={MOTION_TIMING.heading}
      >
        <MasterTextReveal
          text={title}
          as="h2"
          variant="heading"
          delayMs={Math.round(delay * 1000)}
          className="font-display block text-[clamp(1.65rem,4.2vw,4.25rem)] leading-[0.96] font-black tracking-[-0.03em] text-[#22E584] uppercase drop-shadow-[0_0_26px_rgba(34,229,132,0.22)]"
        />
      </DirectionalReveal>
    </motion.div>
  );
}

/**
 * Oversized green work-types typography section placed immediately before
 * "Explore My Work". Reuses MasterTextReveal and DirectionalReveal so all
 * six work-type titles share the exact canonical glyph-reconstruction,
 * cubic easing, wave-bend, and sideways entrance language of the hero headline.
 */
export function WorkTypesMarquee() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      id="section-work-types"
      ref={sectionRef}
      aria-label="Types of work"
      className="py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-5 sm:gap-7 lg:gap-9">
        <DirectionalReveal direction="top" distance={14} duration={MOTION_TIMING.small}>
          <MasterTextReveal
            text="TYPES OF WORK"
            as="p"
            variant="metadata"
            className="font-mono text-[10px] tracking-[0.24em] text-[#22E584]/80 uppercase"
          />
        </DirectionalReveal>
        {WORK_TYPES.map((item) => (
          <WorkTypeRow
            key={item.title}
            title={item.title}
            direction={item.direction}
            alignClass={item.alignClass}
            delay={item.delay}
            scrollProgress={scrollYProgress}
            prefersReduced={prefersReduced}
          />
        ))}
      </div>
    </section>
  );
}
