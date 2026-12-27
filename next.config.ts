import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["pg", "@apple/app-store-server-library", "@vercel/queue", "@vercel/blob"],
  outputFileTracingIncludes: { "/api/*": ["./nv/AppleRootCA-G3.cer"] },
  async redirects() {
    return ["support", "privacy"].map(section => ({
      source: "/charai-" + section + ".html", destination: "/apps/charai/" + section, permanent: true
    }));
  },
  async rewrites() {
    return { beforeFiles: [
      {source:"/", has:[{ type:"host", value:"notunvar\\.saybir\\.net" }], destination:"/apps/notun-var"},
      {source:"/gizlilik.html", has:[{type:"host", value:"notunvar\\.saybir\\.net"}], destination:"/apps/notun-var/privacy"}
    ] }
  }
};

export default nextConfig;
