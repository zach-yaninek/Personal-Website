import type { Metadata } from "next";
import Image from "next/image";

import { Prose } from "@/components/paper/prose";
import { aboutChapter, aboutSections } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  const { plate } = aboutChapter;

  return (
    <article className="reading-width">
      <header className="page-heading">
        <h1>{aboutChapter.title}</h1>
      </header>

      <div className="site-panel p-5 sm:p-8">
        <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_10rem] sm:gap-6">
          <div className="body-prose">
            {aboutChapter.opening.map((paragraph) => (
              <p key={paragraph}>
                <Prose text={paragraph} />
              </p>
            ))}
          </div>
          <Image
            src={plate.src}
            alt={plate.alt}
            width={160}
            height={160}
            sizes="160px"
            className="rounded-control border border-border"
          />
        </div>

        {aboutSections.map((section) => (
          <section
            key={section.number}
            id={section.number}
            className="mt-6 border-t border-border pt-6"
          >
            <h2 className="mb-3 text-xl leading-tight font-bold">
              {section.heading}
            </h2>
            <div className="body-prose">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  <Prose text={paragraph} />
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
