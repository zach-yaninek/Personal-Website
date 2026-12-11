import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { notFound } from "next/navigation";

import {
  formatBlogDate,
  getBlogPost,
  getBlogPosts,
  site,
} from "@/lib/content";
import { BlogParagraph } from "@/lib/inline-text";
import { Badge } from "@/components/ui/badge";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${site.fullName}`,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="reading-width">
      <Link
        href="/blog"
        className="text-link no-print mb-4 inline-flex items-center gap-2 text-sm font-semibold"
      >
        <ArrowLeftIcon className="size-4" aria-hidden="true" />
        Back to blog
      </Link>

      <div className="site-panel p-5 sm:p-8">
        <header className="page-heading border-b border-border pb-6">
          <time
            dateTime={post.date}
            className="mb-2 block text-sm font-semibold text-accent"
          >
            {formatBlogDate(post.date)}
          </time>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <div className="body-prose">
          {post.body.map((block) => (
            <BlogParagraph key={block.text} text={block.text} />
          ))}
        </div>
      </div>
    </article>
  );
}
