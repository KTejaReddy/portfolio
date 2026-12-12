'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const BOOT_LINES = [
  'TEJA // PORTFOLIO v8.4',
  '[ OK ] 2D SHADOW SPIRIT POSES READY',
  '[ OK ] PARTICLE FIELD INITIALIZED',
  '[ OK ] 18 SYSTEMS & 6 WINGS INDEXED',
];

/**
 * Brief, optional terminal-style opening sequence.
 * Automatically dismisses quickly, supports Skip/ESC/Enter, and bypasses immediately under reduced motion.
 */
export function TerminalBootIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [shownLines, setShownLines] = useState(1);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      if (sessionStorage.getItem('teja_boot_seen') === '1') return;
    } catch {
      // ignore storage access issues
    }

    const showTimer = setTimeout(() => setVisible(true), 0);
    const t1 = setTimeout(() => setShownLines(2), 220);
    const t2 = setTimeout(() => setShownLines(3), 460);
    const t3 = setTimeout(() => setShownLines(4), 700);
    const done = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('teja_boot_seen', '1');
      } catch {
        // ignore
      }
    }, 1500);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        setVisible(false);
        try {
          sessionStorage.setItem('teja_boot_seen', '1');
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(done);
      window.removeEventListener('keydown', onKey);
    };
  }, [prefersReduced]);

  const handleSkip = () => {
    setVisible(false);
    try {
      sessionStorage.setItem('teja_boot_seen', '1');
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070709] p-6 font-mono text-xs text-zinc-300 sm:p-10"
          role="dialog"
          aria-label="Portfolio initialization"
        >
          <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
            <span>SYSTEM_INIT</span>
            <button
              type="button"
              onClick={handleSkip}
              className="cursor-pointer rounded-full border border-white/15 px-3 py-1 text-zinc-300 transition hover:border-[#FF1E2D] hover:text-white"
            >
              Skip [ESC]
            </button>
          </div>

          <div className="mx-auto w-full max-w-xl space-y-2">
            {BOOT_LINES.slice(0, shownLines).map((line, i) => (
              <p
                key={line}
                className={i === 0 ? 'text-[#FF1E2D] font-semibold tracking-wider' : 'text-zinc-300'}
              >
                {line}
              </p>
            ))}
            <span className="inline-block h-3.5 w-2 animate-pulse bg-[#FF1E2D]" aria-hidden="true" />
          </div>

          <div className="text-[10px] tracking-[0.2em] text-zinc-600 uppercase">
            KATTA TEJA REDDY · INDIA
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
