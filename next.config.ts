import type { NextConfig } from "next";

/**
 * Cabeçalhos de segurança aplicados a todas as rotas.
 *
 * Observação: não aplicamos uma Content-Security-Policy com nonce porque isso
 * obrigaria a renderização dinâmica de todas as páginas e eliminaria o ganho de
 * desempenho de um site 100% estático. Os demais cabeçalhos abaixo cobrem as
 * proteções mais importantes para um site institucional.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
    // Qualidades permitidas para o otimizador de imagens (obrigatório no Next 16).
    qualities: [75, 90],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  // Carregador do Tailwind CSS para o Turbopack (padrão desta versão do Next.js).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
