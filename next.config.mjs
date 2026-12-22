import createMDX from "@next/mdx";
import { fileURLToPath } from "node:url";

/** Static export for GitHub Pages (fh1m.me). No server features. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-mdx-frontmatter", "remark-gfm"],
    rehypePlugins: ["rehype-slug", fileURLToPath(new URL("./src/lib/rehype-reading.mjs", import.meta.url))],
  },
});

export default withMDX(nextConfig);
