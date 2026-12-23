import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static HTML for GitHub Pages
  images: {
    unoptimized: true, // GitHub Pages cannot run the image optimizer
  },
};

// MDX is compiled per post by next-mdx-remote (see lib/mdx.ts), so no
// MDX webpack loader or custom pageExtensions are needed here.
export default nextConfig;
