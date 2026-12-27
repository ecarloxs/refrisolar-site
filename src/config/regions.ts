/**
 * REGIÕES ATENDIDAS
 *
 * - `priority`: cidades com atendimento prioritário.
 * - `others`: demais localidades da Paraíba, atendidas mediante avaliação dos
 *   custos de deslocamento.
 *
 * Os textos de cada cidade também ajudam o SEO local. Mantenha-os naturais.
 */

export interface PriorityRegion {
  id: string;
  name: string;
  state: string;
  tag: string;
  description: string;
}

export const priorityRegions: PriorityRegion[] = [
  {
    id: "queimadas",
    name: "Queimadas",
    state: "PB",
    tag: "Atendimento prioritário",
    description:
      "Refrigeração em Queimadas-PB: instalação de ar-condicionado em Queimadas, manutenção, limpeza e conserto para residências, comércios e empresas.",
  },
  {
    id: "campina-grande",
    name: "Campina Grande",
    state: "PB",
    tag: "Atendimento prioritário",
    description:
      "Climatização em Campina Grande: manutenção de ar-condicionado em Campina Grande, instalação, limpeza e refrigeração, além de câmaras frias, para casas, comércios e empresas.",
  },
];

export const otherRegions = {
  name: "Outras cidades da Paraíba",
  tag: "Mediante avaliação de deslocamento",
  description:
    "Refrigeração comercial na Paraíba e demais serviços podem ser realizados em outras localidades do estado. Avaliamos os custos de deslocamento caso a caso: consulte pelo WhatsApp.",
};
