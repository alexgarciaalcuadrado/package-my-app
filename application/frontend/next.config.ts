import type { NextConfig } from "next";

// Backend base URL comes from the `backend_service` env var (.env.local / .env.dev).
const backendService = (
  process.env.backend_service ?? "http://backend:8000"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: `${backendService}/:path*`,
      },
    ];
  },
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
