'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { ScrollZoomSection } from '@/components/shadow/ScrollZoomSection';
import { TEJA_PROFILE } from '@/data/profile';
import { MOTION_STAGGER, MOTION_TIMING } from '@/lib/motionConfig';
import {
  AnimatedDivider,
  DirectionalReveal,
  KineticText,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { MasterTextReveal } from '@/components/motion/MasterTextReveal';

export default function AboutPage() {
  return (
    <div className="relative min-h-screen text-[#f5f5f7]">
      <SiteHeader />

      <main className="relative z-20 mx-auto max-w-4xl px-4 pt-24 pb-14 sm:px-6 md:pt-28 md:pb-20 lg:px-8">
        <header>
          <DirectionalReveal direction="left" distance={16} duration={MOTION_TIMING.small} immediate>
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#FF1E2D] uppercase">
              About — {TEJA_PROFILE.fullName}
            </p>
          </DirectionalReveal>
          <KineticText
            as="h1"
            text="Ideas, systems, and software built to be used."
            highlightWords={['systems,', 'used.']}
            immediate
            className="font-display mt-3 block text-4xl leading-[1.02] font-extrabold tracking-tight text-white sm:text-6xl"
          />
          <DirectionalReveal direction="bottom" distance={14} delay={0.14} duration={MOTION_TIMING.paragraph} immediate>
            <MasterTextReveal
              text={TEJA_PROFILE.introParagraph}
              as="p"
              variant="paragraph"
              delayMs={180}
              immediate
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
            />
          </DirectionalReveal>
        </header>

        <div className="mt-14 space-y-12">
          {TEJA_PROFILE.aboutChapters.map((chapter, idx) => (
            <ScrollZoomSection key={chapter.index} id={`chapter-${chapter.index}`}>
              <AnimatedDivider className="mb-10 h-px bg-white/10" delay={idx * 0.04} />
              <div className="grid gap-4 sm:grid-cols-12 sm:gap-8">
                <div className="sm:col-span-4">
                  <DirectionalReveal direction="left" distance={14} duration={MOTION_TIMING.small}>
                    <MasterTextReveal
                      text={chapter.index}
                      as="p"
                      variant="metadata"
                      className="font-mono text-xs tracking-[0.2em] text-[#FF1E2D] uppercase"
                    />
                  </DirectionalReveal>
                  <KineticText
                    as="h2"
                    text={chapter.title}
                    className="font-display mt-1.5 block text-2xl font-bold tracking-tight text-white"
                  />
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:col-span-8 sm:text-base">
                  {chapter.paragraphs.map((paragraph, pIdx) => (
                    <DirectionalReveal
                      key={pIdx}
                      direction="bottom"
                      distance={16}
                      delay={pIdx * MOTION_STAGGER.medium}
                      duration={MOTION_TIMING.paragraph}
                    >
                      <MasterTextReveal
                        text={paragraph}
                        as="p"
                        variant="paragraph"
                        delayMs={pIdx * 110}
                      />
                    </DirectionalReveal>
                  ))}
                </div>
              </div>
            </ScrollZoomSection>
          ))}
        </div>

        <AnimatedDivider className="mt-14 mb-10 h-px bg-white/10" />

        <StaggerContainer className="flex flex-wrap items-center gap-4" stagger={MOTION_STAGGER.medium}>
          <StaggerItem direction="left">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#E11D48] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#FF1E2D]"
            >
              Explore All 18 Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </StaggerItem>
          <StaggerItem direction="bottom">
            <a
              href={`mailto:${TEJA_PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition hover:border-[#E11D48]/60"
            >
              <Mail className="h-4 w-4 text-[#E11D48]" />
              {TEJA_PROFILE.email}
            </a>
          </StaggerItem>
          <StaggerItem direction="right">
            <a
              href="https://github.com/KTejaReddy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-zinc-400 uppercase transition hover:text-white"
            >
              GitHub (@KTejaReddy)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </StaggerItem>
        </StaggerContainer>
      </main>

      <SiteFooter />
    </div>
  );
}
