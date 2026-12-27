#!/usr/bin/env node
/**
 * Prepara as fotos reais da empresa para o site.
 *
 *   1. Salve as fotos ORIGINAIS (do celular, sem editar) em `fotos-originais/`.
 *      Esta pasta não vai para o Git nem para a Vercel:
 *
 *        fotos-originais/hero.jpg                    → public/photos/hero.jpg
 *        fotos-originais/carlos-renato.jpg           → public/photos/carlos-renato.jpg
 *        fotos-originais/equipe.jpg                  → public/photos/equipe.jpg
 *        fotos-originais/galeria/instalacao-01.jpg   → public/photos/gallery/instalacao-01.jpg
 *        fotos-originais/galeria/camara-fria-01.jpg  → public/photos/gallery/camara-fria-01.jpg
 *
 *   2. Rode `npm run fotos`.
 *
 * O que o script faz com cada foto:
 *   - corrige a rotação (foto de celular "deitada") e REMOVE os metadados,
 *     inclusive a localização GPS e o modelo do aparelho;
 *   - reduz para no máximo 2200 px no lado maior (nunca amplia);
 *   - salva em JPEG de alta qualidade, com nome em minúsculas, sem acento nem espaço
 *     (o início do nome da foto da galeria define a categoria: instalacao-,
 *     manutencao-, higienizacao-, camara-fria-, comercial-, industrial-, eletrica-).
 *
 * Os originais nunca são alterados. Opções:
 *   --force         refaz mesmo as fotos que já foram otimizadas
 *   --max=1800      lado maior máximo, em pixels
 *   --quality=82    qualidade JPEG (1-100)
 *
 * Observação: a logomarca NÃO passa por aqui. Ela vai direto, sem alterações,
 * para `public/brand/` (veja src/config/visuals.ts).
 */

import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const inputDir = join(root, "fotos-originais");
const outputDir = join(root, "public", "photos");

const args = process.argv.slice(2);
const force = args.includes("--force");
const option = (name, fallback) => {
  const raw = args.find((arg) => arg.startsWith(`--${name}=`));
  const value = raw ? Number(raw.split("=")[1]) : fallback;
  return Number.isFinite(value) && value > 0 ? value : fallback;
};
const maxSide = option("max", 2200);
const quality = Math.min(100, option("quality", 82));

const READABLE = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]);
const GALLERY_FOLDERS = new Set(["galeria", "gallery"]);

const kb = (bytes) =>
  bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;

/** "Instalação Sala 01.JPG" → "instalacao-sala-01" */
const slug = (name) =>
  name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "foto";

if (!existsSync(inputDir)) {
  mkdirSync(join(inputDir, "galeria"), { recursive: true });
  console.log(
    "Criei a pasta `fotos-originais/` (com a subpasta `galeria/`).\n" +
      "Coloque nela as fotos originais e rode `npm run fotos` de novo.\n" +
      "Nomes esperados: hero, carlos-renato, equipe (na raiz) e instalacao-01, manutencao-01, camara-fria-01… (em galeria/).",
  );
  process.exit(0);
}

/** Lista as fotos: raiz → public/photos, galeria/ → public/photos/gallery. */
function collect() {
  const jobs = [];
  const skipped = [];
  const take = (dir, destination) => {
    for (const name of readdirSync(dir).sort()) {
      const full = join(dir, name);
      if (name.startsWith(".")) continue;
      if (statSync(full).isDirectory()) continue;
      const ext = extname(name).toLowerCase();
      if (READABLE.has(ext)) jobs.push({ source: full, destination });
      else skipped.push(full);
    }
  };

  take(inputDir, outputDir);
  for (const entry of readdirSync(inputDir)) {
    const full = join(inputDir, entry);
    if (statSync(full).isDirectory() && GALLERY_FOLDERS.has(entry.toLowerCase())) {
      take(full, join(outputDir, "gallery"));
    }
  }
  return { jobs, skipped };
}

const { jobs, skipped } = collect();

if (jobs.length === 0) {
  console.log("Nenhuma foto encontrada em `fotos-originais/` (aceito: jpg, png, webp, avif, tiff).");
}

const taken = new Set();
let done = 0;
let failed = 0;

for (const job of jobs) {
  mkdirSync(job.destination, { recursive: true });

  let name = slug(basename(job.source, extname(job.source)));
  let target = join(job.destination, `${name}.jpg`);
  for (let n = 2; taken.has(target); n += 1) {
    name = `${slug(basename(job.source, extname(job.source)))}-${n}`;
    target = join(job.destination, `${name}.jpg`);
  }
  taken.add(target);

  const label = relative(root, job.source);
  try {
    if (!force && existsSync(target) && statSync(target).mtimeMs >= statSync(job.source).mtimeMs) {
      console.log(`=  ${label} (já otimizada; use --force para refazer)`);
      continue;
    }

    const info = await sharp(job.source, { failOn: "none" })
      .rotate() // aplica a orientação do EXIF; os metadados são descartados na gravação
      .resize({ width: maxSide, height: maxSide, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality, mozjpeg: true })
      .toFile(target);

    console.log(
      `✔  ${label} → ${relative(root, target)}  (${kb(statSync(job.source).size)} → ${kb(info.size)}, ${info.width}×${info.height})`,
    );
    done += 1;
  } catch (error) {
    failed += 1;
    console.error(`✖  ${label}: ${error.message}`);
  }
}

for (const file of skipped) {
  const ext = extname(file).toLowerCase();
  const hint =
    ext === ".heic" || ext === ".heif"
      ? " — formato HEIC do iPhone: reenvie como JPG (Ajustes › Câmera › Formatos › Mais compatível) ou exporte para JPG"
      : "";
  console.log(`—  ${relative(root, file)} ignorado (formato não suportado)${hint}`);
}

console.log(`\n${done} foto(s) otimizada(s)${failed ? `, ${failed} com erro` : ""}. Rode \`npm run build\` para conferir o resultado.`);
if (failed > 0) process.exit(1);
