import type { NextConfig } from "next";

// Baseline security headers for every response. A Content-Security-Policy is intentionally not
// set yet: the site embeds Google Maps/Forms/Drive and YouTube and loads Ruffle (WASM) from unpkg,
// so a CSP needs its own tested rollout (e.g. Report-Only first).
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // This site embeds others but is never meant to be framed by other sites (clickjacking).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'drive.google.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      // Homepage video thumbnail (components/home/VideoPresentation.tsx).
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/vi/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    qualities: [50, 60, 75, 100]
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Locale routing (lib/i18n.ts): Thai pages live in app/(th) at the existing unprefixed URLs and
  // English pages in app/(en)/en. Both are plain filesystem routes (no rewrites). A /th prefix is not
  // used; requests for one are sent to the single Thai URL.
  async redirects() {
    return [
      { source: "/th", destination: "/", permanent: true },
      { source: "/th/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
