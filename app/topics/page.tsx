import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { topics } from "@/lib/site";

export const metadata: Metadata = {
  title: "Topics",
  description:
    "The handful of subjects I keep coming back to: technology, photography, cities, and loose notes.",
  alternates: { canonical: "/topics" },
};

export default function TopicsPage() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Topics</h1>
      <p className="mt-3 max-w-prose text-muted">
        This is one site rather than several blogs. These are just the subjects I
        keep returning to.
      </p>

      <ul className="mt-10 divide-y divide-border border-t border-border">
        {topics.map((topic) => {
          const count = posts.filter((post) => post.topic === topic.slug).length;
          return (
            <li key={topic.slug} className="py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg font-medium tracking-tight">
                  <Link
                    href={`/topics/${topic.slug}`}
                    className="hover:text-accent"
                  >
                    {topic.label}
                  </Link>
                </h2>
                <span className="text-sm text-muted">
                  {count} {count === 1 ? "post" : "posts"}
                </span>
              </div>
              <p className="mt-1 max-w-prose text-sm leading-6 text-muted">
                {topic.description}
              </p>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
