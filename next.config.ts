import type { NextConfig } from "next";

const legacyHtmlRoutes = [
  "about",
  "approach",
  "brio-bot-deck",
  "briobot",
  "briopedia-deck",
  "briopedia",
  "eria",
  "pitch-deck",
  "products",
  "support-automation-deck",
  "support-automation",
  "support-knowledge-deck",
  "support-knowledge",
  "water",
  "work",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    const pages = legacyHtmlRoutes.map((route) => ({
      source: `/${route}.html`,
      destination: `/${route}`,
      permanent: true,
    }));
    return [
      ...pages,
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/demos/index.html", destination: "/demos", permanent: true },
    ];
  },
  async rewrites() {
    return [{ source: "/demos", destination: "/demos/index.html" }];
  },
};

export default nextConfig;
