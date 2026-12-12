'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_SNAPPY, MOTION_TIMING } from '@/lib/motionConfig';

interface HolographicPanelProps {
  label: string;
  children: React.ReactNode;
  tilt?: 'left' | 'right' | 'none';
  accent?: boolean;
  className?: string;
}

/**
 * Refined dark editorial panel held above the Shadow Spirit's hands.
 */
export function HolographicPanel({
  label,
  children,
  tilt = 'none',
  accent = false,
  className = '',
}: HolographicPanelProps) {
  const prefersReduced = useReducedMotion();

  const perspectiveStyle =
    tilt === 'left'
      ? 'lg:[transform:perspective(1200px)_rotateY(4deg)]'
      : tilt === 'right'
        ? 'lg:[transform:perspective(1200px)_rotateY(-4deg)]'
        : '';

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: MOTION_TIMING.card, ease: EASE_SNAPPY }}
      className={`relative overflow-hidden rounded-xl border ${
        accent ? 'border-[#E11D48]/35' : 'border-white/10'
      } bg-[#0a0a0d]/82 p-5 text-[#f5f5f7] shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-6 ${perspectiveStyle} ${className}`}
    >
      {/* Subtle palm energy hairline at bottom edge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent ${
          accent ? 'via-[#E11D48]/70' : 'via-white/25'
        } to-transparent`}
      />

      <p className="mb-3 flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.2em] text-zinc-400 uppercase">
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full ${
            accent ? 'bg-[#FF1E2D]' : 'bg-zinc-500'
          }`}
          aria-hidden="true"
        />
        {label}
      </p>

      {children}
    </motion.div>
  );
}
