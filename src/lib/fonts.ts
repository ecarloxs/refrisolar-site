import localFont from "next/font/local";

/**
 * Fontes hospedadas no próprio projeto (sem requisições a terceiros).
 *
 * - Archivo (variável): títulos e textos. Os eixos foram limitados ao que o
 *   design usa (peso 400–800, largura 100–125%) para reduzir o peso do arquivo.
 * - Instrument Serif Itálico: usado com parcimônia, apenas nos destaques dos títulos.
 *
 * Licenças: SIL Open Font License (ver `src/assets/fonts/LICENSE-*.txt`).
 */
export const archivo = localFont({
  src: "../assets/fonts/Archivo-Variable.woff2",
  weight: "400 800",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  fallback: [
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
  adjustFontFallback: "Arial",
});

export const instrumentSerif = localFont({
  src: "../assets/fonts/InstrumentSerif-Italic.woff2",
  weight: "400",
  style: "italic",
  display: "swap",
  variable: "--font-instrument",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});
