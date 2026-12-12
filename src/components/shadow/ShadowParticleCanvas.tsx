'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { type ShadowSectionIndex, useShadowStore } from './useShadowStore';

type ParticleKind = 'dust' | 'crimson' | 'smoke' | 'trail';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  size: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  kind: ParticleKind;
  emitter: boolean;
  phase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  active: boolean;
}

// Hand/emitter anchor offsets relative to the centered Shadow Spirit box (normalized 0..1)
const POSE_HAND_ANCHORS: Record<
  ShadowSectionIndex,
  { leftHand: [number, number]; rightHand: [number, number] }
> = {
  0: { leftHand: [0.20, 0.58], rightHand: [0.80, 0.58] }, // intro: both hands open wide
  1: { leftHand: [0.33, 0.50], rightHand: [0.64, 0.72] }, // about: left hand raised, right lower
  2: { leftHand: [0.22, 0.62], rightHand: [0.76, 0.44] }, // build: right extended, left lower
  3: { leftHand: [0.23, 0.52], rightHand: [0.77, 0.52] }, // projects: both hands supporting
  4: { leftHand: [0.40, 0.78], rightHand: [0.77, 0.42] }, // featured: right hand raised pointing
  5: { leftHand: [0.38, 0.70], rightHand: [0.62, 0.70] }, // engineering: composed center hands
  6: { leftHand: [0.21, 0.57], rightHand: [0.79, 0.57] }, // contact: welcoming open hands
};

function getCharacterBox(w: number, h: number) {
  const isMobile = w < 768;
  const boxW = isMobile ? Math.min(w * 1.12, 604) : Math.min(w * 0.84, 1180);
  const boxH = boxW * (756 / 1344);
  const cx = w * 0.5;
  const cy = isMobile ? 64 + boxH * 0.5 : h * 0.5 + 12;
  return {
    left: cx - boxW * 0.5,
    top: cy - boxH * 0.5,
    width: boxW,
    height: boxH,
    cx,
    cy,
    faceCx: cx + boxW * 0.02,
    faceCy: cy - boxH * 0.11,
    faceRx: boxW * 0.075,
    faceRy: boxH * 0.13,
  };
}

export function ShadowParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerMarkerRef = useRef<HTMLDivElement | null>(null);
  const activeSection = useShadowStore((s) => s.activeSection);
  const sectionRef = useRef<ShadowSectionIndex>(activeSection);
  const burstTriggerRef = useRef(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (sectionRef.current !== activeSection) {
      sectionRef.current = activeSection;
      burstTriggerRef.current += 1;
    }
  }, [activeSection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const FIELD_COUNT = isMobile ? 130 : 300;
    const EMIT_COUNT = isMobile ? 65 : 150;
    const TRAIL_COUNT = isMobile ? 20 : 44;
    const TOTAL = FIELD_COUNT + EMIT_COUNT + TRAIL_COUNT;

    const pool: Particle[] = new Array(TOTAL);
    const ripples: Ripple[] = Array.from({ length: 6 }, () => ({
      x: 0,
      y: 0,
      radius: 0,
      maxRadius: 90,
      alpha: 0,
      active: false,
    }));
    let rippleCursor = 0;

    const spawnRipple = (x: number, y: number, maxRadius = 95) => {
      const r = ripples[rippleCursor];
      rippleCursor = (rippleCursor + 1) % ripples.length;
      r.x = x;
      r.y = y;
      r.radius = 8;
      r.maxRadius = maxRadius;
      r.alpha = 0.28;
      r.active = true;
    };

    const resetEmitterParticle = (p: Particle, isBurst = false) => {
      const box = getCharacterBox(width, height);
      const hands = POSE_HAND_ANCHORS[sectionRef.current];
      const zone = Math.random();

      let nx = 0.5;
      let ny = 0.5;
      let outVx = (Math.random() - 0.5) * 0.6;
      let outVy = -0.35 - Math.random() * 0.7;

      if (zone < 0.24) {
        // Hair & upper halo outline (avoiding inner face)
        const angle = -Math.PI * 0.92 + Math.random() * Math.PI * 0.84;
        nx = 0.5 + Math.cos(angle) * (0.11 + Math.random() * 0.05);
        ny = 0.30 + Math.sin(angle) * (0.15 + Math.random() * 0.05);
        outVx = Math.cos(angle) * (0.35 + Math.random() * 0.5);
        outVy = Math.sin(angle) * (0.35 + Math.random() * 0.5) - 0.25;
      } else if (zone < 0.44) {
        // Shoulders & upper arms
        const side = Math.random() < 0.5 ? -1 : 1;
        nx = 0.5 + side * (0.14 + Math.random() * 0.11);
        ny = 0.48 + Math.random() * 0.14;
        outVx = side * (0.3 + Math.random() * 0.55);
        outVy = -0.25 - Math.random() * 0.45;
      } else if (zone < 0.78) {
        // Left or right hand & fingertips (pose-aware)
        const useLeft = Math.random() < 0.5;
        const anchor = useLeft ? hands.leftHand : hands.rightHand;
        nx = anchor[0] + (Math.random() - 0.5) * 0.06;
        ny = anchor[1] + (Math.random() - 0.5) * 0.06;
        outVx = (useLeft ? -1 : 1) * (0.25 + Math.random() * 0.65);
        outVy = -0.45 - Math.random() * 0.85;
      } else {
        // Lower cloak & torso smoke edges
        const side = Math.random() < 0.5 ? -1 : 1;
        nx = 0.5 + side * (0.08 + Math.random() * 0.16);
        ny = 0.68 + Math.random() * 0.22;
        outVx = side * (0.2 + Math.random() * 0.4);
        outVy = -0.2 - Math.random() * 0.5;
      }

      const boost = isBurst ? 2.4 : 1;
      const roll = Math.random();
      p.kind = roll < 0.44 ? 'crimson' : roll < 0.72 ? 'smoke' : 'dust';
      p.emitter = true;
      p.x = box.left + nx * box.width;
      p.y = box.top + ny * box.height;
      p.baseVx = outVx * boost;
      p.baseVy = outVy * boost;
      p.vx = p.baseVx;
      p.vy = p.baseVy;
      p.size =
        p.kind === 'smoke'
          ? 2.4 + Math.random() * 3.4
          : p.kind === 'crimson'
            ? 1.1 + Math.random() * 2.0
            : 0.9 + Math.random() * 1.4;
      p.maxAlpha =
        p.kind === 'smoke'
          ? 0.24 + Math.random() * 0.2
          : p.kind === 'crimson'
            ? 0.55 + Math.random() * 0.35
            : 0.3 + Math.random() * 0.28;
      p.alpha = 0;
      p.life = 0;
      p.maxLife = isBurst ? 48 + Math.random() * 40 : 70 + Math.random() * 85;
      p.phase = Math.random() * Math.PI * 2;
    };

    const resetFieldParticle = (p: Particle, randomLife = false) => {
      const roll = Math.random();
      p.kind = roll < 0.22 ? 'crimson' : 'dust';
      p.emitter = false;
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      p.baseVx = (Math.random() - 0.5) * 0.26;
      p.baseVy = -0.12 - Math.random() * 0.24;
      p.vx = p.baseVx;
      p.vy = p.baseVy;
      p.size = p.kind === 'crimson' ? 1.0 + Math.random() * 1.7 : 0.8 + Math.random() * 1.6;
      p.maxAlpha = p.kind === 'crimson' ? 0.38 + Math.random() * 0.32 : 0.2 + Math.random() * 0.32;
      p.maxLife = 240 + Math.random() * 260;
      p.life = randomLife ? Math.random() * p.maxLife : 0;
      p.alpha = randomLife ? p.maxAlpha * 0.7 : 0;
      p.phase = Math.random() * Math.PI * 2;
    };

    for (let i = 0; i < TOTAL; i++) {
      const p: Particle = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        baseVx: 0,
        baseVy: 0,
        size: 1,
        alpha: 0,
        maxAlpha: 0.4,
        life: 0,
        maxLife: 100,
        kind: 'dust',
        emitter: false,
        phase: 0,
      };
      if (i < FIELD_COUNT) {
        resetFieldParticle(p, true);
      } else if (i < FIELD_COUNT + EMIT_COUNT) {
        resetEmitterParticle(p, false);
        p.life = Math.random() * p.maxLife;
      } else {
        p.kind = 'trail';
        p.life = 999;
        p.maxLife = 36;
        p.alpha = 0;
      }
      pool[i] = p;
    }

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      prevX: width * 0.5,
      prevY: height * 0.5,
      vx: 0,
      vy: 0,
      speed: 0,
      active: false,
    };

    let trailIdx = FIELD_COUNT + EMIT_COUNT;
    let lastTrailTime = 0;

    const emitTrailAt = (x: number, y: number, vx: number, vy: number) => {
      const p = pool[trailIdx];
      trailIdx++;
      if (trailIdx >= TOTAL) trailIdx = FIELD_COUNT + EMIT_COUNT;
      p.kind = Math.random() < 0.65 ? 'crimson' : 'dust';
      p.emitter = false;
      p.x = x + (Math.random() - 0.5) * 8;
      p.y = y + (Math.random() - 0.5) * 8;
      p.baseVx = vx * 0.14 + (Math.random() - 0.5) * 0.6;
      p.baseVy = vy * 0.14 - 0.25 + (Math.random() - 0.5) * 0.6;
      p.vx = p.baseVx;
      p.vy = p.baseVy;
      p.size = 1.2 + Math.random() * 1.8;
      p.maxAlpha = 0.72;
      p.alpha = 0.72;
      p.life = 0;
      p.maxLife = 32 + Math.random() * 18;
      p.phase = Math.random() * Math.PI * 2;
    };

    const updatePointer = (clientX: number, clientY: number) => {
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = clientX;
      pointer.y = clientY;
      pointer.vx = clientX - pointer.prevX;
      pointer.vy = clientY - pointer.prevY;
      pointer.speed = Math.hypot(pointer.vx, pointer.vy);
      pointer.active = true;

      if (pointerMarkerRef.current) {
        const scale = 1 + Math.min(pointer.speed * 0.015, 0.7);
        pointerMarkerRef.current.style.opacity = '1';
        pointerMarkerRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      const now = performance.now();
      if (pointer.speed > 4 && now - lastTrailTime > 16) {
        lastTrailTime = now;
        emitTrailAt(clientX, clientY, pointer.vx, pointer.vy);
        if (pointer.speed > 26) {
          emitTrailAt(clientX, clientY, pointer.vx * 0.8, pointer.vy * 0.8);
          spawnRipple(clientX, clientY, 85);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.speed = 0;
      if (pointerMarkerRef.current) {
        pointerMarkerRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    let lastBurstSeen = burstTriggerRef.current;
    let rafId = 0;
    let tick = 0;

    const drawFrame = (staticOnly: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const box = getCharacterBox(width, height);
      const influenceRadius = isMobile ? 115 : 165;
      const influenceSq = influenceRadius * influenceRadius;

      if (!staticOnly && burstTriggerRef.current !== lastBurstSeen) {
        lastBurstSeen = burstTriggerRef.current;
        let burstCount = 0;
        for (let i = FIELD_COUNT; i < FIELD_COUNT + EMIT_COUNT && burstCount < 34; i++) {
          resetEmitterParticle(pool[i], true);
          burstCount++;
        }
        spawnRipple(box.cx, box.cy, 150);
      }

      if (!staticOnly) {
        tick += 0.016;
        pointer.speed *= 0.9;
        pointer.vx *= 0.88;
        pointer.vy *= 0.88;
      }

      // Draw subtle energy ripples from fast cursor/pose bursts
      for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
        const r = ripples[rIdx];
        if (!r.active) continue;
        r.radius += (r.maxRadius - r.radius) * 0.1;
        r.alpha *= 0.92;
        if (r.alpha < 0.015) {
          r.active = false;
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 30, 45, ${r.alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let i = 0; i < TOTAL; i++) {
        const p = pool[i];

        if (i >= FIELD_COUNT + EMIT_COUNT && p.life >= p.maxLife) {
          continue;
        }

        if (!staticOnly) {
          p.life += 1;
          if (p.life >= p.maxLife) {
            if (p.emitter) resetEmitterParticle(p, false);
            else if (i < FIELD_COUNT) resetFieldParticle(p, false);
            else continue;
          }

          // Organic wave/curl drift
          const wave = Math.sin(tick * 1.4 + p.phase + p.y * 0.008) * 0.12;
          p.vx += (p.baseVx + wave - p.vx) * 0.045;
          p.vy += (p.baseVy - p.vy) * 0.045;

          // Interactive cursor/touch repulsion + tangential swirl
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < influenceSq && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / influenceRadius;
              const force = falloff * (1.2 + Math.min(pointer.speed * 0.09, 2.2));
              const nx = dx / dist;
              const ny = dy / dist;
              // Repel + curve tangentially around pointer
              p.vx += nx * force * 0.85 - ny * force * 0.45 + pointer.vx * falloff * 0.04;
              p.vy += ny * force * 0.85 + nx * force * 0.45 + pointer.vy * falloff * 0.04;
            }
          }

          p.x += p.vx;
          p.y += p.vy;

          if (!p.emitter && i < FIELD_COUNT) {
            if (p.x < -20) p.x = width + 20;
            if (p.x > width + 20) p.x = -20;
            if (p.y < -20) p.y = height + 20;
            if (p.y > height + 20) p.y = -20;
          }

          const progress = p.life / p.maxLife;
          const fadeIn = Math.min(progress * 5, 1);
          const fadeOut = Math.max(1 - Math.max(progress - 0.6, 0) / 0.4, 0);
          p.alpha = p.maxAlpha * fadeIn * fadeOut;
        }

        // Protect Shadow Spirit face & glowing eyes from being covered by particles
        const fdx = (p.x - box.faceCx) / box.faceRx;
        const fdy = (p.y - box.faceCy) / box.faceRy;
        const faceDistSq = fdx * fdx + fdy * fdy;
        if (faceDistSq < 1) continue;
        const faceMask = faceDistSq < 1.8 ? (faceDistSq - 1) / 0.8 : 1;
        const drawAlpha = p.alpha * faceMask;
        if (drawAlpha <= 0.01) continue;

        if (p.kind === 'crimson') {
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 1.3) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - p.vx * 3.2, p.y - p.vy * 3.2);
            ctx.strokeStyle = `rgba(255, 38, 56, ${drawAlpha})`;
            ctx.lineWidth = p.size * 0.85;
            ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(255, 38, 56, ${drawAlpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (p.kind === 'smoke') {
          ctx.fillStyle = `rgba(38, 40, 48, ${drawAlpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(224, 220, 214, ${drawAlpha})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }
    };

    if (prefersReduced) {
      drawFrame(true);
      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('touchmove', onTouchMove);
        document.removeEventListener('mouseleave', onPointerLeave);
      };
    }

    const loop = () => {
      if (!document.hidden) {
        drawFrame(false);
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [prefersReduced]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[12]"
      />
      {!prefersReduced && (
        <div
          ref={pointerMarkerRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 hidden h-3 w-3 rounded-full border border-[#FF1E2D]/80 bg-white/20 opacity-0 transition-opacity duration-200 md:block"
        />
      )}
    </>
  );
}
