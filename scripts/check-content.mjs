#!/usr/bin/env node
/**
 * Verificações de conteúdo antes de publicar.
 *
 *   npm run check:content              → examina o código-fonte (src/ e public/)
 *   npm run check:content -- --built   → examina também o HTML gerado pelo build
 *                                        (rode `npm run build` antes)
 *
 * O que esta checagem protege (regras do briefing):
 *   1. Serviços fora do escopo da empresa (manutenção de linha branca) não podem
 *      aparecer em nenhuma parte do site.
 *   2. Nada de afirmações inventadas: números de clientes/instalações, "líder de
 *      mercado", atendimento 24h, avaliações, etc.
 *   3. Dados comerciais centralizados: o número de WhatsApp só existe em
 *      `src/config/contact.ts`.
 *   4. (--built) Frases-alvo de SEO presentes no texto, metadados essenciais e
 *      dados estruturados sem campos inventados.
 *
 * Para liberar de propósito uma linha que a checagem acusou (por exemplo, quando
 * a empresa de fato passar a atender 24h), escreva `check-content: ignore` em um
 * comentário na mesma linha ou na linha anterior.
 *
 * Termina com código 1 se houver ERROS. AVISOS só pedem conferência humana.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const checkBuilt = process.argv.includes("--built");

const TEXT_EXTENSIONS = new Set([
  ".ts", ".tsx", ".css", ".json", ".md", ".txt", ".xml", ".svg", ".html", ".mjs",
]);

/** Minúsculas e sem acentos: as regras abaixo são escritas já "dobradas". */
const fold = (text) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/* ------------------------------------------------------------------ regras */

/** level "error" quebra a checagem; "warn" apenas pede conferência. */
const rules = [
  {
    id: "linha-branca",
    level: "error",
    re: /\b(geladeiras?|freezers?|bebedouros?|maquinas? de lavar|lavadoras?|lava e seca|micro-?ondas|linha branca|eletrodomesticos?)\b/,
    why: "Serviço fora do escopo da Refrisolar: não pode ser divulgado em nenhuma seção.",
  },
  {
    id: "numero-inventado",
    level: "error",
    re: /\b\d[\d.,]*\s*(\+|mil)?\s*(clientes|instalacoes|atendimentos|obras|projetos|equipamentos instalados)\b/,
    why: "Número de clientes/instalações não informado pela empresa.",
  },
  {
    id: "superlativo",
    level: "error",
    re: /\b(melhor empresa|melhores? pre[cç]os?|melhor custo|melhor atendimento da|melhor do mercado|melhor da regiao|lider(es)? (de|do|da|em)\b|numero ?(1|um)\b|n[ºo°]\.? ?1\b|maior empresa|unica empresa|referencia no mercado|mais barat[ao])/,
    why: 'Afirmação de "melhor"/"líder" não comprovada.',
  },
  {
    id: "horario-inventado",
    level: "error",
    re: /\b(24 ?h(oras)?|24\/7|vinte e quatro horas|domingos?|feriados?)\b/,
    why: "Horário de funcionamento não informado (só há atendimento aos sábados e emergências por combinação).",
  },
  {
    id: "avaliacoes",
    level: "error",
    re: /(\d[\d.,]* estrelas?|\bnota \d|\d[\d.,]*\s*avaliacoes)/,
    why: "Avaliações/notas não existem ainda: não podem ser inventadas.",
  },
  {
    id: "credencial",
    level: "warn",
    re: /\b(garanti[ao]s?|certificad[oa]s?|certificacoes?|iso ?\d+|autorizad[oa]s?|credenciad[oa]s?|homologad[oa]s?|premiad[oa]s?|parceir[oa]s? (oficia|autoriza))/,
    why: "Confirme que a garantia/certificação/parceria é REAL e foi informada pela empresa.",
  },
];

/** Frases-alvo do briefing (conferidas no texto final da página, na ordem do briefing). */
const targetPhrases = [
  "Refrigeração em Queimadas",
  "Instalação de ar-condicionado em Queimadas",
  "Manutenção de ar-condicionado em Campina Grande",
  "Climatização em Campina Grande",
  "Refrigeração comercial na Paraíba",
  "Instalação e manutenção de câmaras frias",
];

/** Campos de dados estruturados que NUNCA devem ser inventados. */
const forbiddenJsonLdKeys = ["aggregateRating", "review", "reviews", "priceRange"];

/* ----------------------------------------------------------------- achados */

const findings = [];
const report = (level, where, message, excerpt) =>
  findings.push({ level, where, message, excerpt });

function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const info = statSync(full);
    if (info.isDirectory()) yield* walk(full);
    else if (TEXT_EXTENSIONS.has(extname(name).toLowerCase())) yield full;
  }
}

const isCommentLine = (line) => /^\s*(\/\/|\/\*|\*|\{\/\*)/.test(line);
const ignored = (lines, i) =>
  /check-content:\s*ignore/.test(lines[i]) ||
  (i > 0 && /check-content:\s*ignore/.test(lines[i - 1]));

/* ---------------------------------------------------------- 1) código-fonte */

let filesScanned = 0;
for (const folder of ["src", "public"]) {
  for (const file of walk(join(root, folder))) {
    filesScanned += 1;
    const lines = readFileSync(file, "utf8").split("\n");
    const rel = relative(root, file);

    lines.forEach((line, i) => {
      if (isCommentLine(line) || ignored(lines, i)) return;
      const folded = fold(line);

      for (const rule of rules) {
        const match = folded.match(rule.re);
        if (match) {
          report(rule.level, `${rel}:${i + 1}`, `[${rule.id}] ${rule.why}`, line.trim().slice(0, 140));
        }
      }

      // 3) O WhatsApp é um dado comercial: um único lugar para editar.
      if (
        rel !== join("src", "config", "contact.ts") &&
        /5583999176289|99917[-\s]?6289/.test(line)
      ) {
        report("error", `${rel}:${i + 1}`, "[dado-duplicado] Número de WhatsApp fora de src/config/contact.ts.", line.trim().slice(0, 140));
      }
      if (rel !== join("src", "lib", "whatsapp.ts") && /wa\.me\//.test(line)) {
        report("error", `${rel}:${i + 1}`, "[dado-duplicado] Link wa.me montado fora de src/lib/whatsapp.ts.", line.trim().slice(0, 140));
      }
    });
  }
}

/* ------------------------------------------------------------- 2) HTML final */

function decodeEntities(text) {
  return text
    .replace(/&nbsp;|&#160;|&#xA0;/gi, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));
}

const visibleText = (html) =>
  decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ");

const metaContent = (html, attr, value) => {
  const tag = html.match(new RegExp(`<meta[^>]+${attr}="${value}"[^>]*>`, "i"));
  const content = tag?.[0].match(/content="([^"]*)"/i);
  return content ? decodeEntities(content[1]) : "";
};

let htmlScanned = 0;
if (checkBuilt) {
  const appDir = join(root, ".next", "server", "app");
  const home = join(appDir, "index.html");

  if (!existsSync(home)) {
    report("error", ".next/server/app/index.html", "Build não encontrado. Rode `npm run build` antes de usar --built.");
  } else {
    for (const file of walk(appDir)) {
      if (extname(file) !== ".html") continue;
      htmlScanned += 1;
      const text = fold(visibleText(readFileSync(file, "utf8")));
      const rel = relative(root, file);
      for (const rule of rules) {
        const match = text.match(rule.re);
        if (match) {
          const at = match.index ?? 0;
          report(rule.level, rel, `[${rule.id}] ${rule.why}`, `…${text.slice(Math.max(0, at - 40), at + 60)}…`);
        }
      }
    }

    const html = readFileSync(home, "utf8");
    const title = decodeEntities(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "");
    const description = metaContent(html, "name", "description");
    const pageText = fold(`${title} ${description} ${visibleText(html)}`);

    // Frases-alvo de SEO
    for (const phrase of targetPhrases) {
      if (!pageText.includes(fold(phrase))) {
        report("error", "página inicial", `[seo-frase] Frase-alvo ausente do texto: "${phrase}".`);
      }
    }

    // Metadados essenciais
    const must = [
      ["<title>", title],
      ["meta description", description],
      ["link canonical", html.match(/<link[^>]+rel="canonical"[^>]*>/i)?.[0]],
      ["og:title", metaContent(html, "property", "og:title")],
      ["og:description", metaContent(html, "property", "og:description")],
      ["og:image", metaContent(html, "property", "og:image")],
      ["og:locale", metaContent(html, "property", "og:locale")],
      ["twitter:card", metaContent(html, "name", "twitter:card")],
      ['<html lang="pt-BR">', /<html[^>]+lang="pt-BR"/i.test(html) ? "ok" : ""],
    ];
    for (const [label, value] of must) {
      if (!value) report("error", "página inicial", `[metadados] Ausente: ${label}.`);
    }
    if (title.length > 70) report("warn", "página inicial", `[metadados] <title> com ${title.length} caracteres (ideal ≤ 70).`);
    if (description.length > 175) report("warn", "página inicial", `[metadados] Descrição com ${description.length} caracteres (ideal ≤ 160-175).`);

    const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
    if (h1Count !== 1) report("error", "página inicial", `[semântica] Esperado 1 <h1>, encontrados ${h1Count}.`);

    // Dados estruturados
    const blocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
    if (blocks.length === 0) {
      report("error", "página inicial", "[json-ld] Nenhum bloco de dados estruturados encontrado.");
    }
    for (const [, raw] of blocks) {
      try {
        const data = JSON.parse(decodeEntities(raw));
        const stack = [data];
        while (stack.length) {
          const node = stack.pop();
          if (node && typeof node === "object") {
            for (const key of Object.keys(node)) {
              if (forbiddenJsonLdKeys.includes(key)) {
                report("error", "json-ld", `[json-ld] Campo não permitido (dado inventado): ${key}.`);
              }
              if (key === "address" || key === "openingHours" || key === "openingHoursSpecification") {
                report("warn", "json-ld", `[json-ld] Campo "${key}" presente: confirme que o dado é real.`);
              }
              stack.push(node[key]);
            }
          }
        }
      } catch (error) {
        report("error", "json-ld", `[json-ld] JSON inválido: ${error.message}`);
      }
    }
  }
}

/* ---------------------------------------------------------------- resultado */

const errors = findings.filter((f) => f.level === "error");
const warnings = findings.filter((f) => f.level === "warn");

for (const item of [...errors, ...warnings]) {
  const tag = item.level === "error" ? "ERRO " : "AVISO";
  console.log(`${tag}  ${item.where}\n       ${item.message}${item.excerpt ? `\n       > ${item.excerpt}` : ""}`);
}

console.log(
  `\nConteúdo verificado: ${filesScanned} arquivos de código${checkBuilt ? ` e ${htmlScanned} página(s) HTML gerada(s)` : ""}.` +
    ` ${errors.length} erro(s), ${warnings.length} aviso(s).`,
);

if (errors.length > 0) {
  console.log("Corrija os erros acima antes de publicar.");
  process.exit(1);
}
console.log(checkBuilt ? "OK: conteúdo e metadados conferem." : "OK: nenhum conteúdo proibido no código-fonte.");
