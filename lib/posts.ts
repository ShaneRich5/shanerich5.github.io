import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { type TopicSlug, topicSlugs } from "./site";

const postsDirectory = path.join(process.cwd(), "content/posts");

export interface PostMeta {
  slug: string;
  title: string;
  /** ISO date, e.g. "2025-09-13". */
  date: string;
  description: string;
  topic: TopicSlug;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  content: string;
}

/** Drafts are visible locally so they can be previewed, hidden in the build. */
const showDrafts = process.env.NODE_ENV === "development";

function readingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function parse(fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  const fullPath = path.join(postsDirectory, fileName);
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));

  if (!data.title) {
    throw new Error(`${fileName}: frontmatter is missing "title"`);
  }
  if (!data.date) {
    throw new Error(`${fileName}: frontmatter is missing "date"`);
  }

  const topic = String(data.topic ?? "notes");
  if (!topicSlugs.includes(topic as TopicSlug)) {
    throw new Error(
      `${fileName}: unknown topic "${topic}". Expected one of: ${topicSlugs.join(", ")}`
    );
  }

  return {
    slug,
    title: String(data.title),
    date: new Date(data.date).toISOString().slice(0, 10),
    description: String(data.description ?? ""),
    topic: topic as TopicSlug,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    readingMinutes: readingMinutes(content),
    content,
  };
}

function fileNames(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"));
}

/** Newest first, drafts excluded outside of `next dev`. */
export function getAllPosts(): Post[] {
  return fileNames()
    .map(parse)
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getPostsByTopic(topic: string): Post[] {
  return getAllPosts().filter((post) => post.topic === topic);
}

/** Topics that actually have something published under them. */
export function getUsedTopics(): TopicSlug[] {
  const used = new Set(getAllPosts().map((post) => post.topic));
  return topicSlugs.filter((slug) => used.has(slug));
}

export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
