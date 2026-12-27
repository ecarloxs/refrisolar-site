/**
 * DADOS COMERCIAIS DA REFRISOLAR
 *
 * Tudo o que descreve a empresa fica aqui. Campos com `null` ainda não foram
 * informados pelo cliente: nada é exibido no site (nem nos dados estruturados
 * de SEO) enquanto estiverem vazios. Basta preencher para que passem a aparecer.
 */

export interface BusinessAddress {
  street: string;
  number?: string;
  district?: string;
  city: string;
  state: string; // sigla, ex.: "PB"
  postalCode?: string;
}

export interface BusinessConfig {
  /** Nome comercial exibido em todo o site. */
  name: string;
  /** Segmento, usado em subtítulos e metadados. */
  segment: string;
  /** Anos de experiência informados pelo cliente ("mais de 12 anos"). */
  yearsOfExperience: number;
  /** Responsável pela empresa. */
  owner: {
    name: string;
    role: string;
  };
  /** Resumo da área de atuação principal. */
  areaSummary: string;

  // ---- Campos preparados para preenchimento futuro --------------------------
  /** Razão social. Ex.: "Refrisolar Refrigeração Ltda". */
  legalName: string | null;
  /** CNPJ. Ex.: "00.000.000/0001-00". */
  cnpj: string | null;
  /** Endereço físico. Só aparece no rodapé e no SEO quando preenchido. */
  address: BusinessAddress | null;
  /** Horário de funcionamento em texto livre. Ex.: "Seg a sex, 8h às 18h". */
  openingHours: string | null;
}

export const business: BusinessConfig = {
  name: "Refrisolar",
  segment: "Refrigeração e Climatização",
  yearsOfExperience: 12,
  owner: {
    name: "Carlos Renato Gomes Pereira",
    role: "Responsável pela Refrisolar",
  },
  areaSummary: "Queimadas e Campina Grande, Paraíba",

  legalName: null,
  cnpj: null,
  address: null,
  openingHours: null,
};
