'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from 'lucide-react';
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
import { WorkTypesMarquee } from './WorkTypesMarquee';
import { SkillSetSection } from './SkillSetSection';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { ShaderHeadline } from './ShaderHeadline';
import { TerminalBootIntro } from './TerminalBootIntro';
import { ScrollZoomSection } from './ScrollZoomSection';
import { HolographicPanel } from './HolographicPanel';
import { type ShadowSectionIndex, useShadowStore } from './useShadowStore';

// Maps all 7 numbered homepage stages to their section IDs and 2D Shadow Spirit poses.
// Existing 5 stages (01–05) are preserved verbatim; 06 = Types of Work, 07 = Skill Set.
const HOMEPAGE_CHAPTERS: {
  poseIndex: ShadowSectionIndex;
  code: string;
  id: string;
  label: string;
}[] = [
  { poseIndex: 0, code: '01', id: 'section-intro', label: 'Intro' },
  { poseIndex: 1, code: '02', id: 'section-about', label: 'Philosophy' },
  { poseIndex: 2, code: '03', id: 'section-craft', label: 'Craft' },
  { poseIndex: 3, code: '04', id: 'section-work-portal', label: 'Work' },
  { poseIndex: 6, code: '05', id: 'section-contact', label: 'Contact' },
  { poseIndex: 4, code: '06', id: 'section-work-types', label: 'Types of Work' },
  { poseIndex: 5, code: '07', id: 'section-skill-set', label: 'Skill Set' },
];

export function PortfolioScrollController() {
  const setActiveSection = useShadowStore((s) => s.setActiveSection);
  const setScrollProgress = useShadowStore((s) => s.setScrollProgress);

  const [activeChapterId, setActiveChapterId] = useState<string>('section-intro');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(window.scrollY / maxScroll);

      const mid = window.innerHeight * 0.45;
      let bestChapter = 0;
      let bestDist = Infinity;
      HOMEPAGE_CHAPTERS.forEach((chap, i) => {
        const el = document.getElementById(chap.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist =
          rect.top <= mid && rect.bottom >= mid
            ? 0
            : Math.min(Math.abs(rect.top - mid), Math.abs(rect.bottom - mid));
        if (dist < bestDist) {
          bestDist = dist;
          bestChapter = i;
        }
      });
      const current = HOMEPAGE_CHAPTERS[bestChapter] ?? HOMEPAGE_CHAPTERS[0];
      setActiveChapterId(current.id);
      setActiveSection(current.poseIndex);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [setActiveSection, setScrollProgress]);

  const handleStageClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    chap: (typeof HOMEPAGE_CHAPTERS)[number]
  ) => {
    e.preventDefault();
    const target = document.getElementById(chap.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveChapterId(chap.id);
    setActiveSection(chap.poseIndex);
    if (chap.code === '06') {
      track('types_of_work_nav_click', { stage: '06' });
    } else if (chap.code === '07') {
      track('skill_set_nav_click', { stage: '07' });
    }
  };

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(TEJA_PROFILE.email);
      setCopiedEmail(true);
      track('contact_email_copy');
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#f5f5f7]">
      <TerminalBootIntro />
      <SiteHeader />

      {/* Left-edge vertical 7-stage chapter rail (desktop) */}
      <nav
        aria-label="Homepage chapters"
        data-testid="chapter-nav-desktop"
        className="fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
      >
        {HOMEPAGE_CHAPTERS.map((chap) => {
          const isActive = activeChapterId === chap.id;
          return (
            <a
              key={chap.id}
              href={`#${chap.id}`}
              onClick={(e) => handleStageClick(e, chap)}
              aria-current={isActive ? 'true' : undefined}
              title={`${chap.code} — ${chap.label}`}
              aria-label={`Stage ${chap.code}: ${chap.label}`}
              className={`group flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase transition duration-500 ${
                isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <span
                className={`h-px transition-all duration-500 ${
                  isActive ? 'w-6 bg-[#FF1E2D]' : 'w-3 bg-zinc-700 group-hover:bg-zinc-400'
                }`}
              />
              <span>{chap.code}</span>
            </a>
          );
        })}
      </nav>

      {/* Compact mobile/tablet 7-stage navigator */}
      <nav
        aria-label="Mobile stage navigation"
        data-testid="chapter-nav-mobile"
        className="fixed right-3 bottom-3 left-3 z-30 mx-auto flex max-w-sm items-center justify-between rounded-full border border-white/12 bg-[#0b0b0e]/85 px-3 py-2 backdrop-blur-md lg:hidden"
      >
        {HOMEPAGE_CHAPTERS.map((chap) => {
          const isActive = activeChapterId === chap.id;
          return (
            <a
              key={`mob-${chap.id}`}
              href={`#${chap.id}`}
              onClick={(e) => handleStageClick(e, chap)}
              aria-current={isActive ? 'true' : undefined}
              aria-label={`Stage ${chap.code}: ${chap.label}`}
              className={`relative flex flex-col items-center px-1.5 py-0.5 font-mono text-[10px] tracking-[0.14em] transition ${
                isActive ? 'text-white font-semibold' : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <span>{chap.code}</span>
              <span
                aria-hidden="true"
                className={`mt-0.5 h-0.5 rounded-full transition-all duration-300 ${
                  isActive ? 'w-3.5 bg-[#FF1E2D]' : 'w-0 bg-transparent'
                }`}
              />
            </a>
          );
        })}
      </nav>

      <main className="relative z-20 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* 01 — HERO INTRODUCTION (Identity, Headline, Shadow Spirit, Particle Field — zero project lists) */}
        <ScrollZoomSection
          id="section-intro"
          sectionRef={(el) => {
            sectionRefs.current[0] = el;
          }}
          className="flex min-h-[calc(100vh-4.5rem)] flex-col justify-between pt-52 pb-8 lg:pt-6 lg:pb-10"
        >
          <div className="grid gap-4 sm:grid-cols-12">
            <DirectionalReveal
              direction="left"
              distance={18}
              duration={MOTION_TIMING.small}
              immediate
              className="sm:col-span-6"
            >
              <MasterTextReveal
                text={TEJA_PROFILE.fullName}
                as="p"
                variant="project"
                immediate
                className="font-display text-lg font-bold tracking-tight text-white"
              />
              <MasterTextReveal
                text="Software Engineer & Systems Builder"
                as="p"
                variant="metadata"
                delayMs={120}
                immediate
                className="text-xs text-zinc-400"
              />
            </DirectionalReveal>
            <DirectionalReveal
              direction="right"
              distance={18}
              delay={0.1}
              duration={MOTION_TIMING.small}
              immediate
              className="hidden text-right font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase sm:col-span-6 sm:block"
            >
              <MasterTextReveal
                text="01 // INTRODUCTION"
                as="p"
                variant="metadata"
                immediate
                className="text-[#FF1E2D]"
              />
              <MasterTextReveal
                text={`BASED IN ${TEJA_PROFILE.location}`}
                as="p"
                variant="metadata"
                delayMs={140}
                immediate
              />
            </DirectionalReveal>
          </div>

          <DirectionalReveal
            direction="zoom"
            distance={14}
            delay={0.14}
            duration={MOTION_TIMING.heading}
            immediate
            className="mt-auto pt-12 pb-4 lg:pt-72"
          >
            <ShaderHeadline
              as="h1"
              className="font-display text-center text-4xl leading-[0.88] font-black tracking-tight text-white uppercase drop-shadow-[0_0_24px_rgba(255,255,255,0.22)] sm:text-6xl lg:text-[4.8rem] xl:text-[5.8rem]"
              lines={[
                { text: 'Building systems', className: 'lg:-translate-x-10' },
                { text: 'that connect ideas', className: 'lg:translate-x-10 text-zinc-100' },
                { text: 'and software.', className: 'lg:-translate-x-4 text-[#FF1E2D]' },
              ]}
            />
          </DirectionalReveal>

          <div className="space-y-6">
            <div className="mx-auto max-w-xl text-center">
              <DirectionalReveal
                direction="bottom"
                distance={16}
                delay={0.22}
                duration={MOTION_TIMING.paragraph}
                immediate
              >
                <MasterTextReveal
                  text="I design and build practical software from first principles — turning open-ended ideas into calm, dependable tools people can actually use."
                  as="p"
                  variant="paragraph"
                  delayMs={240}
                  immediate
                  className="text-sm leading-relaxed text-zinc-300 sm:text-base"
                />
              </DirectionalReveal>
              <StaggerContainer
                className="mt-5 flex flex-wrap items-center justify-center gap-6 font-mono text-xs tracking-[0.18em] uppercase"
                stagger={MOTION_STAGGER.medium}
                immediate
              >
                <StaggerItem direction="left">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E11D48] px-5 py-2 text-white transition hover:bg-[#FF1E2D]"
                  >
                    Explore Work
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </StaggerItem>
                <StaggerItem direction="bottom">
                  <Link href="/about" className="text-zinc-300 transition hover:text-white">
                    About
                  </Link>
                </StaggerItem>
                <StaggerItem direction="right">
                  <a
                    href={`mailto:${TEJA_PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-[#FF1E2D]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#E11D48]" />
                    Contact
                  </a>
                </StaggerItem>
              </StaggerContainer>
            </div>

            <DirectionalReveal
              direction="bottom"
              distance={10}
              delay={0.34}
              duration={MOTION_TIMING.small}
              immediate
              className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase"
            >
              <span>MOVE CURSOR TO DISTURB CLOUD</span>
              <span className="inline-flex items-center gap-2 text-zinc-400">
                Scroll to Explore
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#FF1E2D]" />
              </span>
              <span className="hidden sm:inline">SCROLL UP IN · DOWN OUT</span>
            </DirectionalReveal>
          </div>
        </ScrollZoomSection>

        {/* 02 — PHILOSOPHY (About pose, personal narrative without project/tech lists) */}
        <ScrollZoomSection
          id="section-about"
          sectionRef={(el) => {
            sectionRefs.current[1] = el;
          }}
          className="py-28"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <DirectionalReveal direction="left" distance={18} duration={MOTION_TIMING.small}>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#FF1E2D] uppercase">
                  02 // Philosophy
                </p>
              </DirectionalReveal>
              <KineticText
                as="h2"
                text="Built from first principles."
                highlightWords={['first', 'principles.']}
                className="font-display mt-2 block text-4xl leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:text-5xl"
              />
              <DirectionalReveal
                direction="left"
                distance={20}
                delay={0.12}
                duration={MOTION_TIMING.paragraph}
              >
                <MasterTextReveal
                  text="Every system starts as a direct question: what is the simplest, most honest boundary between data, logic, and the person using it?"
                  as="p"
                  variant="paragraph"
                  delayMs={140}
                  className="mt-5 text-sm leading-relaxed text-zinc-300"
                />
              </DirectionalReveal>
            </div>

            <div className="hidden min-h-[280px] lg:col-span-4 lg:block" aria-hidden="true" />

            <div className="lg:col-span-4">
              <HolographicPanel label="Approach" tilt="right">
                <DirectionalReveal
                  direction="right"
                  distance={16}
                  duration={MOTION_TIMING.paragraph}
                >
                  <MasterTextReveal
                    text={TEJA_PROFILE.buildPhilosophy}
                    as="p"
                    variant="paragraph"
                    className="text-sm leading-relaxed text-zinc-200"
                  />
                </DirectionalReveal>
                <AnimatedDivider className="mt-4 h-px bg-white/10" />
                <DirectionalReveal
                  direction="bottom"
                  distance={12}
                  delay={0.12}
                  duration={MOTION_TIMING.small}
                  className="mt-4"
                >
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition hover:text-[#FF1E2D]"
                  >
                    Read Full Story
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </DirectionalReveal>
              </HolographicPanel>
            </div>
          </div>
        </ScrollZoomSection>

        {/* 03 — CRAFT (Build pose, focused personal perspective) */}
        <ScrollZoomSection
          id="section-craft"
          sectionRef={(el) => {
            sectionRefs.current[2] = el;
          }}
          className="py-28"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <HolographicPanel label="03 // Practice" tilt="left">
                <KineticText
                  as="h2"
                  text="Experiment first, refine until clear."
                  className="font-display block text-3xl leading-[0.98] font-extrabold tracking-tight text-white uppercase"
                />
                <DirectionalReveal
                  direction="bottom"
                  distance={16}
                  delay={0.12}
                  duration={MOTION_TIMING.paragraph}
                >
                  <MasterTextReveal
                    text="I learn by building real prototypes end-to-end — testing constraints early, shaping interfaces around genuine workflows, and keeping control over every layer."
                    as="p"
                    variant="paragraph"
                    delayMs={120}
                    className="mt-4 text-sm leading-relaxed text-zinc-300"
                  />
                </DirectionalReveal>
              </HolographicPanel>
            </div>

            <div className="hidden min-h-[280px] lg:col-span-4 lg:block" aria-hidden="true" />

            <div className="lg:col-span-4">
              <DirectionalReveal direction="right" distance={18} duration={MOTION_TIMING.small}>
                <MasterTextReveal
                  text="03 // Craft"
                  as="p"
                  variant="metadata"
                  className="font-mono text-[10px] tracking-[0.22em] text-[#FF1E2D] uppercase"
                />
              </DirectionalReveal>
              <KineticText
                as="h2"
                text="Software should feel alive."
                highlightWords={['alive.']}
                className="font-display mt-2 block text-4xl leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:text-5xl"
              />
              <DirectionalReveal
                direction="right"
                distance={18}
                delay={0.14}
                duration={MOTION_TIMING.paragraph}
              >
                <MasterTextReveal
                  text="Whether behind the scenes or in an interactive browser space, good engineering balances dependability with thoughtful visual craft."
                  as="p"
                  variant="paragraph"
                  delayMs={140}
                  className="mt-4 text-sm leading-relaxed text-zinc-300"
                />
              </DirectionalReveal>
            </div>
          </div>
        </ScrollZoomSection>

        {/* OVERSIZED GREEN WORK-TYPES TYPOGRAPHY (immediately before Explore My Work) */}
        <WorkTypesMarquee />

        {/* 04 — MINIMAL WORK PORTAL (Invites visitor to dedicated Work page without listing projects here) */}
        <ScrollZoomSection
          id="section-work-portal"
          sectionRef={(el) => {
            sectionRefs.current[3] = el;
          }}
          className="py-32"
        >
          <div className="mx-auto max-w-2xl text-center">
            <DirectionalReveal direction="top" distance={14} duration={MOTION_TIMING.small}>
              <MasterTextReveal
                text="04 // Selected Archive"
                as="p"
                variant="metadata"
                className="font-mono text-[10px] tracking-[0.24em] text-[#FF1E2D] uppercase"
              />
            </DirectionalReveal>
            <KineticText
              as="h2"
              text="Explore My Work."
              highlightWords={['Work.']}
              className="font-display mt-3 block text-5xl leading-[0.92] font-black tracking-tight text-white uppercase sm:text-6xl"
            />
            <DirectionalReveal
              direction="bottom"
              distance={16}
              delay={0.14}
              duration={MOTION_TIMING.paragraph}
            >
              <MasterTextReveal
                text="Browse the dedicated Work directory to inspect individual systems, interface concepts, live deployments, and architecture notes."
                as="p"
                variant="paragraph"
                delayMs={140}
                className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base"
              />
            </DirectionalReveal>
            <StaggerContainer
              className="mt-7 flex flex-wrap items-center justify-center gap-5"
              stagger={MOTION_STAGGER.medium}
            >
              <StaggerItem direction="left">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E11D48] px-6 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#FF1E2D]"
                >
                  Open Work Page
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </ScrollZoomSection>

        {/* SKILL SET SECTION (immediately before Contact) */}
        <SkillSetSection />

        {/* 05 — CONTACT (Welcoming Shadow Spirit pose) */}
        <ScrollZoomSection
          id="section-contact"
          sectionRef={(el) => {
            sectionRefs.current[4] = el;
          }}
          className="py-24"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <DirectionalReveal direction="left" distance={16} duration={MOTION_TIMING.small}>
                <MasterTextReveal
                  text="05 // Get in Touch"
                  as="p"
                  variant="metadata"
                  className="font-mono text-[10px] tracking-[0.22em] text-[#FF1E2D] uppercase"
                />
              </DirectionalReveal>
              <KineticText
                as="h2"
                text="Let's build something real."
                highlightWords={['something', 'real.']}
                className="font-display mt-2 block text-4xl leading-[0.95] font-black tracking-tight text-white uppercase sm:text-5xl"
              />
              <DirectionalReveal
                direction="bottom"
                distance={16}
                delay={0.1}
                duration={MOTION_TIMING.paragraph}
              >
                <MasterTextReveal
                  text="Open for collaborations, systems engineering discussions, and product ideas."
                  as="p"
                  variant="paragraph"
                  delayMs={120}
                  className="mt-4 text-sm leading-relaxed text-zinc-300"
                />
              </DirectionalReveal>
              <DirectionalReveal
                direction="left"
                distance={14}
                delay={0.16}
                duration={MOTION_TIMING.small}
                className="mt-6 flex flex-wrap items-center gap-4"
              >
                <a
                  href={`mailto:${TEJA_PROFILE.email}`}
                  onClick={() => track('contact_email_click', { location: 'contact_section' })}
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium text-white transition hover:text-[#FF1E2D]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#E11D48]" />
                  <MasterTextReveal text={TEJA_PROFILE.email} as="span" variant="metadata" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E11D48] px-3.5 py-1.5 font-mono text-[10px] font-semibold text-white uppercase transition hover:bg-[#FF1E2D]"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </DirectionalReveal>
            </div>

            <div className="hidden min-h-[240px] lg:col-span-4 lg:block" aria-hidden="true" />

            <div className="lg:col-span-4">
              <HolographicPanel label="Links & Destinations" tilt="right">
                <StaggerContainer className="divide-y divide-white/10" stagger={MOTION_STAGGER.fast}>
                  {TEJA_PROFILE.links.map((link) => (
                    <StaggerItem key={link.label} direction="right">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3 text-xs font-medium text-zinc-200 transition hover:text-white"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                      </a>
                    </StaggerItem>
                  ))}
                  <StaggerItem direction="right">
                    <Link
                      href="/projects"
                      className="flex items-center justify-between py-3 text-xs font-medium text-zinc-200 transition hover:text-white"
                    >
                      <span>Work Directory</span>
                      <ArrowRight className="h-4 w-4 text-zinc-400" />
                    </Link>
                  </StaggerItem>
                  <StaggerItem direction="right">
                    <a
                      href={`mailto:${TEJA_PROFILE.email}`}
                      onClick={() => track('contact_email_click', { location: 'contact_panel' })}
                      className="flex items-center justify-between py-3 text-xs font-semibold text-white transition hover:text-[#FF1E2D]"
                    >
                      <span>{TEJA_PROFILE.email}</span>
                      <Mail className="h-4 w-4 text-[#E11D48]" />
                    </a>
                  </StaggerItem>
                </StaggerContainer>
              </HolographicPanel>
            </div>
          </div>
        </ScrollZoomSection>
      </main>

      <div className="relative z-20">
        <SiteFooter />
      </div>
    </div>
  );
}
