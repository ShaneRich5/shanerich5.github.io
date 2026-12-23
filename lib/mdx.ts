import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import type { Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

const prettyCodeOptions: PrettyCodeOptions = {
  // Both themes are emitted as CSS variables; globals.css picks one per scheme.
  theme: { light: "github-light", dark: "github-dark" },
  keepBackground: false,
};

/** Shared MDX pipeline so every post is compiled the same way. */
export const mdxOptions: MDXRemoteProps["options"] = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCodeOptions]],
  },
};
