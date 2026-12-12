import type { Metadata } from "next";

import { projects } from "@/lib/content";
import { ProjectCard } from "@/components/project-card";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="page-heading">
        <h1>Research &amp; Projects</h1>
        <p>
          A selection of work across research, engineering, and applied data science.
        </p>
      </header>
      <ul role="list" className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.title}
            id={project.id}
            className={project.details ? "md:col-span-2" : undefined}
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
