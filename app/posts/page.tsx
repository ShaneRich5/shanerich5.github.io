import type { Metadata } from "next";
import PostList from "@/components/post-list";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Everything I've published here, newest first — software, photography, and cities.",
  alternates: { canonical: "/posts" },
};

export default function PostsPage() {
  const posts = getAllPosts();
  const threads = site.elsewhere.find((link) => link.label === "Threads");

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Writing</h1>
      <p className="mt-3 max-w-prose text-muted">
        {posts.length} {posts.length === 1 ? "post" : "posts"}, newest first.
        {threads && (
          <>
            {" "}
            Shorter thoughts usually end up on{" "}
            <a
              href={threads.href}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              Threads
            </a>{" "}
            instead.
          </>
        )}
      </p>
      <div className="mt-10">
        <PostList posts={posts} />
      </div>
    </main>
  );
}
