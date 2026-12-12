import Link from "next/link";

import type { Project } from "@content/projects";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ProjectCard({ project }: { project: Project }) {
  const { title, category, description, recognition, details, href, linkLabel } = project;

  return (
    <Card className="h-full items-start">
      <Badge>{category}</Badge>
      <h2 className="text-xl leading-tight font-bold">{title}</h2>
      {recognition && <p className="text-sm font-bold text-accent">{recognition}</p>}
      <p className="text-muted">{description}</p>
      {details && (
        <dl className="grid w-full gap-4 border-t border-border pt-4 md:grid-cols-3 md:gap-6">
          {details.map(({ label, text }) => (
            <div key={label}>
              <dt className="font-bold">{label}</dt>
              <dd className="mt-1 text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      )}
      {href && href !== "#" ? (
        <Link
          href={href}
          className="text-link mt-auto text-sm font-semibold"
          aria-label={`Read more about ${title}`}
        >
          {linkLabel ?? "read more →"}
        </Link>
      ) : (
        linkLabel && <p className="mt-auto text-sm text-muted">{linkLabel}</p>
      )}
    </Card>
  );
}
