import type { NextConfig } from "next";

// old addresses of renamed pages keep working
const moved = [["/blog", "/blogs"], ["/blog/:id", "/blogs/:id"], ["/team", "/teams"], ["/testimonials", "/testimonial"], ["/boxes", "/package"], ["/privacy", "/privacy-policy"]];

const nextConfig: NextConfig = {
  devIndicators: false,
  redirects: async () => moved.map(([source, destination]) => ({ source, destination, permanent: true })),
};

export default nextConfig;
