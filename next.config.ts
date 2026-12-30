import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      { source: "/oia", destination: "/thinking/oia", permanent: true },
      { source: "/my-work", destination: "/career", permanent: true },
      { source: "/tools", destination: "/thinking/ai", permanent: true },
      { source: "/services", destination: "/work-with-me", permanent: true },
      { source: "/services/:path*", destination: "/work-with-me", permanent: true },
      { source: "/writing/topic/what-a-client-costs", destination: "/writing/topic/ads-and-leads", permanent: true },
      // Taken down on 30/12/2026. Temporary, so either page can come back.
      { source: "/free-tools/swap-test", destination: "/free-tools", permanent: false },
      { source: "/why-clients-leave", destination: "/free-tools", permanent: false },
      // Short addresses for social posts: clean to read, tagged behind the scenes.
      // Temporary (307) so the tag can change later. One per post.
      { source: "/go/sensing", destination: "/writing/website-sensing-loop?utm_source=linkedin&utm_medium=social&utm_content=li-sensing", permanent: false },
      { source: "/go/loop", destination: "/writing/website-sensing-loop?utm_source=linkedin&utm_medium=social&utm_content=li-loop", permanent: false },
      { source: "/go/example", destination: "/writing/website-sensing-loop?utm_source=linkedin&utm_medium=social&utm_content=li-example", permanent: false },
      { source: "/go/built-before-paid", destination: "/writing/built-before-paid?utm_source=linkedin&utm_medium=social&utm_content=li-built-before-paid", permanent: false },
      { source: "/go/artifacts", destination: "/writing/ephemeral-vs-living-artifacts?utm_source=linkedin&utm_medium=social&utm_content=li-artifacts", permanent: false },
      { source: "/go/artifacts-x", destination: "/writing/ephemeral-vs-living-artifacts?utm_source=x&utm_medium=social&utm_content=x-artifacts", permanent: false },
      { source: "/go/setup", destination: "/writing/rules-belong-in-the-setup?utm_source=linkedin&utm_medium=social&utm_content=li-setup", permanent: false },
      { source: "/go/setup-x", destination: "/writing/rules-belong-in-the-setup?utm_source=x&utm_medium=social&utm_content=x-setup", permanent: false },
      { source: "/go/build", destination: "/writing/one-file-424-pages-website-build?utm_source=linkedin&utm_medium=social&utm_content=li-build", permanent: false },
      { source: "/go/build-x", destination: "/writing/one-file-424-pages-website-build?utm_source=x&utm_medium=social&utm_content=x-build", permanent: false },
      { source: "/go/twin", destination: "/writing/ai-copy-of-myself?utm_source=linkedin&utm_medium=social&utm_content=li-twin", permanent: false },
      { source: "/go/twin-x", destination: "/writing/ai-copy-of-myself?utm_source=x&utm_medium=social&utm_content=x-twin", permanent: false },
    ];
  },
};

export default nextConfig;
