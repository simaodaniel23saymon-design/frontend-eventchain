import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // ADICIONA ISTO: Gera a pasta 'out' com o site pronto
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true, // Necessário para 'output: export' no Next.js
  },
  turbopack: {
    resolveAlias: {
      "@": "./src"
    }
  }
};

export default nextConfig;