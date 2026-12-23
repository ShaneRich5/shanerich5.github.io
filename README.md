# shanerich5.github.io

My personal site: the permanent home for writing that should stay findable.
Next.js (static export) + MDX, deployed to GitHub Pages by Actions.

Live at <https://shanerich5.github.io>.

## Where writing lives

This repo is one part of a deliberately small setup. Each place has a different
job, so no single decision has to be made up front:

| Place            | Job                                                                 |
| ---------------- | ------------------------------------------------------------------- |
| **Notion**       | Private workshop. Every idea and draft starts here. Most stay here.  |
| **This repo**    | Evergreen, reference-worthy writing that should be permanent and searchable. |
| **Threads**      | Short, in-the-moment posts: photos, NYC observations, half-thoughts. |
| **Substack**     | Not in use. Only if a habit of long essays actually shows up.        |

The pipeline is: write in Notion, revise, decide whether it is worth publishing,
then pick the destination. Not everything gets published. See
[Where my writing lives](content/posts/where-my-writing-lives.mdx).

One site, not several blogs. Software, photography, and cities are
[topics](lib/site.ts), not separate properties.

## Writing a post

```bash
npm run dev                              # http://localhost:3000
npm run new -- "Post title" -t cities    # scaffolds content/posts/post-title.mdx
```

Posts are MDX files in [`content/posts/`](content/posts). Frontmatter:

```yaml
---
title: "How I built my blog"
date: "2025-09-13" # YYYY-MM-DD, drives ordering and the feed
description: "One or two sentences. Used on listings, in <meta>, and in RSS."
topic: "technology" # technology | photography | cities | notes
tags: ["nextjs", "mdx"] # optional, free-form
draft: true # optional; visible in dev, excluded from the build
---
```

The build fails loudly on a missing `title`/`date` or an unknown `topic`, so a
typo cannot quietly publish a broken page. Files starting with `_` are ignored,
which is how [`content/_template.mdx`](content/_template.mdx) stays unpublished.

Inside a post you get GitHub-flavored Markdown, build-time syntax highlighting
(light and dark), auto-linked heading IDs, and any component registered in
[`components/mdx-components.tsx`](components/mdx-components.tsx):

```mdx
<Figure src="/photos/canal-st.jpg" alt="Canal St at dusk" caption="Canal St, 6pm" />
<Counter />
```

Images go in [`public/`](public) and are referenced from `/`. Next.js image
optimization is off, because GitHub Pages serves static files only — export
photos at a sensible size before committing them.

## Layout

```
app/
  page.tsx            home: intro, recent posts, topics, elsewhere
  posts/              /posts index and /posts/[slug]
  topics/             /topics index and /topics/[topic]
  about/              /about
  rss.xml/route.ts    feed, generated at build time
  sitemap.ts          sitemap.xml
  robots.ts           robots.txt
components/           header, footer, post list, Figure, MDX mapping
content/posts/        the writing
lib/
  site.ts             name, URL, nav, topics, links elsewhere  <- edit me first
  posts.ts            frontmatter parsing, ordering, drafts
  mdx.ts              remark/rehype pipeline
```

Site-wide details (name, tagline, intro copy, topics, Threads and GitHub links)
all live in [`lib/site.ts`](lib/site.ts).

## Commands

| Command            | What it does                                |
| ------------------ | ------------------------------------------- |
| `npm run dev`      | Dev server, drafts included                 |
| `npm run build`    | Static export to `out/`                     |
| `npm run typecheck`| `tsc --noEmit`                              |
| `npm run new`      | Scaffold a draft post                       |

## Deploying

Every push to `main` builds and publishes via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In
**Settings > Pages**, the source must be **GitHub Actions** (not a branch).

For a custom domain later: add `public/CNAME` containing the domain, and set the
domain in Settings > Pages. `site.url` in `lib/site.ts` needs updating too, since
canonical URLs, RSS and the sitemap are built from it.

## Adding a collection entry

Copy `content/_template.mdx` to `content/posts/my-find.mdx`, fill in its metadata,
write the body, and set `draft: false`. Run `npm run build`: that single file
creates `/posts/my-find`, a homepage card, an archive entry, and feed/sitemap
entries automatically. Keep filenames lowercase with hyphens. Existing routes
and published entries remain available.

Use `[Visit the project](https://example.com)` for a link. Place images in
`public/images/` and use `![Descriptive alt text](/images/example.jpg)` or the
`Figure` component shown above. Preview locally before publishing.

The collection artwork uses local CSS and system fonts; no font service is
required during a build. The exported `out/` directory needs an HTTP server
(for example `npx serve out`); opening its HTML directly from disk does not load
root-relative styles correctly. Project sites such as `/stitcher/` are deployed
by their own repositories and are not bundled into this export.
