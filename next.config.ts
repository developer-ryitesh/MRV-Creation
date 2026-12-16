import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   reactStrictMode: false,
   output: "standalone",
   eslint: {
      ignoreDuringBuilds: true,
   },
   images: {
      domains: ["192.168.1.74", "mrvcreations", "creativefabrica"],
   },
   // async rewrites() {
   //    return [
   //       {
   //          source: "/v1/:path*",
   //          destination: `${process.env.NEXT_PUBLIC_API_NETWORK_URL}/v1/:path*`,
   //       },
   //    ];
   // },
};

export default nextConfig;
