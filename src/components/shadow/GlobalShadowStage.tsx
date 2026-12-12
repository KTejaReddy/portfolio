'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { ShadowAtmosphere } from './ShadowAtmosphere';
import { ShadowParticleUniverse } from './ShadowParticleUniverse';
import { ShadowSpirit2D } from './ShadowSpirit2D';
import { type ShadowSectionIndex, useShadowStore } from './useShadowStore';

/**
 * Universal Shadow Spirit & full-body red particle stage shared across all portfolio pages.
 */
export function GlobalShadowStage() {
  const pathname = usePathname() || '/';
  const homeSection = useShadowStore((s) => s.activeSection);

  let activeSection: ShadowSectionIndex = homeSection;
  let backdropOpacity = 1;
  let particleIntensity = 1;

  if (pathname !== '/') {
    backdropOpacity = 0.42;
    particleIntensity = 0.68;
    if (pathname.startsWith('/about')) {
      activeSection = 1;
    } else if (pathname === '/projects' || pathname === '/projects/') {
      activeSection = 3;
    } else if (pathname.startsWith('/projects/')) {
      activeSection = 4;
    } else {
      activeSection = 0;
    }
  }

  return (
    <>
      <ShadowAtmosphere />
      <ShadowSpirit2D activeSection={activeSection} backdropOpacity={backdropOpacity} />
      <ShadowParticleUniverse intensity={particleIntensity} />
    </>
  );
}
