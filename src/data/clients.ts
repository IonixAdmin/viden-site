export interface Client {
  id: string;
  name: string;
  industry: string;
  logo: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  quote: string;
  photo?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  metrics?: string[];
}

export const clients: Client[] = [
  {
    id: "cliente-1",
    name: "Empresa Alpha",
    industry: "Tecnologia",
    logo: "/images/clients/alpha.png",
  },
  {
    id: "cliente-2",
    name: "Grupo Beta",
    industry: "Industria",
    logo: "/images/clients/beta.png",
  },
  {
    id: "cliente-3",
    name: "Rede Gamma",
    industry: "Varejo",
    logo: "/images/clients/gamma.png",
  },
  {
    id: "cliente-4",
    name: "Holding Delta",
    industry: "Servicos Financeiros",
    logo: "/images/clients/delta.png",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "depoimento-1",
    clientName: "Carlos M.",
    clientRole: "CEO",
    company: "Empresa Alpha",
    quote:
      "A Viden nos ajudou a enxergar oportunidades que estavam escondidas nos nossos numeros. O diagnostico foi preciso e o plano de acao transformou nossos resultados.",
  },
  {
    id: "depoimento-2",
    clientName: "Ana R.",
    clientRole: "Diretora Financeira",
    company: "Grupo Beta",
    quote:
      "O processo de M&A conduzido pela Viden foi impecavel. Sentimos seguranca em cada etapa da negociacao.",
  },
  {
    id: "depoimento-3",
    clientName: "Roberto S.",
    clientRole: "Diretor de Operacoes",
    company: "Rede Gamma",
    quote:
      "O treinamento da Viden elevou o nivel da nossa equipe financeira. Hoje tomamos decisoes com muito mais confianca e embasamento.",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "case-1",
    title: "Reestruturacao financeira para crescimento",
    client: "Empresa de tecnologia - medio porte",
    industry: "Tecnologia",
    challenge:
      "Empresa com faturamento estagnado e margens em queda precisava reestruturar suas financas para retomar o crescimento.",
    solution:
      "Diagnostico financeiro completo, redesenho de processos e implementacao de KPIs estrategicos.",
    result:
      "Retomada do crescimento com melhoria significativa nas margens operacionais.",
    metrics: [
      "Aumento de 35% na margem EBITDA",
      "Reducao de 20% nos custos operacionais",
      "Crescimento de 45% no faturamento em 18 meses",
    ],
  },
  {
    id: "case-2",
    title: "Assessoria em aquisicao estrategica",
    client: "Grupo industrial - medio porte",
    industry: "Industria",
    challenge:
      "Grupo buscava expandir sua atuacao por meio de aquisicoes, mas nao tinha experiencia em processos de M&A.",
    solution:
      "Assessoria completa de buy-side, incluindo identificacao de alvos, due diligence e negociacao.",
    result:
      "Aquisicao concluida com sucesso, gerando sinergias operacionais e expansao de mercado.",
    metrics: [
      "Transacao concluida em 6 meses",
      "Sinergias de R$15M identificadas",
      "Expansao para 3 novos mercados",
    ],
  },
];
