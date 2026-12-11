import type { Metadata } from "next";

import { resumeSections } from "@/lib/content";
import { DocumentDownloads } from "@/components/document-downloads";
import { ResumeSectionList } from "@/components/resume-section";

export const metadata: Metadata = {
  title: "Resume",
};

export default function ResumePage() {
  return (
    <article className="reading-width space-y-6">
      <header className="page-heading">
        <h1>Resume</h1>
        <p>
          Download a PDF copy of my resume or CV, or read the web version below.
        </p>
      </header>
      <DocumentDownloads />
      <ResumeSectionList sections={resumeSections} />
    </article>
  );
}
