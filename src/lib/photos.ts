import "server-only";

import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

import {
  galleryCaptions,
  galleryCategories,
  galleryFallbackCategory,
  photoSlots,
  type PhotoSlotKey,
} from "@/config/visuals";

/**
 * Descoberta de fotografias reais em `public/photos/` durante o build.
 * Se o arquivo não existir, a função devolve `null` e o site exibe o espaço
 * reservado — nunca uma imagem de terceiros.
 */

const PHOTOS_DIR = path.join(process.cwd(), "public", "photos");
const GALLERY_DIR = path.join(PHOTOS_DIR, "gallery");
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface GalleryPhoto extends Photo {
  id: string;
  caption: string;
  category: string;
  categoryLabel: string;
}

function readDimensions(file: string): { width: number; height: number } | null {
  try {
    const info = imageSize(fs.readFileSync(file));
    if (!info.width || !info.height) return null;
    // Fotos de celular costumam ter orientação EXIF (5 a 8 = girada em 90°).
    const rotated = typeof info.orientation === "number" && info.orientation >= 5;
    return rotated
      ? { width: info.height, height: info.width }
      : { width: info.width, height: info.height };
  } catch {
    return null;
  }
}

function publicUrl(...segments: string[]): string {
  return "/" + segments.map(encodeURIComponent).join("/");
}

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** Foto de um espaço fixo (hero, Carlos Renato, equipe), se existir. */
export function getSlotPhoto(slot: PhotoSlotKey): Photo | null {
  const config = photoSlots[slot];

  for (const extension of IMAGE_EXTENSIONS) {
    const fileName = `${config.file}${extension}`;
    const filePath = path.join(PHOTOS_DIR, fileName);
    if (!fs.existsSync(filePath)) continue;

    const dimensions = readDimensions(filePath);
    if (!dimensions) continue;

    return { src: publicUrl("photos", fileName), alt: config.alt, ...dimensions };
  }

  return null;
}

/**
 * Fotos da galeria, agrupadas por categoria (na ordem de `galleryCategories`,
 * com "Serviços" por último) e, dentro de cada uma, em ordem alfabética
 * (numérica) do nome do arquivo: instalacao-01, instalacao-02, instalacao-10…
 */
export function getGalleryPhotos(): GalleryPhoto[] {
  if (!fs.existsSync(GALLERY_DIR)) return [];

  const fileNames = fs
    .readdirSync(GALLERY_DIR)
    .filter((name) =>
      IMAGE_EXTENSIONS.includes(path.extname(name).toLowerCase()),
    )
    .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));

  const photos: GalleryPhoto[] = [];

  for (const fileName of fileNames) {
    const dimensions = readDimensions(path.join(GALLERY_DIR, fileName));
    if (!dimensions) continue;

    const base = normalize(path.basename(fileName, path.extname(fileName)));
    const category =
      galleryCategories.find((item) => base.startsWith(item.key)) ??
      galleryFallbackCategory;

    const custom = galleryCaptions[fileName];
    const caption = custom?.caption ?? category.label;

    photos.push({
      id: fileName,
      src: publicUrl("photos", "gallery", fileName),
      category: category.key,
      categoryLabel: category.label,
      caption,
      alt: custom?.alt ?? `${caption} — serviço realizado pela Refrisolar`,
      ...dimensions,
    });
  }

  // Ordenação estável: a ordem dos nomes de arquivo é mantida dentro de cada categoria.
  const order = [...galleryCategories.map((item) => item.key), galleryFallbackCategory.key];
  const rank = (key: string) => {
    const position = order.indexOf(key);
    return position === -1 ? order.length : position;
  };
  photos.sort((a, b) => rank(a.category) - rank(b.category));

  return photos;
}
