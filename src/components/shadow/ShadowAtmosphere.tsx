'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Pure CSS + Motion dark atmospheric smoke & subtle crimson energy backdrop.
 * Zero Three.js or heavy WebGL overhead.
 */
export function ShadowAtmosphere() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Deep crimson ambient aura behind the central Shadow Spirit */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.42, 0.65, 0.42], scale: [0.98, 1.04, 0.98] }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(225, 29, 72, 0.16) 0%, rgba(127, 29, 29, 0.08) 42%, transparent 72%)',
        }}
      />

      {/* Drifting smoky layer (lower frame) */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: ['-2%', '2%', '-2%'], opacity: [0.35, 0.52, 0.35] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-[-10%] bottom-0 h-[42vh]"
        style={{
          background:
            'radial-gradient(ellipse 70% 80% at 50% 100%, rgba(45, 48, 56, 0.28), rgba(7, 7, 9, 0) 75%)',
        }}
      />
    </div>
  );
}
