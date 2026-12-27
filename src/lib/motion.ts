import type { CSSProperties } from "react";

/** Atraso de entrada (em passos de 90 ms) para animações do hero. */
export const stagger = (step: number): CSSProperties =>
  ({ "--d": step }) as CSSProperties;

/** Posição na sequência de revelação durante a rolagem. */
export const revealAt = (index: number): CSSProperties =>
  ({ "--i": index }) as CSSProperties;
