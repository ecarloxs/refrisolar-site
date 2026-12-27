import type { ReactNode } from "react";

/**
 * Impede que palavras com hífen ("ar-condicionado") quebrem no meio em títulos
 * e rótulos curtos, o que deixava linhas como "ar-" / "condicionado".
 *
 * O texto continua o mesmo para leitores de tela, copiar/colar e buscadores:
 * só muda a regra de quebra de linha.
 */
export function keepHyphenated(text: string): ReactNode[] {
  return text.split(/(\s+)/).map((part, index) =>
    part.includes("-") ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
