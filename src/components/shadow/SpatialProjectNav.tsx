'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import type { ProjectDetail } from '@/data/projectDetails';

interface SpatialProjectNavProps {
  projects: ProjectDetail[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
}

/**
 * Spatial depth-layered project name navigation inspired by Nice Underground.
 * Subordinate to the Shadow Spirit; subtle cursor parallax shifts depth layers without hurting readability.
 */
export function SpatialProjectNav({
  projects,
  selectedSlug,
  onSelect,
}: SpatialProjectNavProps) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      el.style.setProperty('--px', nx.toFixed(3));
      el.style.setProperty('--py', ny.toFixed(3));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced]);

  return (
    <div
      ref={stageRef}
      className="max-h-[540px] divide-y divide-white/10 overflow-y-auto pr-1 [perspective:900px]"
    >
      {projects.map((proj, idx) => {
        const isSelected = selectedSlug === proj.slug;
        const depth = ((idx % 3) - 1) * 6;
        return (
          <button
            key={proj.slug}
            type="button"
            onClick={() => onSelect(proj.slug)}
            style={
              prefersReduced
                ? undefined
                : {
                    transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth * 0.4}px), 0)`,
                  }
            }
            className={`group block w-full cursor-pointer py-3 text-left transition-all duration-200 ${
              isSelected
                ? 'rounded-lg bg-white/[0.05] px-2.5'
                : 'hover:bg-white/[0.02] hover:pl-1.5'
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span
                className={`font-display text-lg font-extrabold tracking-tight transition ${
                  isSelected
                    ? 'text-[#FF1E2D]'
                    : 'text-white/85 group-hover:text-white'
                }`}
              >
                {proj.name}
              </span>
              <span className="font-mono text-[10px] text-zinc-500 uppercase">
                {proj.technologies[0]}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] text-zinc-400 uppercase">
              {proj.domain}
              {proj.visibility === 'private' ? ' · Private' : ''}
            </p>
          </button>
        );
      })}
    </div>
  );
}
