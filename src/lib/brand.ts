import "server-only";

import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

/**
 * Descoberta dos arquivos de marca em `public/brand/` durante o build.
 * O logotipo original nunca é recriado ou alterado: se o arquivo existir, ele é
 * usado como está; se não existir, o site mostra uma solução provisória em texto.
 */

const BRAND_DIR = path.join(process.cwd(), "public", "brand");
const EXTENSIONS = ["svg", "png", "webp", "avif", "jpg", "jpeg"];

export interface BrandAsset {
  /** Caminho público (ex.: /brand/logo.svg). */
  src: string;
  /** Caminho no disco, para uso no build (ex.: imagem de compartilhamento). */
  filePath: string;
  width: number;
  height: number;
  mime: string;
}

const MIME: Record<string, string> = {
  svg: "image/svg+xml",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
};

function findAsset(baseNames: string[]): BrandAsset | null {
  for (const baseName of baseNames) {
    for (const extension of EXTENSIONS) {
      const fileName = `${baseName}.${extension}`;
      const filePath = path.join(BRAND_DIR, fileName);
      if (!fs.existsSync(filePath)) continue;

      let width = 600;
      let height = 160;
      try {
        const info = imageSize(fs.readFileSync(filePath));
        if (info.width && info.height) {
          width = info.width;
          height = info.height;
        }
      } catch {
        // SVG sem dimensões declaradas: mantém proporção padrão.
      }

      return {
        src: `/brand/${fileName}`,
        filePath,
        width,
        height,
        mime: MIME[extension],
      };
    }
  }
  return null;
}

/** Abaixo desta proporção (largura ÷ altura), o logotipo é vertical/quadrado. */
const STACKED_BELOW_ASPECT = 2;

/**
 * Logotipo vertical ou quadrado (símbolo acima do nome), em vez de horizontal
 * (símbolo ao lado do nome). Esse formato precisa de mais altura para continuar legível.
 */
export function isStackedLogo(asset: BrandAsset | null): boolean {
  return asset !== null && asset.width / asset.height < STACKED_BELOW_ASPECT;
}

/** Logotipo original, para fundos claros. */
export function getLogo(): BrandAsset | null {
  return findAsset(["logo"]);
}

/** Versão do logotipo para fundos escuros (opcional). */
export function getLogoOnDark(): BrandAsset | null {
  return findAsset(["logo-branco", "logo-white"]);
}

/** Símbolo isolado, usado no favicon (opcional). */
export function getSymbol(): BrandAsset | null {
  return findAsset(["simbolo", "symbol"]);
}

/** Lê o arquivo como data URI (para uso em imagens geradas no build). */
export function toDataUri(asset: BrandAsset): string {
  const base64 = fs.readFileSync(asset.filePath).toString("base64");
  return `data:${asset.mime};base64,${base64}`;
}
