import type { NextConfig } from "next";

const assetBase = process.env.NEXT_PUBLIC_DAYOWRITES_ASSET_BASE;
if (assetBase && !/^https:\/\/assets\.danielsungsu\.kim\/dayowrites\/[0-9a-f]{12,40}\/?$/.test(assetBase)) {
  throw new Error("Use a versioned dayowrites asset path on assets.danielsungsu.kim.");
}

const nextConfig: NextConfig = {
  ...(process.env.NEXT_PUBLIC_DAYOWRITES_HOSTING === "air" ? { output: "standalone" } : {}),
  async redirects() {
    return [
      // The old scribbles page is gone; the nav links straight to the blog
      // now, and this keeps old bookmarks working.
      {
        source: "/scribbles",
        destination: "https://scribbles.danielsungsu.kim/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
