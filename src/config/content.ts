import {
  BadgeCheck,
  Building2,
  Clock,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

/**
 * TEXTOS DAS SEÇÕES
 *
 * Convenção: trechos entre *asteriscos* são destacados em fonte serifada
 * itálica nos títulos. Ex.: "Frio na medida certa, feito por *quem entende*."
 *
 * Regras de conteúdo (do briefing): não inventar números, avaliações,
 * certificações, garantias, parcerias, endereço ou horários. Tudo o que está
 * abaixo parte de informações fornecidas pelo cliente.
 */

export interface Fact {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const hero = {
  eyebrow: "Refrigeração e climatização em Queimadas e Campina Grande — PB",
  title: "Frio na medida certa, feito por quem *entende do ofício*.",
  lead: "Instalação, manutenção e conserto de ar-condicionado, refrigeração comercial e industrial e câmaras frias — com mais de 12 anos de experiência e uma equipe de formação técnica.",
  ctaPrimary: "Solicitar orçamento",
  ctaSecondary: "Conhecer os serviços",
  chipLocation: "Queimadas · Campina Grande",
  chipEmergency: "Atendimento emergencial",
  facts: [
    {
      icon: BadgeCheck,
      title: "Mais de 12 anos",
      text: "de experiência no mercado",
    },
    {
      icon: GraduationCap,
      title: "Formação técnica",
      text: "em refrigeração, na equipe",
    },
    {
      icon: Building2,
      title: "Casa, comércio e empresa",
      text: "atendimento em domicílio",
    },
    {
      icon: Clock,
      title: "Emergências e sábados",
      text: "atendimento emergencial e aos sábados",
    },
  ] satisfies Fact[],
};

export const about = {
  eyebrow: "A Refrisolar",
  title: "Mais de 12 anos *fazendo o frio funcionar*, com técnica e de perto.",
  paragraphs: [
    "A Refrisolar é uma empresa paraibana de refrigeração e climatização. Atendemos residências, comércios e empresas, principalmente em Queimadas e Campina Grande, com mais de 12 anos de experiência no segmento.",
    "À frente da empresa está Carlos Renato Gomes Pereira, que trabalha ao lado de uma pequena equipe técnica. Ele e seu filho possuem formação técnica na área de refrigeração — uma base que orienta cada diagnóstico, cada instalação e cada manutenção.",
    "Por ser uma equipe enxuta, o atendimento é próximo e direto: você conta o que precisa, combina o melhor momento e recebe o serviço com o cuidado de quem conhece o ofício.",
  ],
  statement:
    "Conhecimento técnico, atendimento humano e compromisso com cada serviço entregue.",
  portraitCaption: {
    name: "Carlos Renato Gomes Pereira",
    role: "Responsável pela Refrisolar",
  },
  facts: [
    "Mais de 12 anos no mercado de refrigeração e climatização",
    "Responsável e filho com formação técnica na área",
    "Atendimento residencial, comercial e empresarial",
    "Empresa paraibana, com foco em Queimadas e Campina Grande",
  ],
};

export const servicesSection = {
  eyebrow: "Serviços",
  title: "Climatização e refrigeração, da instalação ao *reparo*.",
  lead: "Do ar-condicionado de casa à refrigeração comercial e industrial, a Refrisolar cuida de todas as etapas: instalação, manutenção, limpeza, conserto e a parte elétrica relacionada.",
  cardCta: "Pedir orçamento",
};

export const differentials = {
  eyebrow: "Diferenciais",
  title: "Experiência técnica que você percebe *no resultado*.",
  bigNumber: "12+",
  bigNumberCaption: "anos de experiência em refrigeração e climatização",
  items: [
    {
      title: "Formação técnica",
      text: "O responsável e seu filho possuem formação técnica na área de refrigeração, e isso orienta cada diagnóstico e cada instalação.",
    },
    {
      title: "Do residencial ao industrial",
      text: "De um ar-condicionado em casa a sistemas de refrigeração comercial e industrial: a mesma preocupação técnica em todos os atendimentos.",
    },
    {
      title: "Instalação, manutenção e reparo",
      text: "Um único parceiro para instalar, manter e consertar, com continuidade no atendimento ao longo do tempo.",
    },
    {
      title: "Atendimento em domicílio",
      text: "A equipe vai até o local, avalia o ambiente e executa o serviço onde o equipamento está.",
    },
    {
      title: "Emergências e agendamentos",
      text: "Para urgências, chame pelo WhatsApp. Para serviços programados, combinamos o melhor dia, inclusive aos sábados.",
    },
    {
      title: "Contato direto e objetivo",
      text: "Peça seu orçamento pelo WhatsApp, sem formulário e sem burocracia.",
    },
  ],
};

export const team = {
  eyebrow: "Equipe",
  title: "Uma equipe pequena, com *formação técnica* e atenção a cada detalhe.",
  text: "A Refrisolar trabalha com uma equipe técnica enxuta. Carlos Renato e seu filho possuem formação técnica na área de refrigeração, e cada serviço é conduzido com acompanhamento próximo, do primeiro contato à entrega.",
  qualifications: [
    {
      title: "Formação técnica",
      text: "Responsável e filho com formação técnica na área de refrigeração.",
    },
    {
      title: "Experiência prática",
      text: "Mais de 12 anos de trabalho com refrigeração e climatização.",
    },
    {
      title: "Atendimento próximo",
      text: "Equipe enxuta, com contato direto entre cliente e empresa.",
    },
  ],
  bannerCaption: "Equipe Refrisolar",
  /**
   * Certificações, cursos e treinamentos REAIS. Enquanto a lista estiver vazia,
   * o bloco não aparece no site. Exemplo de item:
   *   { title: "Curso de Refrigeração e Climatização", issuer: "Nome da instituição" }
   */
  credentials: [] as { title: string; issuer?: string }[],
};

export const gallery = {
  eyebrow: "Galeria",
  titleWithPhotos: "Trabalhos reais, feitos pela *nossa equipe*.",
  leadWithPhotos:
    "Alguns registros de instalações, manutenções e serviços executados pela Refrisolar.",
  titleEmpty: "Registros dos *nossos trabalhos*.",
  leadEmpty:
    "Fotografias reais de instalações, manutenções e serviços executados pela Refrisolar serão publicadas aqui.",
  emptyBadge: "Foto real em breve",
  allLabel: "Todos",
};

export const regionsSection = {
  eyebrow: "Regiões atendidas",
  title: "Queimadas, Campina Grande e *outras cidades* da Paraíba.",
  lead: "Atendimento prioritário em Queimadas e Campina Grande. Para outras localidades do estado, avaliamos os custos de deslocamento: é só consultar pelo WhatsApp.",
  checkerLabel: "Em qual cidade você está?",
  checkerPlaceholder: "Digite o nome da sua cidade",
  checkerCta: "Consultar atendimento",
  checkerNote: "Opcional: o botão funciona mesmo sem preencher.",
};

export const urgency = {
  eyebrow: "Atendimento",
  title: "Urgência ou serviço programado: *fale com a equipe*.",
  lead: "Atendimento em domicílio para residências, comércios e empresas, inclusive aos sábados.",
  emergency: {
    badge: "Atendimento emergencial",
    title: "Equipamento parado em um momento crítico?",
    text: "Chame a equipe pelo WhatsApp, descreva a situação e informe a cidade. Avaliamos o caso e orientamos o atendimento.",
    cta: "Chamar a equipe agora",
  },
  scheduling: {
    badge: "Agendamentos",
    title: "Prefere programar o serviço?",
    text: "Para instalações, manutenções preventivas e limpezas, combine o melhor dia e horário pelo WhatsApp. Também atendemos aos sábados.",
    cta: "Agendar um serviço",
  },
  tags: [
    "Atendimento em domicílio",
    "Aos sábados",
    "Residencial, comercial e empresarial",
  ],
  stepsTitle: "Como solicitar",
  steps: [
    {
      title: "Fale pelo WhatsApp",
      text: "Conte o serviço que precisa e a sua cidade. Se puder, envie fotos do equipamento ou do local.",
    },
    {
      title: "Orçamento e agendamento",
      text: "Alinhamos os detalhes, apresentamos o orçamento e combinamos o melhor dia para o atendimento.",
    },
    {
      title: "Atendimento no local",
      text: "A equipe vai até você e executa o serviço com cuidado técnico.",
    },
  ],
};

export const faq = {
  eyebrow: "Dúvidas frequentes",
  title: "Perguntas que *costumam surgir*.",
  items: [
    {
      question: "Quais cidades vocês atendem?",
      answer:
        "Atendemos principalmente Queimadas e Campina Grande, na Paraíba, com atendimento prioritário. Outras cidades do estado podem ser atendidas mediante avaliação dos custos de deslocamento: consulte pelo WhatsApp.",
    },
    {
      question: "Vocês atendem residências, comércios e empresas?",
      answer:
        "Sim. Atendemos clientes residenciais, comerciais e empresariais, em domicílio, com serviços de ar-condicionado, refrigeração comercial e industrial e câmaras frias.",
    },
    {
      question: "Como peço um orçamento?",
      answer:
        "Pelo WhatsApp, em qualquer botão do site. Informe o serviço desejado e a cidade; se possível, envie fotos do equipamento ou do local, o que ajuda a equipe a entender o caso.",
    },
    {
      question: "Vocês fazem atendimento de emergência?",
      answer:
        "Sim. Em caso de urgência, chame a equipe pelo WhatsApp e descreva o problema. Avaliamos a situação e orientamos o atendimento.",
    },
    {
      question: "Atendem aos sábados?",
      answer:
        "Sim, a Refrisolar atende aos sábados. Para combinar dia e horário, fale com a equipe pelo WhatsApp.",
    },
    {
      question: "Qual a diferença entre manutenção preventiva e corretiva?",
      answer:
        "A manutenção preventiva é programada: são revisões periódicas para reduzir o risco de falhas e preservar o desempenho do equipamento. A corretiva acontece quando o problema já surgiu e é preciso diagnosticar e reparar.",
    },
    {
      question: "Com que frequência devo fazer a limpeza do ar-condicionado?",
      answer:
        "Depende do tipo de aparelho, do tempo de uso e do ambiente. A equipe orienta a frequência mais adequada ao seu caso durante o atendimento.",
    },
  ],
};

export const finalCta = {
  title: "Vamos cuidar da refrigeração e da climatização do *seu espaço*?",
  lead: "Fale com a Refrisolar pelo WhatsApp e solicite o seu orçamento.",
  cta: "Solicitar orçamento pelo WhatsApp",
  note: "Atendimento em Queimadas, Campina Grande e região da Paraíba.",
};

export const footer = {
  about:
    "Refrigeração e climatização em Queimadas, Campina Grande e região da Paraíba. Mais de 12 anos de experiência, com atendimento residencial, comercial e empresarial.",
  navTitle: "Navegação",
  servicesTitle: "Serviços",
  contactTitle: "Contato",
  rights: "Todos os direitos reservados.",
};

/**
 * DEPOIMENTOS REAIS
 *
 * Enquanto a lista estiver vazia, a seção NÃO aparece no site. Só adicione
 * depoimentos autênticos, com autorização do cliente. Exemplo:
 *   { quote: "Texto do depoimento.", author: "Nome", detail: "Queimadas — PB" }
 */
export interface Testimonial {
  quote: string;
  author: string;
  detail?: string;
}

export const testimonials: Testimonial[] = [];

export const testimonialsSection = {
  eyebrow: "Depoimentos",
  title: "O que dizem *nossos clientes*.",
};
