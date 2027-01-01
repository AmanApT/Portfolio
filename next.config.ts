import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // There is no page of all projects: the home page lists them.
    return [{ source: "/project", destination: "/#projects", permanent: false }];
  },
};

export default nextConfig;
