import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served at pharrgo.com/work/april-dawn (pharrgo.com proxies the path here).
  // Keep in sync with BASE_PATH in src/lib/site.ts.
  basePath: "/work/april-dawn",
  async redirects() {
    // The bare deployment root has nothing on it now; send it to the site.
    return [{ source: "/", destination: "/work/april-dawn", basePath: false, permanent: false }];
  },
  turbopack: {
    // Pin the workspace root to this project so Next never mistakes a stray
    // lockfile in a parent directory (e.g. a user's home folder) for the root.
    root: __dirname,
  },
  compiler: {
    // Strip console.* from production builds (keep errors/warnings).
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
};

export default nextConfig;
