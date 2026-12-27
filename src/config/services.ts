import {
  AirVent,
  CalendarCheck,
  Cog,
  Droplets,
  Factory,
  Gauge,
  PlugZap,
  SprayCan,
  Store,
  ThermometerSnowflake,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * SERVIÇOS OFERECIDOS
 *
 * Para adicionar, remover ou reordenar um serviço, edite apenas esta lista.
 * A ordem aqui é a ordem exibida no site.
 *
 * Importante: a Refrisolar NÃO trabalha com manutenção de linha branca. Esses
 * serviços não devem aparecer em nenhuma seção do site (há um verificador
 * automático: `npm run check:content`).
 */

export type ServiceGroupId = "climatizacao" | "refrigeracao" | "eletrica";

export const serviceGroups: Record<ServiceGroupId, { label: string }> = {
  climatizacao: { label: "Ar-condicionado" },
  refrigeracao: { label: "Refrigeração" },
  eletrica: { label: "Elétrica" },
};

export interface Service {
  /** Identificador único (usado em chaves e links). */
  id: string;
  /** Título exibido no card. */
  title: string;
  /** Descrição objetiva exibida no card. */
  description: string;
  /**
   * Trecho usado na mensagem de WhatsApp:
   * "...gostaria de solicitar um orçamento para {quoteSubject}."
   */
  quoteSubject: string;
  group: ServiceGroupId;
  icon: LucideIcon;
  /** Card em destaque (maior e escuro). Use em, no máximo, um serviço. */
  featured?: boolean;
  /** Itens extras exibidos apenas no card em destaque. */
  highlights?: string[];
}

export const services: Service[] = [
  {
    id: "instalacao-ar-condicionado",
    title: "Instalação de ar-condicionado",
    description:
      "Instalação para residências, comércios e empresas, com atenção ao ponto elétrico, à drenagem e ao acabamento. Do posicionamento do aparelho à entrega funcionando, cada etapa é feita com cuidado técnico.",
    quoteSubject: "instalação de ar-condicionado",
    group: "climatizacao",
    icon: AirVent,
    featured: true,
    highlights: [
      "Residencial, comercial e empresarial",
      "Atendimento em domicílio",
      "Agendamento, inclusive aos sábados",
    ],
  },
  {
    id: "limpeza-higienizacao",
    title: "Limpeza e higienização",
    description:
      "Limpeza técnica e higienização do ar-condicionado para manter o ar mais limpo e o equipamento funcionando como deve.",
    quoteSubject: "limpeza e higienização de ar-condicionado",
    group: "climatizacao",
    icon: SprayCan,
  },
  {
    id: "manutencao-preventiva",
    title: "Manutenção preventiva",
    description:
      "Revisões programadas para reduzir o risco de falhas, preservar o desempenho e prolongar a vida útil do equipamento.",
    quoteSubject: "manutenção preventiva",
    group: "climatizacao",
    icon: CalendarCheck,
  },
  {
    id: "manutencao-corretiva",
    title: "Manutenção corretiva",
    description:
      "Diagnóstico e reparo quando o equipamento apresenta falhas, para devolver o funcionamento com segurança.",
    quoteSubject: "manutenção corretiva",
    group: "climatizacao",
    icon: Cog,
  },
  {
    id: "conserto-ar-condicionado",
    title: "Conserto de ar-condicionado",
    description:
      "O aparelho não gela, faz barulho ou não liga? Identificamos a causa do problema e fazemos o reparo.",
    quoteSubject: "conserto de ar-condicionado",
    group: "climatizacao",
    icon: Wrench,
  },
  {
    id: "carga-gas-refrigerante",
    title: "Carga de gás refrigerante",
    description:
      "Reposição de gás refrigerante com verificação do sistema, para o equipamento voltar a gelar com eficiência.",
    quoteSubject: "carga de gás refrigerante",
    group: "climatizacao",
    icon: Gauge,
  },
  {
    id: "vazamentos",
    title: "Detecção e correção de vazamentos",
    description:
      "Localização e correção de vazamentos no circuito de refrigeração, tratando a causa e não apenas o sintoma.",
    quoteSubject: "detecção e correção de vazamentos",
    group: "climatizacao",
    icon: Droplets,
  },
  {
    id: "instalacao-eletrica",
    title: "Instalação elétrica para refrigeração",
    description:
      "Instalação e adequação da parte elétrica necessária ao funcionamento seguro de equipamentos de refrigeração e climatização.",
    quoteSubject: "instalação elétrica relacionada à refrigeração",
    group: "eletrica",
    icon: PlugZap,
  },
  {
    id: "camaras-frias",
    title: "Câmaras frias",
    description:
      "Instalação e manutenção de câmaras frias para comércios e empresas que precisam conservar produtos em temperatura controlada.",
    quoteSubject: "instalação de câmara fria",
    group: "refrigeracao",
    icon: ThermometerSnowflake,
  },
  {
    id: "refrigeracao-comercial",
    title: "Refrigeração comercial",
    description:
      "Soluções em refrigeração para estabelecimentos comerciais, com instalação e manutenção que mantêm a operação funcionando.",
    quoteSubject: "refrigeração comercial",
    group: "refrigeracao",
    icon: Store,
  },
  {
    id: "refrigeracao-industrial",
    title: "Refrigeração industrial",
    description:
      "Atendimento técnico em sistemas de refrigeração para empresas e ambientes industriais, com planejamento e execução cuidadosos.",
    quoteSubject: "refrigeração industrial",
    group: "refrigeracao",
    icon: Factory,
  },
];
