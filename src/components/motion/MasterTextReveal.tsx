'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { MASTER_TEXT_CONFIG, type MasterTextVariant } from '@/lib/motionConfig';

const GLYPHS = ['░', '▒', '▓', '|', '[', ']', '/', '\\', '>', '<'];

function scrambleWord(word: string, seed: number, strength: number): string {
  if (strength <= 0.02 || word.length === 0) return word;
  let out = '';
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    if (ch === ' ' || ch === '\u00A0') {
      out += ch;
      continue;
    }
    const threshold = ((i * 7 + seed) % 10) / 10;
    if (strength > threshold * 0.85) {
      out += GLYPHS[(seed + i * 3) % GLYPHS.length];
    } else {
      out += ch;
    }
  }
  return out;
}

interface MasterTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  variant?: MasterTextVariant;
  className?: string;
  delayMs?: number;
  immediate?: boolean;
  highlightWords?: string[];
  highlightClassName?: string;
}

/**
 * Canonical master typography animation engine shared across the entire portfolio.
 * Reserves exact final word width via an invisible layout spacer so geometric-glyph
 * reconstruction never causes line-rewrapping or Cumulative Layout Shift (CLS = 0).
 * Stops its animation loop once settled (unless interactive hover is active).
 */
export function MasterTextReveal({
  text,
  as: Tag = 'span',
  variant = 'paragraph',
  className = '',
  delayMs = 0,
  immediate = false,
  highlightWords = [],
  highlightClassName = 'text-[#FF1E2D]',
}: MasterTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const rootRef = useRef<HTMLElement | null>(null);
  const tokenRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = text.split(' ');
  const cfg = MASTER_TEXT_CONFIG[variant];

  useEffect(() => {
    if (prefersReduced) return;
    const el = rootRef.current;
    if (!el) return;

    const tokens = tokenRefs.current;
    const total = tokens.length;
    if (total === 0) return;

    let raf = 0;
    let startTime = 0;
    let isVisible = immediate;
    let settled = false;
    let pointerX = -9999;
    let pointerY = -9999;

    const applyProgress = (elapsedMs: number, t: number): boolean => {
      const progress = Math.max(0, Math.min(1, (elapsedMs - delayMs) / cfg.durationMs));
      let anyActiveHover = false;

      for (let i = 0; i < total; i++) {
        const span = tokens[i];
        if (!span) continue;
        const orig = span.dataset.word ?? '';
        const tokenStart = (i / Math.max(1, total)) * (1 - cfg.scrambleWindow);
        const local = Math.max(0, Math.min(1, (progress - tokenStart) / cfg.scrambleWindow));

        let cursorHeat = 0;
        if (cfg.interactive && local >= 0.98 && pointerX > -9000) {
          const rect = span.getBoundingClientRect();
          const sx = rect.left + rect.width * 0.5;
          const sy = rect.top + rect.height * 0.5;
          const dist = Math.hypot(pointerX - sx, pointerY - sy);
          if (dist < 130) {
            cursorHeat = (1 - dist / 130) * 0.75 * cfg.intensity;
            anyActiveHover = true;
          }
        }

        if (local <= 0.01) {
          span.style.opacity = '0.12';
          span.style.transform = `translate3d(0, ${(6 * cfg.intensity).toFixed(1)}px, 0) skewX(${(4 * cfg.intensity).toFixed(1)}deg)`;
          if (span.textContent !== orig) span.textContent = orig;
        } else if (local < 0.96) {
          const eased = 1 - Math.pow(1 - local, 3);
          const scrambleAmt = (1 - eased) * 0.9;
          const bendY = (1 - eased) * 6 * cfg.intensity;
          const skew = (1 - eased) * 5 * cfg.intensity;
          span.style.opacity = (0.18 + eased * 0.82).toFixed(3);
          span.style.transform = `translate3d(0, ${bendY.toFixed(1)}px, 0) skewX(${skew.toFixed(1)}deg)`;
          const seed = Math.floor(t * 14) + i * 5;
          const nextText = scrambleWord(orig, seed, scrambleAmt);
          if (span.textContent !== nextText) span.textContent = nextText;
        } else if (cursorHeat > 0.05) {
          const bendY = Math.sin(t * 4 + i) * cursorHeat * 4;
          const skew = Math.cos(t * 3 + i) * cursorHeat * 8;
          span.style.opacity = '1';
          span.style.transform = `translate3d(0, ${bendY.toFixed(1)}px, 0) skewX(${skew.toFixed(1)}deg)`;
          const seed = Math.floor(t * 16) + i;
          const nextText = cursorHeat > 0.45 ? scrambleWord(orig, seed, cursorHeat * 0.45) : orig;
          if (span.textContent !== nextText) span.textContent = nextText;
        } else {
          span.style.opacity = '1';
          if (span.style.transform) span.style.transform = '';
          if (span.textContent !== orig) span.textContent = orig;
        }
      }

      return progress >= 1 && !anyActiveHover;
    };

    const scheduleLoop = () => {
      if (raf !== 0) return;
      raf = window.requestAnimationFrame(loop);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!document.hidden && isVisible) {
        settled = applyProgress(now - startTime, now * 0.001);
        if (!settled) {
          scheduleLoop();
        }
      } else if (isVisible && !settled) {
        scheduleLoop();
      }
    };

    const startReveal = () => {
      startTime = performance.now();
      settled = false;
      scheduleLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!isVisible) {
              isVisible = true;
              startReveal();
            }
          } else if (!immediate) {
            isVisible = false;
          }
        }
      },
      { threshold: 0.06 }
    );

    if (!immediate) {
      observer.observe(el);
    } else {
      startReveal();
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!cfg.interactive) return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (isVisible && settled) {
        settled = false;
        scheduleLoop();
      }
    };

    if (cfg.interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      if (raf !== 0) window.cancelAnimationFrame(raf);
      observer.disconnect();
      if (cfg.interactive) {
        window.removeEventListener('pointermove', onPointerMove);
      }
    };
  }, [prefersReduced, cfg, delayMs, immediate, text]);

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, '');
          const isHighlight = highlightWords.includes(word) || highlightWords.includes(clean);
          return (
            <span key={`${word}-${idx}`} className={isHighlight ? highlightClassName : undefined}>
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag
      ref={rootRef as React.Ref<never>}
      aria-label={text}
      className={className}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '');
        const isHighlight = highlightWords.includes(word) || highlightWords.includes(clean);
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="relative inline-block align-baseline">
              <span aria-hidden="true" className="invisible select-none">
                {word}
              </span>
              <span
                ref={(el) => {
                  tokenRefs.current[idx] = el;
                }}
                data-word={word}
                aria-hidden="true"
                className={`absolute inset-0 inline-block whitespace-nowrap will-change-transform ${isHighlight ? highlightClassName : ''}`}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
