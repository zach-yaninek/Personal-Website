import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, DownloadIcon } from "lucide-react";

import { CV_PDF_URL } from "@/components/document-downloads";
import { Button } from "@/components/ui/button";
import {
  aboutChapter,
  coverTitle,
  formatBlogDate,
  getBlogPosts,
  orfeDefinition,
  projects,
  shortAbstract,
} from "@/lib/content";

const featuredTitles = [
  "Synapse",
  "Preventive Service for Scrub Dispensers",
  "Senior Thesis",
];

export default function HomePage() {
  const featuredProjects = featuredTitles
    .map((title) => projects.find((project) => project.title === title))
    .filter((project) => project !== undefined);
  const posts = getBlogPosts().slice(0, 4);
  const portrait = aboutChapter.plate;

  return (
    <div className="space-y-4">
      <section className="home-hero" aria-labelledby="home-heading">
        <div>
          <h1 id="home-heading">{coverTitle}</h1>
          <p
            id="abstract"
            className="mt-4 max-w-[56ch] text-base leading-relaxed sm:text-lg"
          >
            {shortAbstract}
          </p>
          <div className="no-print mt-6 flex flex-wrap gap-2.5">
            <Button
              asChild
              className="border-white bg-white text-foreground hover:border-selected hover:bg-selected"
            >
              <Link href="/projects">
                Research &amp; Projects
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white bg-transparent text-white hover:border-white hover:bg-white hover:text-foreground"
            >
              <a href={CV_PDF_URL} download>
                <DownloadIcon className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </Button>
          </div>
        </div>
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={220}
          height={220}
          sizes="(min-width: 1100px) 220px, (min-width: 580px) 20vw, 116px"
          className="home-portrait"
          priority
        />
      </section>

      <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-stretch">
        <section className="site-panel" aria-labelledby="selected-work">
          <h2 id="selected-work" className="text-2xl leading-tight font-bold tracking-tight">
            Selected Work
          </h2>
          <ul className="mt-3 divide-y divide-border">
            {featuredProjects.map(({ title, href, description, recognition, linkLabel }) => (
              <li key={title} className="py-3 last:pb-0">
                <h3 className="font-bold">{title}</h3>
                {recognition && (
                  <p className="mt-1 text-sm font-bold text-accent">{recognition}</p>
                )}
                <p className="mt-1 text-sm text-muted">{description}</p>
                {href && href !== "#" && (
                  <Link
                    href={href}
                    className="text-link mt-2 inline-block text-sm font-semibold"
                    aria-label={`Read more about ${title}`}
                  >
                    {linkLabel ?? "read more →"}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="site-panel" aria-labelledby="writing">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="writing" className="text-2xl leading-tight font-bold tracking-tight">
              Writing
            </h2>
            <Link href="/blog" className="text-link text-sm font-semibold">
              View all posts
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-border">
            {posts.map((post) => (
              <li key={post.slug} className="py-3 last:pb-0">
                <h3 className="font-bold">
                  <Link href={`/blog/${post.slug}`} className="text-link">{post.title}</Link>
                </h3>
                <time dateTime={post.date} className="mt-1 block text-sm text-muted">
                  {formatBlogDate(post.date)}
                </time>
                <p className="mt-1 text-sm text-muted">{post.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="site-panel" aria-labelledby="orfe-definition">
        <h2 id="orfe-definition" className="text-xl font-bold tracking-tight">What is ORFE?</h2>
        <p className="mt-2 max-w-[75ch] text-muted">{orfeDefinition.body}</p>
      </section>
    </div>
  );
}
