const day = 60 * 60 * 24;
const longCache = [{ key: "Cache-Control", value: `public, max-age=${day * 30}, stale-while-revalidate=${day}` }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  serverExternalPackages: ["pg"],
  poweredByHeader: false,
  compress: true,
  // Images are pre-sized in /public, so the on-demand optimizer (sharp) is never loaded: saves RAM.
  images: { unoptimized: true },
  async headers() {
    return [
      { source: "/work/:path*", headers: longCache },
      { source: "/brand/:path*", headers: longCache },
      { source: "/:file(icon.png|apple-icon.png|favicon.ico)", headers: longCache },
    ];
  },
};
export default nextConfig;
