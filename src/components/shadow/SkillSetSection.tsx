'use client';

import React from 'react';
import {
  AnimatedDivider,
  DirectionalReveal,
} from '@/components/motion/MotionPrimitives';
import { MasterTextReveal } from '@/components/motion/MasterTextReveal';
import { MOTION_TIMING } from '@/lib/motionConfig';

interface SkillGroup {
  index: string;
  title: string;
  accent: 'green' | 'red';
  skills: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'AI & Intelligent Systems',
    accent: 'green',
    skills: [
      'Agentic AI Development',
      'Autonomous Agent Architecture',
      'Local AI Model Integration (Ollama, Qwen)',
      'AI Workflow Automation',
      'Plugin-Based Application Architecture',
      'AI Media Generation Pipelines (ComfyUI)',
      'Speech-to-Text & Text-to-Speech Integration',
      'Real-Time Voice & Avatar Integration',
    ],
  },
  {
    index: '02',
    title: '3D & Interactive Development',
    accent: 'red',
    skills: [
      'Interactive 3D Web Development',
      'Three.js & React Three Fiber',
      '3D Asset Integration and Optimization',
    ],
  },
  {
    index: '03',
    title: 'Cybersecurity & Research',
    accent: 'green',
    skills: [
      'Web Application Security Analysis',
      'Vulnerability Assessment & Security Research',
      'Source Code Security Auditing',
      'API Security Testing',
    ],
  },
  {
    index: '04',
    title: 'Quantitative & Financial Systems',
    accent: 'red',
    skills: [
      'Algorithmic Trading System Development',
      'Quantitative Strategy Backtesting',
      'Historical Financial Data Engineering',
      'Real-Time Market Monitoring Systems',
      'Risk Management Engine Development',
    ],
  },
  {
    index: '05',
    title: 'Software & Application Engineering',
    accent: 'green',
    skills: [
      'Deterministic Text Analysis Systems',
      'Enterprise ERP Development',
      'Software Architecture & System Design',
      'Desktop Application Engineering',
      'Automated Testing & Quality Assurance',
    ],
  },
];

/**
 * Editorial SKILL SET section positioned immediately before Contact.
 * Reuses MasterTextReveal and DirectionalReveal for consistent slow cinematic
 * glyph reconstruction and staggered scroll reveals across all 5 groups (25 skills).
 */
export function SkillSetSection() {
  return (
    <section
      id="section-skill-set"
      aria-label="Skill Set"
      className="py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col gap-3 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <DirectionalReveal direction="left" distance={14} duration={MOTION_TIMING.small}>
              <MasterTextReveal
                text="TECHNICAL CAPABILITIES"
                as="p"
                variant="metadata"
                className="font-mono text-[10px] tracking-[0.24em] text-[#22E584]/85 uppercase"
              />
            </DirectionalReveal>
            <DirectionalReveal direction="left" distance={22} delay={0.06} duration={MOTION_TIMING.heading}>
              <MasterTextReveal
                text="SKILL SET"
                as="h2"
                variant="heading"
                className="font-display mt-2 block text-4xl leading-[0.94] font-black tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              />
            </DirectionalReveal>
          </div>

          <DirectionalReveal direction="right" distance={14} delay={0.12} duration={MOTION_TIMING.small}>
            <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
              5 Disciplines · 25 Capabilities
            </span>
          </DirectionalReveal>
        </div>

        <AnimatedDivider className="h-px bg-white/12" />

        <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gIdx) => {
            const isGreen = group.accent === 'green';
            return (
              <div
                key={group.title}
                className="relative border-t border-white/10 pt-5"
              >
                <DirectionalReveal
                  direction={gIdx % 2 === 0 ? 'left' : 'bottom'}
                  distance={16}
                  delay={gIdx * 0.06}
                  duration={MOTION_TIMING.small}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.2em] ${
                        isGreen ? 'text-[#22E584]' : 'text-[#FF1E2D]'
                      }`}
                    >
                      {group.index}
                    </span>
                    <MasterTextReveal
                      text={group.title}
                      as="h3"
                      variant="project"
                      delayMs={gIdx * 60}
                      className="font-display text-lg font-extrabold tracking-tight text-white sm:text-xl"
                    />
                  </div>
                </DirectionalReveal>

                <ul className="mt-5 space-y-3">
                  {group.skills.map((skill, sIdx) => (
                    <li key={skill}>
                      <DirectionalReveal
                        direction="bottom"
                        distance={12}
                        delay={gIdx * 0.05 + sIdx * 0.035}
                        duration={MOTION_TIMING.paragraph}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isGreen ? 'bg-[#22E584]/80' : 'bg-[#FF1E2D]/80'
                            }`}
                          />
                          <MasterTextReveal
                            text={skill}
                            as="span"
                            variant="paragraph"
                            delayMs={gIdx * 50 + sIdx * 35}
                            className="text-sm leading-snug text-zinc-200 sm:text-[15px]"
                          />
                        </div>
                      </DirectionalReveal>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
