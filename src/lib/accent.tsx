import { Fragment, type ReactNode } from "react";

/**
 * Converte "texto *destaque* texto" em nós React, com o trecho entre
 * asteriscos em fonte serifada itálica (classe `.accent`).
 */
export function renderAccent(text: string): ReactNode {
  return text.split("*").map((part, index) =>
    index % 2 === 1 ? (
      <em key={index} className="accent">
        {part}
      </em>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/** Remove a marcação de destaque (útil em atributos e metadados). */
export function stripAccent(text: string): string {
  return text.replace(/\*/g, "");
}
