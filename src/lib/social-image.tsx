import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

import { business } from "@/config/business";
import { contact } from "@/config/contact";
import { getLogo, getSymbol, type BrandAsset } from "@/lib/brand";

/**
 * Imagens geradas no build: cartão de compartilhamento (Open Graph / Twitter)
 * e ícones do site. Usam o logotipo e o símbolo originais quando existem em
 * `public/brand/`; sem eles, aplicam a solução provisória em texto.
 *
 * Limite do ImageResponse: 500 KB no total — por isso o logotipo é reduzido
 * com `sharp` antes de ser embutido.
 */

const FONT_DIR = path.join(process.cwd(), "src", "assets", "fonts", "og");

const NAVY_950 = "#061a33";
const NAVY_700 = "#164b85";
const AQUA_700 = "#05697d";
const CYAN = "#20b8c3";
const ICE = "#f5f7f9";
const MUTED = "#4a5f78";

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  ) as ArrayBuffer;
}

async function loadFonts() {
  const [bold, medium, serif] = await Promise.all([
    fs.readFile(path.join(FONT_DIR, "Archivo-700.woff")),
    fs.readFile(path.join(FONT_DIR, "Archivo-500.woff")),
    fs.readFile(path.join(FONT_DIR, "InstrumentSerif-Italic.woff")),
  ]);

  return [
    { name: "Archivo", data: toArrayBuffer(bold), weight: 700 as const, style: "normal" as const },
    { name: "Archivo", data: toArrayBuffer(medium), weight: 500 as const, style: "normal" as const },
    { name: "Instrument Serif", data: toArrayBuffer(serif), weight: 400 as const, style: "italic" as const },
  ];
}

interface RasterAsset {
  uri: string;
  width: number;
  height: number;
}

/** Converte o arquivo de marca para PNG reduzido (data URI), mantendo a proporção. */
async function rasterize(
  asset: BrandAsset,
  box: { width: number; height: number },
): Promise<RasterAsset | null> {
  try {
    const { data, info } = await sharp(asset.filePath, { density: 300 })
      .resize({
        width: box.width,
        height: box.height,
        fit: "inside",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png({ compressionLevel: 9 })
      .toBuffer({ resolveWithObject: true });

    return {
      uri: `data:image/png;base64,${data.toString("base64")}`,
      width: info.width,
      height: info.height,
    };
  } catch {
    return null;
  }
}

function Wordmark({ scale = 1 }: { scale?: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          display: "flex",
          fontSize: 46 * scale,
          fontWeight: 700,
          color: NAVY_700,
          letterSpacing: 2 * scale,
        }}
      >
        REFRISOLAR
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 6 * scale,
          fontSize: 15 * scale,
          fontWeight: 700,
          color: AQUA_700,
          letterSpacing: 4 * scale,
        }}
      >
        REFRIGERAÇÃO E CLIMATIZAÇÃO
      </div>
    </div>
  );
}

export const socialImageSize = { width: 1200, height: 630 };

/** Cartão de compartilhamento 1200×630 (Open Graph e Twitter). */
export async function renderSocialImage(): Promise<ImageResponse> {
  const [fonts, logoAsset] = await Promise.all([loadFonts(), Promise.resolve(getLogo())]);
  // O cartão costuma ser exibido bem pequeno (miniatura do WhatsApp): o logotipo
  // ocupa até 600×160 px para continuar legível. Rasterizado em 2x.
  const logo = logoAsset
    ? await rasterize(logoAsset, { width: 1200, height: 320 })
    : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          background: ICE,
          padding: "64px 72px 72px 72px",
          fontFamily: "Archivo",
        }}
      >
        <svg
          width="680"
          height="680"
          viewBox="0 0 680 680"
          style={{ position: "absolute", right: -170, top: -20 }}
        >
          <g fill="none" stroke={NAVY_700}>
            <circle cx="340" cy="340" r="100" strokeOpacity="0.14" />
            <circle cx="340" cy="340" r="170" strokeOpacity="0.1" />
            <circle cx="340" cy="340" r="240" strokeOpacity="0.07" />
            <circle cx="340" cy="340" r="320" strokeOpacity="0.05" />
          </g>
        </svg>

        <div style={{ display: "flex", alignItems: "center", height: logo ? 160 : 100 }}>
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo.uri} width={logo.width / 2} height={logo.height / 2} alt="" />
          ) : (
            <Wordmark />
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: NAVY_950,
            }}
          >
            Refrigeração e climatização
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              marginTop: 6,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: NAVY_950,
            }}
          >
            <span>em&nbsp;</span>
            <span
              style={{
                fontFamily: "Instrument Serif",
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: 78,
                color: AQUA_700,
                letterSpacing: -1,
              }}
            >
              Queimadas e Campina Grande
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1.35,
              color: MUTED,
            }}
          >
            <div style={{ display: "flex" }}>
              Mais de {business.yearsOfExperience} anos de experiência
            </div>
            <div style={{ display: "flex" }}>Orçamento pelo WhatsApp</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "16px 28px",
              borderRadius: 16,
              background: NAVY_700,
              color: "#ffffff",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: -0.5,
            }}
          >
            {contact.whatsapp.display}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 14,
            display: "flex",
          }}
        >
          <div style={{ display: "flex", flex: 7, background: NAVY_700 }} />
          <div style={{ display: "flex", flex: 3, background: CYAN }} />
        </div>
      </div>
    ),
    { ...socialImageSize, fonts },
  );
}

/**
 * Ícone do site. Usa o símbolo original (`public/brand/simbolo.*`) quando existe;
 * caso contrário, um monograma provisório simples em texto.
 */
export async function renderIcon(
  pixels: number,
  options: { padded?: boolean } = {},
): Promise<ImageResponse> {
  const symbolAsset = getSymbol();
  const inner = options.padded ? Math.round(pixels * 0.74) : pixels;
  const symbol = symbolAsset
    ? await rasterize(symbolAsset, { width: inner * 2, height: inner * 2 })
    : null;

  if (symbol) {
    const scale = inner / Math.max(symbol.width, symbol.height);
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: options.padded ? ICE : "transparent",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={symbol.uri}
            width={Math.round(symbol.width * scale)}
            height={Math.round(symbol.height * scale)}
            alt=""
          />
        </div>
      ),
      { width: pixels, height: pixels },
    );
  }

  const fonts = await loadFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: NAVY_700,
          color: "#ffffff",
          fontFamily: "Archivo",
          fontWeight: 700,
          fontSize: Math.round(pixels * 0.68),
          borderRadius: options.padded ? 0 : Math.round(pixels * 0.22),
        }}
      >
        R
      </div>
    ),
    { width: pixels, height: pixels, fonts },
  );
}
