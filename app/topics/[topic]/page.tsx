import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostList from "@/components/post-list";
import { getPostsByTopic } from "@/lib/posts";
import { getTopic, topics } from "@/lib/site";

interface PageProps {
  params: Promise<{ topic: string }>;
}

export function generateStaticParams() {
  return topics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};

  return {
    title: topic.label,
    description: topic.description,
    alternates: { canonical: `/topics/${topic.slug}` },
  };
}

export default async function TopicPage({ params }: PageProps) {
  const { topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const posts = getPostsByTopic(topic.slug);

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-3xl font-semibold tracking-tight">{topic.label}</h1>
      <p className="mt-3 max-w-prose text-muted">{topic.description}</p>
      <div className="mt-10">
        <PostList posts={posts} showTopic={false} />
      </div>
    </main>
  );
}
