import type { Metadata } from "next";
import Link from "next/link";

import { awards } from "@/lib/content";

export const metadata: Metadata = {
  title: "Awards",
};

export default function AwardsPage() {
  return (
    <div className="reading-width">
      <header className="page-heading">
        <h1>Awards &amp; Honors</h1>
        <p>Recognition and honors from academic and extracurricular work.</p>
      </header>
      <div className="site-panel p-5 sm:p-8">
        <ul role="list" className="divide-y divide-border">
          {awards.map((award) => (
            <li key={award.title} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h2 className="text-lg leading-tight font-bold">
                  {award.title}
                </h2>
                {award.date && (
                  <span className="shrink-0 text-sm font-semibold text-accent">
                    {award.date}
                  </span>
                )}
              </div>
              {award.description && (
                <p className="mt-2 text-muted">{award.description}</p>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-border pt-4 text-sm text-muted">
          PDF downloads for resume and CV are on the{" "}
          <Link href="/resume" className="text-link">
            Resume
          </Link>{" "}
          page.
        </p>
      </div>
    </div>
  );
}
