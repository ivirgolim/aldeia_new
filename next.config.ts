import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Homologação v0.20: a home passa a servir a página estática oficial do
  // handoff (public/v020/index.html), sem alterar o conteúdo aprovado.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/v020/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        // Ambiente de homologação: não indexável.
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
