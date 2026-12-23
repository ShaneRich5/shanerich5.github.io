import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/posts";
import { topicLabel } from "@/lib/site";

/** The one way posts are listed, used by the home page, index and topics. */
export default function PostList({
  posts,
  showTopic = true,
}: {
  posts: PostMeta[];
  showTopic?: boolean;
}) {
  if (posts.length === 0) {
    return <p className="text-muted">Nothing here yet.</p>;
  }

  return (
    <ul className="divide-y divide-border border-t border-border">
      {posts.map((post) => (
        <li key={post.slug} className="py-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {showTopic && (
              <Link
                href={`/topics/${post.topic}`}
                className="transition-colors hover:text-foreground"
              >
                {topicLabel(post.topic)}
              </Link>
            )}
            {post.draft && (
              <span className="rounded bg-subtle px-1.5 py-0.5 font-medium uppercase tracking-wide">
                Draft
              </span>
            )}
          </div>
          <h3 className="mt-1 text-lg font-medium tracking-tight">
            <Link href={`/posts/${post.slug}`} className="hover:text-accent">
              {post.title}
            </Link>
          </h3>
          {post.description && (
            <p className="mt-1 text-sm leading-6 text-muted">{post.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
