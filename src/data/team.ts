export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  photo: string;
  linkedin?: string;
}

export const team: TeamMember[] = [
  {
    id: "ricardo-oliveira",
    name: "Ricardo Oliveira",
    role: "Socio-Fundador",
    bio: "Profissional com solida experiencia em auditoria e financas corporativas, tendo atuado em grandes instituicoes como KPMG (Audit e Corporate Finance), Banco Espirito Santo, MODEC Oil & Gas e Portugal Telecom. Lidera projetos de consultoria e reestruturacao com foco em resultados concretos para PMEs.",
    credentials: [
      "KPMG Audit & Corporate Finance",
      "Banco Espirito Santo",
      "MODEC Oil & Gas",
      "Portugal Telecom",
    ],
    photo: "/images/team/ricardo-oliveira.jpg",
  },
  {
    id: "marcelo-bessa",
    name: "Marcelo Bessa",
    role: "Socio",
    bio: "Mais de 25 anos de experiencia no mercado financeiro, com participacao em transacoes de M&A que somam mais de R$3 bilhoes. Atuou no Ministerio da Fazenda e no Banco SAFRA, alem de carreira academica como professor na FGV, IBMEC e NYU.",
    credentials: [
      "25+ anos no mercado financeiro",
      "R$3bi+ em transacoes de M&A",
      "Ministerio da Fazenda",
      "Banco SAFRA",
      "Professor na FGV, IBMEC e NYU",
    ],
    photo: "/images/team/marcelo-bessa.jpg",
  },
  {
    id: "rogerio-oliveira",
    name: "Rogerio Oliveira",
    role: "Socio",
    bio: "Experiencia em corporate finance e investment banking, tendo passado por KPMG Corporate Finance, Sumitomo Mitsui Banking Corporation e Swicorp. Formacao academica pelo IBMEC e UFRJ, com especializacao em estruturacao de transacoes e assessoria financeira.",
    credentials: [
      "KPMG Corporate Finance",
      "Sumitomo Mitsui Banking Corporation",
      "Swicorp",
      "IBMEC",
      "UFRJ",
    ],
    photo: "/images/team/rogerio-oliveira.jpg",
  },
  {
    id: "tercio-rangel",
    name: "Tercio Rangel",
    role: "Socio",
    bio: "Ampla experiencia em gestao operacional e treinamento corporativo, com passagens por Xerox, DHL Express e Grupo Ibmec. Professor no Insper e certificado Six Sigma Green Belt, combina visao estrategica com excelencia operacional.",
    credentials: [
      "Xerox",
      "DHL Express",
      "Grupo Ibmec",
      "Professor no Insper",
      "Six Sigma Green Belt",
    ],
    photo: "/images/team/tercio-rangel.jpg",
  },
];
