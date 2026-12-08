import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Keep Vercel image transformations under the plan allowance: cache each
    // optimized image for 31 days and generate fewer width variants.
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [256, 384],
    remotePatterns: [
      // BabyLoveGrowth rotates the CDN it serves article images from, and older
      // posts keep whichever URL they were published with, so every host they have
      // ever used has to stay listed here, oldest first. A host that is missing
      // makes next/image reject the URL with a 400 and the post renders a
      // broken-image box even though the image itself loads fine directly.
      // Seen so far: supabase storage (original), media.babylovegrowth.ai from
      // 2026-07, media.ai-fast-cdn.com from 2026-11-29.
      { protocol: "https", hostname: "csuxjmfbwmkxiegfpljm.supabase.co" },
      { protocol: "https", hostname: "media.babylovegrowth.ai", pathname: "/blog-images/**" },
      { protocol: "https", hostname: "media.ai-fast-cdn.com", pathname: "/blog-images/**" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  // Belt and suspenders: redirect any www.stateracontracting.com traffic
  // to the apex domain. Vercel's domain settings already handle this via
  // a 308 redirect, but this rule ensures consolidation even if the
  // Vercel config ever changes. permanent: true emits a 308.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.stateracontracting.com",
          },
        ],
        destination: "https://stateracontracting.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
