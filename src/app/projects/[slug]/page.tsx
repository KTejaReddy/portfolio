import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site/SiteHeader';
import { SiteFooter } from '@/components/site/SiteFooter';
import { ProjectDetailView } from '@/components/site/ProjectDetailView';
import { PROJECT_DETAILS, PROJECT_DETAIL_MAP } from '@/data/projectDetails';

export function generateStaticParams() {
  return PROJECT_DETAILS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECT_DETAIL_MAP[slug];
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: project.name,
    description: project.shortSummary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECT_DETAILS.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    notFound();
  }

  const project = PROJECT_DETAILS[idx];
  const prevProject =
    PROJECT_DETAILS[(idx - 1 + PROJECT_DETAILS.length) % PROJECT_DETAILS.length];
  const nextProject = PROJECT_DETAILS[(idx + 1) % PROJECT_DETAILS.length];
  const related = project.relatedSlugs
    .map((s) => PROJECT_DETAIL_MAP[s])
    .filter(Boolean);

  return (
    <div className="relative min-h-screen text-[#f4f4f5]">
      <SiteHeader />
      <main className="relative z-20 pt-16">
        <ProjectDetailView
          project={project}
          related={related}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
