import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/content";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.flatMap(({ id, details }) =>
    id && details?.length ? [{ slug: id }] : [],
  );
}

function getProjectDetail(slug: string) {
  const project = projects.find(({ id }) => id === slug);
  if (!project?.details?.length) notFound();

  return { project, details: project.details };
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { project } = getProjectDetail((await params).slug);

  return { title: project.title, description: project.description };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { project, details } = getProjectDetail((await params).slug);

  return (
    <article className="reading-width">
      <Link
        href="/projects"
        className="text-link no-print mb-4 inline-flex items-center gap-2 text-sm font-semibold"
      >
        <ArrowLeftIcon className="size-4" aria-hidden="true" />
        Back to Projects
      </Link>

      <div className="site-panel p-5 sm:p-8">
        <header className="page-heading border-b border-border pb-6">
          <Badge className="mb-3">{project.category}</Badge>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          {project.recognition && (
            <div className="mt-4 text-sm font-bold text-accent">
              {project.recognition}
            </div>
          )}
          {project.repositoryUrl && (
            <Link href={project.repositoryUrl} className="text-link mt-4 inline-block text-sm font-semibold">
              View on GitHub
            </Link>
          )}
        </header>

        <div className="space-y-6">
          {details.map(({ label, text }) => (
            <section key={label}>
              <h2 className="mb-2 text-xl leading-tight font-bold">{label}</h2>
              <p className="body-prose">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
