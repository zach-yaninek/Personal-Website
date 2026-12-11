import type { Metadata } from "next";
import Link from "next/link";
import { RssIcon } from "lucide-react";

import { formatBlogDate, getBlogPosts } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from Zachary Yaninek on healthcare analytics, operations research, and building useful tools.",
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="reading-width">
      <header className="page-heading flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h1>Blog</h1>
        <Link
          href="/rss.xml"
          className="text-link inline-flex items-center gap-2 text-sm font-semibold"
        >
          <RssIcon className="size-4" aria-hidden="true" />
          Subscribe via RSS
        </Link>
      </header>

      {posts.length > 0 ? (
        <ul role="list" className="grid gap-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-panel"
                aria-labelledby={`post-${post.slug}`}
              >
                <Card className="group-hover:border-accent group-focus-visible:border-accent">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h2
                      id={`post-${post.slug}`}
                      className="text-xl leading-tight font-bold group-hover:underline"
                    >
                      {post.title}
                    </h2>
                    <time
                      dateTime={post.date}
                      className="shrink-0 text-sm font-semibold text-muted"
                    >
                      {formatBlogDate(post.date)}
                    </time>
                  </div>
                  <p className="text-muted">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Card>
          <h2 className="text-xl leading-tight font-bold">No posts yet</h2>
          <p className="text-muted">
            Notes on healthcare analytics and quantitative work will appear here soon.
          </p>
        </Card>
      )}
    </div>
  );
}
