'use client';

import React from 'react';

interface HandPanelLayoutProps {
  left?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}

/**
 * Aligns holographic panels directly above the left and right outstretched hands
 * of the centered 2D Shadow Spirit, leaving the central head, halo, and red eyes unobstructed.
 */
export function HandPanelLayout({ left, right, className = '' }: HandPanelLayoutProps) {
  return (
    <div className={`grid items-center gap-6 lg:grid-cols-12 ${className}`}>
      <div className="lg:col-span-4 lg:-mt-10">{left}</div>
      <div className="hidden min-h-[260px] lg:col-span-4 lg:block" aria-hidden="true" />
      <div className="lg:col-span-4 lg:-mt-10">{right}</div>
    </div>
  );
}
