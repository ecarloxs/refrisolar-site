/**
 * INFORMAÇÕES DE CONTATO E MENSAGENS DE WHATSAPP
 *
 * O WhatsApp é o principal canal de conversão do site: todos os botões de
 * orçamento e contato usam estes dados (via `src/lib/whatsapp.ts`).
 */

export interface ContactConfig {
  whatsapp: {
    /** Número completo com DDI + DDD, somente dígitos. */
    number: string;
    /** Formato de exibição. */
    display: string;
  };
  instagram: {
    /** URL do perfil. Deixe vazio até o perfil existir; ao preencher, ele aparece no rodapé. */
    url: string;
    /** Usuário com @. Ex.: "@refrisolar". */
    handle: string;
  };
  /** E-mail opcional. Vazio = não exibe. */
  email: string;
}

export const contact: ContactConfig = {
  whatsapp: {
    number: "5583999176289",
    display: "(83) 99917-6289",
  },
  instagram: {
    url: "",
    handle: "",
  },
  email: "",
};

const intro = "Olá! Conheci a Refrisolar pelo site";

/** Mensagens pré-preenchidas, contextualizadas por local do site. */
export const whatsappMessages = {
  /** Orçamento genérico (cabeçalho, hero, chamada final, rodapé). */
  quote: `${intro} e gostaria de solicitar um orçamento.`,
  /** Botão flutuante. */
  floating: `${intro} e gostaria de falar com a equipe.`,
  /** Atendimento emergencial. */
  emergency: `${intro} e preciso de um atendimento emergencial.`,
  /** Agendamentos. */
  scheduling: `${intro} e gostaria de agendar um serviço.`,
  /** Consulta de atendimento em outra cidade (campo vazio). */
  regionGeneric: `${intro} e gostaria de saber se vocês atendem a minha cidade.`,
  /** Consulta de atendimento em uma cidade específica. */
  region: (city: string) =>
    `${intro}. Moro em ${city} e gostaria de saber se vocês atendem a minha região.`,
  /** Orçamento de um serviço específico. */
  service: (subject: string) =>
    `${intro} e gostaria de solicitar um orçamento para ${subject}.`,
  /** Orçamento em uma cidade prioritária. */
  city: (name: string) =>
    `${intro} e gostaria de solicitar um orçamento em ${name}.`,
} as const;
