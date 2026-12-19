'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import { ArrowRight, ArrowUpRight, ExternalLink, Lock, Search, X } from 'lucide-react';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { DEPARTMENTS, type DepartmentId } from '@/data/departments';
import { PROJECTS } from '@/data/projects';
import { PROJECT_DETAILS, type ProjectDetail } from '@/data/projectDetails';
import { getProjectShowcase } from '@/data/showcaseManifest';
import { assetPath } from '@/lib/assetPath';
import { MOTION_STAGGER, MOTION_TIMING } from '@/lib/motionConfig';
import {
  AnimatedDivider,
  DirectionalReveal,
  ImageReveal,
  KineticText,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { MasterTextReveal } from '@/components/motion/MasterTextReveal';

export default function ProjectsPage() {
  const [query, setQuery] = useState('');
  const [activeDept, setActiveDept] = useState<'all' | DepartmentId>('all');
  const [visibility, setVisibility] = useState<'all' | 'public' | 'private'>('all');
  const [selectedSlug, setSelectedSlug] = useState<string>(PROJECT_DETAILS[0]?.slug ?? '');

  const projectDeptMap = useMemo(() => {
    const map = new Map<string, DepartmentId>();
    PROJECTS.forEach((p) => map.set(p.id, p.departmentId));
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECT_DETAILS.filter((p) => {
      const deptId = projectDeptMap.get(p.projectId);
      if (activeDept !== 'all' && deptId !== activeDept) return false;
      if (visibility !== 'all' && p.visibility !== visibility) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortSummary.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeDept, visibility, projectDeptMap]);

  const groupedByDepartment = useMemo(() => {
    return DEPARTMENTS.map((dept) => ({
      dept,
      items: filtered.filter((p) => projectDeptMap.get(p.projectId) === dept.id),
    })).filter((group) => group.items.length > 0);
  }, [filtered, projectDeptMap]);

  const selectedProject: ProjectDetail | undefined = useMemo(
    () =>
      filtered.find((p) => p.slug === selectedSlug) ??
      filtered[0] ??
      PROJECT_DETAILS.find((p) => p.slug === selectedSlug) ??
      PROJECT_DETAILS[0],
    [filtered, selectedSlug]
  );

  const selectedShot = selectedProject ? getProjectShowcase(selectedProject.slug) : undefined;

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#f5f5f7]">
      <SiteHeader />

      <main className="relative z-20 mx-auto max-w-7xl px-4 pt-22 pb-8 sm:px-6 md:pt-24 md:pb-10 lg:px-8">
        <header className="max-w-3xl pb-6">
          <DirectionalReveal direction="left" distance={16} duration={MOTION_TIMING.small} immediate>
            <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#FF1E2D] uppercase">
              Work Index · 18 Systems
            </p>
          </DirectionalReveal>
          <KineticText
            as="h1"
            text="Selected & Archived Work."
            highlightWords={['Work.']}
            immediate
            className="font-display mt-1.5 block text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          />
          <DirectionalReveal direction="bottom" distance={14} delay={0.14} duration={MOTION_TIMING.paragraph} immediate>
            <MasterTextReveal
              text="Organized across six engineering wings. Select any entry on the left to inspect its interface concept, stack, and live deployment on the right."
              as="p"
              variant="paragraph"
              delayMs={180}
              immediate
              className="mt-2.5 text-sm leading-relaxed text-zinc-400"
            />
          </DirectionalReveal>
        </header>

        {/* Two-column editorial workspace using single browser page scrollbar */}
        <div className="border-t border-white/10 pt-6 md:grid md:grid-cols-[minmax(0,1.35fr)_1px_minmax(0,1fr)] md:gap-0">
          {/* LEFT — PROJECT EXPLORER (~57% width, natural page scroll) */}
          <div
            data-testid="work-left-panel"
            className="min-w-0 md:pr-6"
          >
            {/* Search, Visibility & Category Filters inside Left Explorer */}
            <DirectionalReveal
              direction="bottom"
              distance={14}
              delay={0.18}
              duration={MOTION_TIMING.small}
              immediate
              className="border-b border-white/10 pb-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative max-w-sm flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter by project or technology..."
                    aria-label="Search projects"
                    className="w-full rounded-full border border-white/12 bg-[#0b0b0e] py-2 pr-8 pl-10 text-xs text-white placeholder:text-zinc-500 focus:border-[#E11D48] focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {(['all', 'public', 'private'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVisibility(v)}
                      className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] tracking-wider uppercase transition ${visibility === v
                        ? 'bg-white text-[#070709] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                        }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <StaggerContainer className="mt-3 flex flex-wrap gap-1.5" stagger={0.04} immediate>
                <StaggerItem direction="zoom">
                  <button
                    type="button"
                    onClick={() => setActiveDept('all')}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition ${activeDept === 'all'
                      ? 'bg-[#E11D48] text-white'
                      : 'border border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                      }`}
                  >
                    All Wings (18)
                  </button>
                </StaggerItem>
                {DEPARTMENTS.map((dept) => (
                  <StaggerItem key={dept.id} direction="zoom">
                    <button
                      type="button"
                      onClick={() => setActiveDept(dept.id)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition ${activeDept === dept.id
                        ? 'bg-[#E11D48] text-white'
                        : 'border border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                        }`}
                    >
                      {dept.name}
                    </button>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </DirectionalReveal>

            {/* Grouped Project List */}
            <div className="mt-6 space-y-10 pb-6">
              {groupedByDepartment.map(({ dept, items }) => (
                <section key={dept.id} aria-labelledby={`dept-${dept.id}`}>
                  <div className="flex items-baseline justify-between gap-4 pb-2.5">
                    <div>
                      <KineticText
                        as="h2"
                        text={dept.name}
                        className="font-display block text-lg font-bold tracking-tight text-white sm:text-xl"
                      />
                      <DirectionalReveal direction="left" distance={12} duration={MOTION_TIMING.small}>
                        <p className="mt-0.5 text-xs text-zinc-500">{dept.subtitle}</p>
                      </DirectionalReveal>
                    </div>
                    <DirectionalReveal direction="right" distance={10} duration={MOTION_TIMING.small}>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {items.length} {items.length === 1 ? 'project' : 'projects'}
                      </span>
                    </DirectionalReveal>
                  </div>
                  <AnimatedDivider className="h-px bg-white/12" />

                  <div className="divide-y divide-white/10">
                    {items.map((proj, pIdx) => {
                      const shot = getProjectShowcase(proj.slug);
                      const isSelected = selectedProject?.slug === proj.slug;
                      return (
                        <DirectionalReveal
                          key={proj.slug}
                          direction={pIdx % 2 === 0 ? 'left' : 'bottom'}
                          distance={16}
                          delay={pIdx * 0.05}
                          duration={MOTION_TIMING.card}
                        >
                          <article
                            onClick={() => setSelectedSlug(proj.slug)}
                            data-project-slug={proj.slug}
                            className={`group cursor-pointer py-3.5 transition ${isSelected
                              ? 'rounded-lg bg-white/[0.04] px-3 -mx-1 border-l-2 border-[#E11D48]'
                              : 'hover:bg-white/[0.015]'
                              }`}
                          >
                            <div className="flex items-start gap-3.5">
                              {shot && (
                                <ImageReveal direction={pIdx % 2 === 0 ? 'left' : 'right'} className="hidden h-12 w-20 shrink-0 sm:block">
                                  <div className="h-12 w-20 overflow-hidden rounded-md border border-white/10 bg-black">
                                    <img
                                      src={assetPath(shot.path)}
                                      alt={shot.alt}
                                      width={shot.width}
                                      height={shot.height}
                                      loading="lazy"
                                      className="h-full w-full object-cover"
                                    />
                                  </div>
                                </ImageReveal>
                              )}

                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h3 className="font-display text-base font-bold tracking-tight text-white transition group-hover:text-[#FF1E2D]">
                                    <Link
                                      href={`/projects/${proj.slug}`}
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <MasterTextReveal text={proj.name} as="span" variant="project" />
                                    </Link>
                                  </h3>
                                  <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-400 uppercase">
                                    <MasterTextReveal text={proj.domain} as="span" variant="metadata" />
                                    <span>·</span>
                                    <MasterTextReveal text={proj.technologies[0]} as="span" variant="metadata" />
                                    {proj.visibility === 'private' && (
                                      <span className="inline-flex items-center gap-1 text-amber-400">
                                        <Lock className="h-2.5 w-2.5" />
                                        Private
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <MasterTextReveal
                                  text={proj.shortSummary}
                                  as="p"
                                  variant="description"
                                  className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400"
                                />

                                <div className="mt-2 flex flex-wrap items-center gap-4 text-[11px]">
                                  <Link
                                    href={`/projects/${proj.slug}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      track('project_detail_click', { slug: proj.slug, source: 'work_list' });
                                    }}
                                    className="inline-flex items-center gap-1 font-medium text-white transition hover:text-[#FF1E2D]"
                                  >
                                    Details <ArrowRight className="h-3 w-3" />
                                  </Link>
                                  {proj.demoUrl && (
                                    <a
                                      href={proj.demoUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        track('live_demo_click', { slug: proj.slug, source: 'work_list' });
                                      }}
                                      className="inline-flex items-center gap-1 font-medium text-[#FF1E2D] transition hover:underline"
                                    >
                                      Live Demo <ArrowUpRight className="h-3 w-3" />
                                    </a>
                                  )}
                                  {proj.visibility === 'public' && proj.githubUrl && (
                                    <a
                                      href={proj.githubUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      className="inline-flex items-center gap-1 text-zinc-400 transition hover:text-white"
                                    >
                                      GitHub <ExternalLink className="h-3 w-3" />
                                    </a>
                                  )}
                                </div>
                              </div>
                            </div>
                          </article>
                        </DirectionalReveal>
                      );
                    })}
                  </div>
                </section>
              ))}

              {groupedByDepartment.length === 0 && (
                <div className="rounded-xl border border-dashed border-white/15 bg-[#0b0b0e] p-10 text-center">
                  <p className="text-sm text-zinc-400">No projects match your current filter.</p>
                </div>
              )}
            </div>
          </div>

          {/* SUBTLE VERTICAL DIVIDER */}
          <div
            data-testid="work-panel-divider"
            aria-hidden="true"
            className="hidden bg-white/10 md:block md:w-px md:self-stretch"
          />

          {/* RIGHT — STICKY PROJECT PREVIEW (~43% width, single page scroll) */}
          <aside
            data-testid="work-right-panel"
            aria-label="Selected project preview"
            className="mt-8 min-w-0 md:mt-0 md:pl-6"
          >
            {selectedProject && (
              <div className="rounded-xl border border-white/10 bg-[#0b0b0e]/90 p-5 md:sticky md:top-24">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                  <span>Concept Interface Preview</span>
                  <span>{selectedProject.status}</span>
                </div>

                {selectedShot && (
                  <ImageReveal key={selectedProject.slug} direction="center" className="mt-3">
                    <Link
                      href={`/projects/${selectedProject.slug}`}
                      className="block overflow-hidden rounded-lg border border-white/10 bg-black"
                    >
                      <img
                        src={assetPath(selectedShot.path)}
                        alt={selectedShot.alt}
                        width={selectedShot.width}
                        height={selectedShot.height}
                        className="aspect-[16/10] w-full object-cover transition duration-500 hover:scale-[1.02]"
                      />
                    </Link>
                  </ImageReveal>
                )}

                <h2 className="font-display mt-4 text-2xl font-extrabold tracking-tight text-white">
                  {selectedProject.name}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-[#FF1E2D] uppercase">
                  {selectedProject.domain}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {selectedProject.shortSummary}
                </p>

                {selectedProject.capabilities.length > 0 && (
                  <ul className="mt-3 space-y-1 border-t border-white/10 pt-2.5 text-xs text-zinc-400">
                    {selectedProject.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FF1E2D]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <StaggerContainer className="mt-3 flex flex-wrap gap-1.5" stagger={MOTION_STAGGER.fast}>
                  {selectedProject.technologies.map((tech) => (
                    <StaggerItem key={tech} direction="zoom">
                      <span className="inline-block rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                        {tech}
                      </span>
                    </StaggerItem>
                  ))}
                </StaggerContainer>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3.5">
                  <Link
                    href={`/projects/${selectedProject.slug}`}
                    onClick={() => track('project_detail_click', { slug: selectedProject.slug, source: 'work_preview' })}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#FF1E2D]"
                  >
                    Full Case Study <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track('live_demo_click', { slug: selectedProject.slug, source: 'work_preview' })}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white transition hover:border-white/40"
                    >
                      Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {selectedProject.visibility === 'public' && selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 transition hover:text-white"
                    >
                      GitHub <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
