import type { NextConfig } from "next";

/*
  Security headers for every response.

  CSP: Next.js's documented policy for apps without nonces. A nonce-based
  policy would let us drop 'unsafe-inline' for scripts, but in this Next
  version nonces are incompatible with Partial Prerendering (static shells
  can't carry a per-request nonce). What this policy still guarantees:
  scripts, fonts, images and network calls come only from this site; the
  site can't be framed; forms can only post back to this site; no plugins.
*/
const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      /*
        Search engines: deny by default. Only the public welcome page and the
        crawler files are indexable; every portal, auth and API path stays
        noindex even if a page forgets its own metadata.
      */
      {
        source: "/:path((?!welcome$|robots\\.txt$|sitemap\\.xml$).*)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
