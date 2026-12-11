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
    ],
    formats: ['image/avif', 'image/webp'],
    qualities: [50, 60, 75, 100]
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
