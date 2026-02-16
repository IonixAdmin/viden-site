export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "consultoria",
    title: "Consultoria Empresarial",
    slug: "consultoria",
    shortDescription:
      "Identificamos gargalos e construimos solucoes para o crescimento da sua empresa.",
    description:
      "Analisamos a fundo a operacao, financas e estrategia do seu negocio para identificar oportunidades de melhoria e construir um plano de acao concreto. Nosso objetivo e transformar desafios em resultados mensuraveis.",
    icon: "chart-bar",
    features: [
      "Diagnostico financeiro e operacional",
      "Planejamento estrategico",
      "Reestruturacao de processos",
      "Gestao de performance e KPIs",
      "Valuation e modelagem financeira",
    ],
  },
  {
    id: "ma",
    title: "Fusoes e Aquisicoes (M&A)",
    slug: "fusoes-e-aquisicoes",
    shortDescription:
      "Assessoramos transacoes de compra e venda com seguranca e experiencia.",
    description:
      "Conduzimos todo o processo de M&A, desde a identificacao de oportunidades ate o fechamento da transacao. Com mais de R$3 bilhoes em transacoes assessoradas, trazemos seguranca e experiencia para cada negociacao.",
    icon: "handshake",
    features: [
      "Buy-side e sell-side advisory",
      "Due diligence financeira",
      "Estruturacao de transacoes",
      "Negociacao e fechamento",
      "Integracao pos-aquisicao",
    ],
  },
  {
    id: "treinamento",
    title: "Treinamento Corporativo",
    slug: "treinamento",
    shortDescription:
      "Capacitamos sua equipe com programas sob medida em financas e gestao.",
    description:
      "Desenvolvemos programas de treinamento customizados para capacitar equipes em financas corporativas, gestao empresarial e lideranca. Nossos instrutores combinam experiencia academica com vivencia pratica de mercado.",
    icon: "academic-cap",
    features: [
      "Financas corporativas para nao-financeiros",
      "Gestao de projetos e processos",
      "Lideranca e gestao de equipes",
      "Analise de investimentos",
      "Programas in-company sob medida",
    ],
  },
];
