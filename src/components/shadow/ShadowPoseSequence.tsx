'use client';

import React from 'react';
import { ShadowSpirit2D } from './ShadowSpirit2D';
import { useShadowStore } from './useShadowStore';

export function ShadowPoseSequence() {
  const activeSection = useShadowStore((s) => s.activeSection);
  return <ShadowSpirit2D activeSection={activeSection} />;
}
