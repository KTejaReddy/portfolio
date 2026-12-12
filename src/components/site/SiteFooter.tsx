'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink, Mail } from 'lucide-react';
import { TEJA_PROFILE } from '@/data/profile';
import { MOTION_STAGGER, MOTION_TIMING } from '@/lib/motionConfig';
import {
  AnimatedDivider,
  DirectionalReveal,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { MasterTextReveal } from '@/components/motion/MasterTextReveal';

export function SiteFooter() {
  return (
    <footer className="relative z-20 bg-[#070709]/80 text-[#f5f5f7] backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedDivider className="h-px bg-white/10" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <DirectionalReveal direction="left" distance={14} duration={MOTION_TIMING.small}>
              <MasterTextReveal
                text={TEJA_PROFILE.fullName}
                as="p"
                variant="metadata"
                className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase"
              />
            </DirectionalReveal>
            <DirectionalReveal direction="bottom" distance={14} delay={0.08} duration={MOTION_TIMING.paragraph}>
              <MasterTextReveal
                text={TEJA_PROFILE.tagline}
                as="p"
                variant="paragraph"
                delayMs={120}
                className="mt-2 max-w-md text-xs leading-relaxed text-zinc-400"
              />
            </DirectionalReveal>
          </div>

          <nav aria-label="Footer navigation">
            <StaggerContainer
              className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400"
              stagger={MOTION_STAGGER.fast}
            >
              <StaggerItem direction="bottom">
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </StaggerItem>
              <StaggerItem direction="bottom">
                <Link href="/projects" className="transition hover:text-white">
                  Work
                </Link>
              </StaggerItem>
              <StaggerItem direction="bottom">
                <Link href="/about" className="transition hover:text-white">
                  About
                </Link>
              </StaggerItem>
              <StaggerItem direction="bottom">
                <Link href="/#section-contact" className="transition hover:text-white">
                  Contact
                </Link>
              </StaggerItem>
              <StaggerItem direction="bottom">
                <a
                  href={`mailto:${TEJA_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-[#E11D48]" />
                  {TEJA_PROFILE.email}
                </a>
              </StaggerItem>
              <StaggerItem direction="right">
                <a
                  href="https://github.com/KTejaReddy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition hover:text-white"
                >
                  GitHub <ExternalLink className="h-3 w-3" />
                </a>
              </StaggerItem>
            </StaggerContainer>
          </nav>
        </div>
      </div>
    </footer>
  );
}
