import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import MDXComponents from "@/components/mdx-components";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/posts";
import { mdxOptions } from "@/lib/mdx";
import { site, topicLabel } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const posts = getAllPosts();
  // Next static export needs one parameter when the collection is empty; this renders 404.
  return posts.length ? posts.map((post) => ({ slug: post.slug })) : [{ slug: "_empty" }];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      authors: [site.name],
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-2xl px-6 py-14">
      <article>
        <header className="mb-10">
          <div className="flex flex-wrap items-baseline gap-x-3 text-sm text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <Link
              href={`/topics/${post.topic}`}
              className="transition-colors hover:text-foreground"
            >
              {topicLabel(post.topic)}
            </Link>
            <span>{post.readingMinutes} min read</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-3 text-lg leading-8 text-muted">
              {post.description}
            </p>
          )}
        </header>

        <div className="prose prose-post max-w-none">
          <MDXRemote
            source={post.content}
            components={MDXComponents}
            options={mdxOptions}
          />
        </div>
      </article>

      <nav className="mt-16 border-t border-border pt-6 text-sm">
        <Link href="/posts" className="text-muted hover:text-foreground">
          All writing
        </Link>
      </nav>
    </main>
  );
}

