/**
 * RECURSOS VISUAIS: LOGOTIPO E FOTOGRAFIAS
 *
 * LOGOTIPO — salve os arquivos originais em `public/brand/` (sem alterar):
 *   logo.svg | logo.png | logo.webp   → versão original, para fundos claros
 *   logo-branco.svg | .png            → (opcional) versão para fundos escuros
 *   simbolo.png | simbolo.svg         → (opcional) só o símbolo, usado no favicon
 * Enquanto `logo.*` não existir, o site mostra o nome em texto como solução
 * provisória. Ao adicionar o arquivo, cabeçalho, rodapé, favicon (se houver
 * símbolo) e imagem de compartilhamento passam a usá-lo automaticamente.
 *
 * FOTOGRAFIAS — salve em `public/photos/` e rode o build. Nada de código é
 * necessário. Fotos reais apenas: o site nunca usa imagens de terceiros como se
 * fossem trabalhos da empresa.
 */

export type PhotoSlotKey = "hero" | "carlos" | "team";

export interface PhotoSlotConfig {
  /** Nome do arquivo (sem extensão) em `public/photos/`. Aceita jpg, jpeg, png, webp e avif. */
  file: string;
  /** Texto alternativo da foto real. */
  alt: string;
  /** Rótulo exibido no espaço reservado enquanto a foto não existe. */
  placeholderLabel: string;
}

export const photoSlots: Record<PhotoSlotKey, PhotoSlotConfig> = {
  hero: {
    file: "hero",
    alt: "Equipe da Refrisolar realizando um serviço de climatização",
    placeholderLabel: "Foto real de um serviço",
  },
  carlos: {
    file: "carlos-renato",
    alt: "Carlos Renato Gomes Pereira, responsável pela Refrisolar",
    placeholderLabel: "Foto de Carlos Renato",
  },
  team: {
    file: "equipe",
    alt: "Equipe técnica da Refrisolar",
    placeholderLabel: "Foto da equipe",
  },
};

/**
 * GALERIA — as fotos são descobertas automaticamente na pasta
 * `public/photos/gallery/`. A categoria vem do início do nome do arquivo:
 *   instalacao-01.jpg, instalacao-sala-comercial.jpg  → Instalação
 *   manutencao-02.jpg                                  → Manutenção
 *   camara-fria-01.jpg                                 → Câmaras frias
 * Arquivos fora desses prefixos entram em "Serviços".
 */
export const galleryCategories = [
  { key: "instalacao", label: "Instalação" },
  { key: "manutencao", label: "Manutenção" },
  { key: "higienizacao", label: "Limpeza e higienização" },
  { key: "camara-fria", label: "Câmaras frias" },
  { key: "comercial", label: "Refrigeração comercial" },
  { key: "industrial", label: "Refrigeração industrial" },
  { key: "eletrica", label: "Instalação elétrica" },
] as const;

export const galleryFallbackCategory = { key: "servicos", label: "Serviços" };

/**
 * Legendas e textos alternativos opcionais, por nome de arquivo.
 * Se um arquivo não estiver aqui, a legenda será o nome da categoria.
 * Exemplo:
 *   "instalacao-01.jpg": {
 *     caption: "Instalação de ar-condicionado em sala comercial",
 *     alt: "Técnico instalando um ar-condicionado em parede de sala comercial",
 *   }
 */
export const galleryCaptions: Record<string, { caption: string; alt?: string }> =
  {};

/**
 * Quadros mostrados enquanto não há fotos reais na galeria.
 * Mantenha 1 quadro "tall" + 4 "standard": a grade (2 colunas no tablet,
 * 3 no desktop) fecha um retângulo perfeito, sem lacunas.
 */
export const galleryPlaceholders = [
  { label: "Instalação de ar-condicionado", shape: "tall" },
  { label: "Manutenção e conserto", shape: "standard" },
  { label: "Câmaras frias", shape: "standard" },
  { label: "Refrigeração comercial", shape: "standard" },
  { label: "Limpeza e higienização", shape: "standard" },
] as const;
