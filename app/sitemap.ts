import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { site, topics } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  return [
    { url: site.url, lastModified: new Date() },
    { url: `${site.url}/posts`, lastModified: new Date() },
    { url: `${site.url}/topics`, lastModified: new Date() },
    { url: `${site.url}/about`, lastModified: new Date() },
    ...topics.map((topic) => ({
      url: `${site.url}/topics/${topic.slug}`,
      lastModified: new Date(),
    })),
    ...posts.map((post) => ({
      url: `${site.url}/posts/${post.slug}`,
      lastModified: new Date(`${post.date}T12:00:00Z`),
    })),
  ];
}
