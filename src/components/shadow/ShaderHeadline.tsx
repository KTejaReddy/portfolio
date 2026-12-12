'use client';

import React, { useEffect, useId, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface ShaderHeadlineLine {
  text: string;
  className?: string;
}

interface ShaderHeadlineProps {
  as?: 'h1' | 'h2';
  lines: ShaderHeadlineLine[];
  className?: string;
}

const GLYPHS = ['░', '▒', '▓', '|', '[', ']', '/', '\\', '>', '<'];

/**
 * Accessible HTML headline with localized cursor-reactive letter bending,
 * geometric glyph scrambling, and subtle SVG turbulence warp.
 */
export function ShaderHeadline({
  as: Tag = 'h1',
  lines,
  className = '',
}: ShaderHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const filterId = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const fullAccessibleText = lines.map((l) => l.text).join(' ');

  useEffect(() => {
    if (prefersReduced) return;

    let raf = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerSpeed = 0;
    let lastX = 0;
    let lastY = 0;
    let targetWarp = 1.0;
    let currentWarp = 1.0;
    let t = 0;

    const charHeat = new Float32Array(charRefs.current.length);
    const startTime = performance.now();
    const revealDurationMs = 1850;

    const onMove = (e: PointerEvent) => {
      pointerSpeed = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      pointerX = e.clientX;
      pointerY = e.clientY;

      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const maxDist = Math.max(rect.width, 320);
      const prox = Math.max(0, 1 - dist / maxDist);
      targetWarp = 1.0 + prox * (6.0 + Math.min(pointerSpeed * 0.12, 5.0));
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    const tick = () => {
      if (!document.hidden) {
        t += 0.02;
        pointerSpeed *= 0.9;
        currentWarp += (targetWarp - currentWarp) * 0.1;

        if (dispRef.current && turbRef.current) {
          dispRef.current.setAttribute('scale', currentWarp.toFixed(2));
          turbRef.current.setAttribute(
            'baseFrequency',
            `${(0.011 + Math.sin(t * 0.7) * 0.002).toFixed(4)} ${(0.042 + Math.cos(t * 0.5) * 0.005).toFixed(4)}`
          );
        }

        const spans = charRefs.current;
        const elapsed = performance.now() - startTime;
        const globalProgress = Math.min(1, elapsed / revealDurationMs);
        const totalChars = Math.max(1, spans.length);

        for (let i = 0; i < spans.length; i++) {
          const span = spans[i];
          if (!span) continue;
          const orig = span.dataset.char ?? '';
          if (orig === ' ') continue;

          // Initial slow cinematic reconstruction sweep matching MasterTextReveal
          const charStart = (i / totalChars) * 0.58;
          const charLocal = Math.max(0, Math.min(1, (globalProgress - charStart) / 0.42));
          if (charLocal < 0.96) {
            const eased = 1 - Math.pow(1 - charLocal, 3);
            const bendY = (1 - eased) * 7;
            const skew = (1 - eased) * 6;
            span.style.opacity = (0.15 + eased * 0.85).toFixed(3);
            span.style.transform = `translate3d(0, ${bendY.toFixed(1)}px, 0) skewX(${skew.toFixed(1)}deg)`;
            const glyphIdx = (Math.floor(t * 22) + i * 3) % GLYPHS.length;
            const nextCh = eased < 0.72 ? GLYPHS[glyphIdx] : orig;
            if (span.textContent !== nextCh) span.textContent = nextCh;
            continue;
          }
          span.style.opacity = '1';

          const rect = span.getBoundingClientRect();
          const sx = rect.left + rect.width * 0.5;
          const sy = rect.top + rect.height * 0.5;
          const dist = Math.hypot(pointerX - sx, pointerY - sy);
          const radius = 140;

          if (dist < radius) {
            const prox = 1 - dist / radius;
            charHeat[i] = Math.min(1, charHeat[i] + prox * 0.28);
          } else {
            charHeat[i] *= 0.9;
          }

          const h = charHeat[i];
          if (h > 0.03) {
            const bendY = Math.sin(t * 5 + i * 0.7) * h * 6;
            const skew = Math.cos(t * 4 + i) * h * 11;
            const stretchY = 1 + h * 0.14;
            span.style.transform = `translate3d(0, ${bendY.toFixed(1)}px, 0) skewX(${skew.toFixed(1)}deg) scaleY(${stretchY.toFixed(3)})`;

            if (h > 0.52 && ((Math.floor(t * 18) + i) % 3 === 0)) {
              const glyphIdx = (Math.floor(t * 24) + i * 3) % GLYPHS.length;
              if (span.textContent !== GLYPHS[glyphIdx]) {
                span.textContent = GLYPHS[glyphIdx];
              }
            } else if (span.textContent !== orig) {
              span.textContent = orig;
            }
          } else {
            if (span.style.transform) span.style.transform = '';
            if (span.textContent !== orig) span.textContent = orig;
          }
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [prefersReduced]);

  let globalCharIdx = 0;

  return (
    <div ref={containerRef} className="relative">
      {!prefersReduced && (
        <svg className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
          <defs>
            <filter id={`warp-${filterId}`} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0.011 0.042"
                numOctaves="1"
                seed="5"
                result="noise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="1.0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      <Tag
        aria-label={fullAccessibleText}
        className={className}
        style={prefersReduced ? undefined : { filter: `url(#warp-${filterId})` }}
      >
        <span className="sr-only">{fullAccessibleText}</span>
        {lines.map((line, lIdx) => (
          <span key={lIdx} aria-hidden="true" className={`block ${line.className ?? ''}`}>
            {Array.from(line.text).map((ch) => {
              const idx = globalCharIdx++;
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    charRefs.current[idx] = el;
                  }}
                  data-char={ch}
                  className="inline-block will-change-transform"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              );
            })}
          </span>
        ))}
      </Tag>
    </div>
  );
}
