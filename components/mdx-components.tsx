import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import Counter from "@/components/counter";
import Figure from "@/components/figure";

/**
 * Typography comes from the `prose-post` class in globals.css, so only the
 * elements that need real behaviour are overridden here.
 */
const MDXComponents = {
  Counter,
  Figure,
  a: ({ href = "#", children, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    );
  },
  // Posts render their own <h1> from frontmatter, so demote any in the body.
  h1: (props: ComponentPropsWithoutRef<"h1">) => <h2 {...props} />,
};

export default MDXComponents;
