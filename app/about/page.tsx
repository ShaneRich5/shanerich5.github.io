import type { Metadata } from "next";
import { site, topics } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} and what this site is for.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-14">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>

      <div className="prose prose-post mt-8 max-w-none">
        <p>{site.intro}</p>

        <p>
          This site is the permanent home for the writing I want to stay
          findable: things that are useful a year later. It is deliberately one
          site rather than a technology blog, a photography blog, and an
          urbanism blog. Those are the same person, so they are the same site,
          and the subjects are just categories.
        </p>

        <h2>What I write about</h2>
        <ul>
          {topics.map((topic) => (
            <li key={topic.slug}>
              <strong>{topic.label}</strong> - {topic.description}
            </li>
          ))}
        </ul>

        <h2>Where my writing lives</h2>
        <p>
          Everything starts as a draft somewhere private. What ends up here is
          the writing that should be permanent and searchable. Shorter,
          in-the-moment things - a photo, something I noticed on a walk, a
          half-formed thought - go to Threads instead, because they are better
          as conversation than as an essay nobody links to.
        </p>
        <ul>
          {site.elsewhere.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="me noreferrer">
                {link.label}
              </a>{" "}
              - {link.note}
            </li>
          ))}
        </ul>

        <h2>This site</h2>
        <p>
          Built with Next.js and MDX, statically exported, and deployed to
          GitHub Pages by a workflow on every push to <code>main</code>. The{" "}
          <a href={`${site.url}/rss.xml`}>feed</a> is the best way to follow
          along.
        </p>
      </div>
    </main>
  );
}
