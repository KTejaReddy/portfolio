'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ScrollProgress } from '@/components/motion/MotionPrimitives';
import { MasterTextReveal } from '@/components/motion/MasterTextReveal';
import { EASE_SNAPPY, MOTION_STAGGER, MOTION_TIMING } from '@/lib/motionConfig';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/#section-contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollY } = useScroll();
  const prevScrollY = useRef(0);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const targetNavScale = useMotionValue(1);
  const targetNavZ = useMotionValue(0);

  const springCfg = { stiffness: 110, damping: 26, mass: 0.9 };
  const navScale = useSpring(targetNavScale, springCfg);
  const navZ = useSpring(targetNavZ, springCfg);
  const navFilter = useTransform(navZ, [-110, -25, 0, 95], [
    'blur(1.2px)',
    'blur(0.25px)',
    'blur(0px)',
    'blur(0px)',
  ]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (prefersReduced) return;
    if (latest <= 12) {
      prevScrollY.current = latest;
      if (settleTimer.current) clearTimeout(settleTimer.current);
      targetNavScale.set(1);
      targetNavZ.set(0);
      return;
    }
    const delta = latest - prevScrollY.current;
    if (Math.abs(delta) < 6) return;
    prevScrollY.current = latest;

    if (delta > 0) {
      // Scrolling DOWN -> emerge OUT of the screen toward the viewer
      targetNavScale.set(1.05);
      targetNavZ.set(95);
    } else {
      // Scrolling UP -> recede INTO the screen
      targetNavScale.set(0.90);
      targetNavZ.set(-110);
    }

    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      targetNavScale.set(1);
      targetNavZ.set(0);
    }, 1200);
  });

  useEffect(() => {
    return () => {
      if (settleTimer.current) clearTimeout(settleTimer.current);
    };
  }, []);

  const isNavActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50 isolate px-4 py-4 [perspective:900px] sm:px-8 lg:px-12">
        <motion.div
          data-nav-zoom="true"
          style={
            prefersReduced
              ? undefined
              : { scale: navScale, z: navZ, filter: navFilter }
          }
          className="mx-auto flex max-w-6xl origin-center items-center justify-between gap-4 will-change-transform"
        >
          <Link
            href="/"
            aria-label="Teja Home"
            className="font-mono text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition hover:text-[#FF1E2D]"
          >
            TEJA<span className="text-[#FF1E2D]">.</span>
          </Link>

          <nav
            className="hidden flex-1 items-center justify-around md:flex"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item, idx) => {
              const active = isNavActive(item.href);
              return (
                <motion.div
                  key={item.href}
                  initial={prefersReduced ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: MOTION_TIMING.nav,
                    delay: idx * MOTION_STAGGER.fast,
                    ease: EASE_SNAPPY,
                  }}
                >
                  <Link
                    href={item.href}
                    className={`font-mono text-[11px] tracking-[0.2em] uppercase transition ${
                      active ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {active && <span className="mr-1.5 text-[#FF1E2D]" aria-hidden="true">·</span>}
                    <MasterTextReveal
                      text={item.label}
                      as="span"
                      variant="nav"
                      delayMs={idx * 90}
                      immediate
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="cursor-pointer rounded-full border border-white/12 bg-white/5 p-1.5 text-white transition active:scale-95 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: MOTION_TIMING.hover, ease: EASE_SNAPPY }}
              className="mx-auto mt-3 max-w-xs rounded-2xl border border-white/12 bg-[#0c0c10]/95 p-3 shadow-2xl backdrop-blur-md md:hidden"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-3 py-2 font-mono text-xs tracking-wider uppercase transition ${
                        active ? 'bg-white text-[#08080a] font-semibold' : 'text-zinc-300 hover:bg-white/10'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
