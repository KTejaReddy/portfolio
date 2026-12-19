'use client';

import React from 'react';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { ProjectDetail } from '@/data/projectDetails';
import { getProjectShowcase } from '@/data/showcaseManifest';
import { assetPath } from '@/lib/assetPath';
import {
  DirectionalReveal,
  ImageReveal,
  KineticText,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { MasterTextReveal } from '@/components/motion/MasterTextReveal';

interface ProjectDetailViewProps {
  project: ProjectDetail;
  related: ProjectDetail[];
  prevProject: ProjectDetail;
  nextProject: ProjectDetail;
}

export function ProjectDetailView({
  project,
  related,
  prevProject,
  nextProject,
}: ProjectDetailViewProps) {
  const showcase = getProjectShowcase(project.slug);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DirectionalReveal direction="left" distance={18} immediate>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-zinc-400 uppercase transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Projects
          </Link>
        </DirectionalReveal>
      </div>

      {/* Header */}
      <header className="mt-6 rounded-2xl border border-white/12 bg-[#101014] p-6 sm:p-8">
        <DirectionalReveal direction="top" distance={14} immediate>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-wider text-zinc-200 uppercase">
              <span
                className="h-2 w-2 rounded-full bg-[#E11D48]"
              />
              {project.domain}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-300">
              {project.visibility === 'private' ? (
                <Lock className="h-3 w-3 text-[#FF1E2D]" />
              ) : (
                <ShieldCheck className="h-3 w-3 text-[#FF1E2D]" />
              )}
              {project.status}
            </span>
          </div>
        </DirectionalReveal>

        <KineticText
          as="h1"
          text={project.name}
          immediate
          className="font-display mt-5 block break-words text-4xl font-extrabold tracking-tight text-white italic uppercase sm:text-5xl lg:text-6xl"
        />
        <DirectionalReveal direction="bottom" distance={16} delay={0.1} immediate>
          <MasterTextReveal
            text={project.shortSummary}
            as="p"
            variant="description"
            delayMs={140}
            immediate
            className="mt-3 max-w-3xl text-base leading-relaxed text-zinc-300"
          />
        </DirectionalReveal>

        {/* Verified Public Links or Private Repository Notice */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          {project.visibility === 'public' && project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-white uppercase transition hover:bg-white hover:text-black"
            >
              <Code2 className="h-4 w-4" />
              View Public Repository
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-300">
              <Lock className="h-3.5 w-3.5 text-[#FF1E2D]" />
              Source code not publicly available (Private Repository)
            </div>
          )}

          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('live_demo_click', { slug: project.slug, source: 'project_detail' })}
              className="inline-flex items-center gap-2 rounded-full bg-[#E11D48] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase shadow-lg shadow-[#E11D48]/20 transition hover:bg-[#FF1E2D]"
            >
              Open Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-400">
              Demo unavailable
            </span>
          )}
        </div>
        {project.demoMode && (
          <p className="mt-3 text-xs text-zinc-400">
            <span className="font-semibold text-zinc-200">Demo Mode:</span> {project.demoMode}
          </p>
        )}
      </header>

      {/* AI-Generated Concept Interface Showcase */}
      {showcase && (
        <section className="mt-6 rounded-[28px] border border-white/15 bg-[#101014] p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF1E2D] uppercase">
              Concept Interface Showcase
            </span>
            <span className="font-mono text-[10px] text-zinc-400 uppercase">
              {showcase.caption}
            </span>
          </div>
          <ImageReveal direction="center" immediate className="overflow-hidden rounded-2xl border border-white/12 bg-black">
            <img
              src={assetPath(showcase.path)}
              alt={showcase.alt}
              width={showcase.width}
              height={showcase.height}
              className="aspect-[16/10] w-full object-cover"
            />
          </ImageReveal>
        </section>
      )}

      {/* System Architecture Diagram */}
      <section className="mt-6 rounded-[28px] border border-white/15 bg-[#101014] p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#E11D48]" />
            <h2 className="font-display text-sm font-extrabold tracking-wide text-white uppercase">
              System Architecture Diagram
            </h2>
          </div>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[10px] font-semibold text-zinc-400 uppercase">
            Architectural Illustration
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {project.architecture.map((node, idx) => (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="relative rounded-2xl border border-white/12 bg-[#070709] p-4"
            >
              <span
                className="inline-block h-1.5 w-8 rounded-full bg-[#E11D48]"
              />
              <h3 className="mt-2 text-xs font-bold text-white">{node.label}</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                {node.role}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Problem & Goals */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <DirectionalReveal direction="left" distance={26}>
          <section className="h-full rounded-[28px] border border-white/15 bg-[#0a0a0d] p-6">
            <h2 className="font-display text-sm font-extrabold tracking-wide text-white uppercase">
              Problem Addressed
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.problem}
            </p>
          </section>
        </DirectionalReveal>

        <DirectionalReveal direction="right" distance={26} delay={0.06}>
          <section className="h-full rounded-[28px] border border-white/15 bg-[#0a0a0d] p-6">
            <h2 className="font-display text-sm font-extrabold tracking-wide text-white uppercase">
              Project Goals
            </h2>
            <ul className="mt-3 space-y-2">
              {project.goals.map((g, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm leading-relaxed text-zinc-300"
                >
                  <CheckCircle2
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-[#E11D48]"
                  />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </section>
        </DirectionalReveal>
      </div>

      {/* Solution & Capabilities */}
      <section className="mt-6 rounded-[28px] border border-white/15 bg-[#0a0a0d] p-6">
        <h2 className="font-display text-sm font-extrabold tracking-wide text-white uppercase">
          Solution &amp; Capabilities
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {project.solution}
        </p>

        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {project.capabilities.map((cap, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 rounded-xl border border-white/10 bg-[#050507] p-3 text-xs leading-relaxed text-zinc-200"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E11D48]"
              />
              <span>{cap}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Technology Stack, Decisions & Validation */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <DirectionalReveal direction="left" distance={24}>
          <section className="h-full rounded-[28px] border border-white/15 bg-[#0a0a0d] p-6">
            <h2 className="font-display text-sm font-extrabold tracking-wide text-white uppercase">
              Verified Technology Stack
            </h2>
            <StaggerContainer className="mt-3 flex flex-wrap gap-2" stagger={0.035}>
              {project.technologies.map((tech) => (
                <StaggerItem key={tech} direction="zoom">
                  <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200">
                    {tech}
                  </span>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <h3 className="mt-6 text-xs font-bold tracking-wide text-zinc-400 uppercase">
              Validation &amp; Status
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
              {project.validation}
            </p>
          </section>
        </DirectionalReveal>

        <DirectionalReveal direction="right" distance={24} delay={0.06}>
          <section className="h-full rounded-[28px] border border-white/15 bg-[#0a0a0d] p-6">
            <h2 className="font-display text-sm font-extrabold tracking-wide text-white uppercase">
              Engineering Decisions
            </h2>
            <ul className="mt-3 space-y-2.5">
              {project.decisions.map((dec, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-white/10 bg-[#050507] p-3 text-xs leading-relaxed text-zinc-300"
                >
                  {dec}
                </li>
              ))}
            </ul>
          </section>
        </DirectionalReveal>
      </div>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-sm font-extrabold tracking-wide text-white uppercase">
            Related Projects
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="rounded-2xl border border-white/15 bg-[#0a0a0d] p-4 transition hover:border-white/40"
              >
                <p className="text-[11px] font-semibold text-[#FF1E2D]">
                  {rel.domain}
                </p>
                <p className="font-display mt-1 text-sm font-extrabold text-white uppercase">{rel.name}</p>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                  {rel.shortSummary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Next / Previous Navigation */}
      <nav
        aria-label="Project Pagination"
        className="mt-10 flex items-center justify-between gap-4 border-t border-white/12 pt-6"
      >
        <Link
          href={`/projects/${prevProject.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-white/50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{prevProject.name}</span>
        </Link>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-white/50"
        >
          <span>{nextProject.name}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </nav>
    </motion.div>
  );
}
