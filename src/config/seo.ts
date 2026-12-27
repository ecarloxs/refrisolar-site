/**
 * CONFIGURAÇÕES DE SEO
 *
 * Títulos, descrição e frases-chave trabalhadas ao longo do conteúdo do site.
 * Não há promessa de posicionamento no Google: o site é preparado tecnicamente
 * (metadados, estrutura semântica, dados estruturados, sitemap e robots) e
 * escrito com as buscas locais em mente.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProduction) return `https://${vercelProduction}`;

  return "http://localhost:3000";
}

export const seo = {
  /** Endereço público (ver `.env.example`). */
  siteUrl: resolveSiteUrl(),
  locale: "pt_BR",
  language: "pt-BR",

  title: {
    default: "Refrisolar — Refrigeração e Climatização em Queimadas e Campina Grande",
    template: "%s | Refrisolar",
  },
  description:
    "Ar-condicionado, refrigeração comercial e industrial e câmaras frias em Queimadas e Campina Grande, PB. Mais de 12 anos de experiência. Orçamento pelo WhatsApp.",

  /** Texto alternativo da imagem de compartilhamento. */
  socialImageAlt:
    "Refrisolar — Refrigeração e Climatização em Queimadas e Campina Grande, Paraíba",

  /** Cor da barra do navegador em celulares. */
  themeColor: "#f5f7f9",

  /**
   * Frases-chave trabalhadas de forma natural no conteúdo (títulos, descrições
   * de serviços e seção de regiões). O comando `npm run check:content` confere
   * se continuam presentes no código-fonte.
   */
  targetPhrases: [
    "Refrigeração em Queimadas-PB",
    "Instalação de ar-condicionado em Queimadas",
    "Manutenção de ar-condicionado em Campina Grande",
    "Climatização em Campina Grande",
    "Refrigeração comercial na Paraíba",
    "Instalação e manutenção de câmaras frias",
  ],
} as const;
