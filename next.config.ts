import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "kdrive-vtc-lyon.fr" }],
        destination: "https://www.kdrive-vtc-lyon.fr/:path*",
        permanent: true,
      },
      // Anciennes URL (ancien site) encore demandées : 404 relevées en décembre 2026.
      { source: "/services", destination: "/", permanent: true },
      { source: "/conditions-de-reservation", destination: "/faq", permanent: true },
      { source: "/mise-a-disposition-evenements", destination: "/mise-a-disposition", permanent: true },
    ];
  },
};

export default nextConfig;
