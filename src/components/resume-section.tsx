import type { ResumeSection } from "@content/resume";

export function ResumeSectionList({
  sections,
}: {
  sections: ResumeSection[];
}) {
  return (
    <div className="grid gap-4">
      {sections.map((section) => (
        <section key={section.heading} className="site-panel p-5 sm:p-6">
          <h2 className="mb-4 text-xl font-bold tracking-tight">
            {section.heading}
          </h2>
          <ul className="divide-y divide-border">
            {section.entries.map((entry, index) => (
              <li
                key={`${entry.title}-${index}`}
                className="py-4 first:pt-0 last:pb-0"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-base font-bold">{entry.title}</h3>
                  {entry.period && (
                    <span className="text-sm text-muted sm:shrink-0 sm:text-right">
                      {entry.period}
                    </span>
                  )}
                </div>
                {entry.subtitle && (
                  <p className="mt-1 text-sm font-semibold text-accent">
                    {entry.subtitle}
                  </p>
                )}
                {entry.details && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-muted">
                    {entry.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
