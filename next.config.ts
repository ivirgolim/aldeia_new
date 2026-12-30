import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Landing v0.20 (handoff editorial v1.2): a home serve a página estática
  // public/v020/index.html. As demais rotas (/apontar, /iv) seguem no Next.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/v020/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
