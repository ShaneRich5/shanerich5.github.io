/**
 * Single source of truth for anything that describes the site itself.
 * Keep personal details here rather than scattered across components.
 */
export const site = {
  name: "Shane Richards",
  // Used for canonical URLs, RSS and the sitemap. No trailing slash.
  url: "https://shanerich5.github.io",
  tagline: "Writing about software, photography, and cities.",
  description:
    "The writing of Shane Richards: software engineering, photography, and notes on New York City, urbanism, and whatever else I happen to be paying attention to.",
  /** Shown on the home page and /about. */
  intro:
    "I'm a software engineer in New York. I write here about the things I learn building software, and about what I notice walking around and photographing the city.",
  nav: [
    { href: "/posts", label: "Writing" },
    { href: "/topics", label: "Topics" },
    { href: "/about", label: "About" },
  ],
  /** "Writing elsewhere" — the short-form and long-form homes. */
  elsewhere: [
    {
      label: "Threads",
      // TODO: confirm this handle.
      href: "https://www.threads.com/@shanerich5",
      note: "Short posts, photos, and things I notice around NYC.",
    },
    {
      label: "GitHub",
      href: "https://github.com/ShaneRich5",
      note: "Code, side projects, and this site.",
    },
  ],
} as const;

/**
 * Topics are broad and few on purpose. This is one site with several
 * interests, not several blogs — a post picks exactly one topic.
 */
export const topics = [
  {
    slug: "technology",
    label: "Technology",
    description:
      "Software engineering: lessons from shipping, architecture, migrations, and tools worth keeping.",
  },
  {
    slug: "photography",
    label: "Photography",
    description: "Photos, the process behind them, and what I was looking for.",
  },
  {
    slug: "cities",
    label: "Cities",
    description:
      "New York, urban planning, architecture, and public space — mostly observed on foot.",
  },
  {
    slug: "notes",
    label: "Notes",
    description: "Shorter thoughts that don't belong to any of the above yet.",
  },
] as const;

export type TopicSlug = (typeof topics)[number]["slug"];

export const topicSlugs = topics.map((t) => t.slug) as readonly TopicSlug[];

export function getTopic(slug: string) {
  return topics.find((t) => t.slug === slug);
}

export function topicLabel(slug: string) {
  return getTopic(slug)?.label ?? "Notes";
}
