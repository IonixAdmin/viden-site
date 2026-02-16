export interface AboutBlock {
  id: string;
  title: string;
  content: string;
}

export const about: AboutBlock[] = [
  {
    id: "quem-somos",
    title: "Quem Somos",
    content:
      "Empresas em crescimento enfrentam desafios financeiros e estrategicos que exigem experiencia especializada, mas raramente tem acesso a profissionais com vivencia em grandes instituicoes. A Viden nasceu para preencher essa lacuna — reunimos socios com trajetorias em organizacoes como KPMG, Banco SAFRA e FGV para entregar solucoes de alto nivel a empresas de medio porte, com a proximidade e o comprometimento que so uma equipe dedicada oferece.",
  },
  {
    id: "nossa-abordagem",
    title: "Nossa Abordagem",
    content:
      "Nao vendemos relatorios que acumulam poeira. Cada projeto comeca com um diagnostico profundo da realidade do seu negocio e termina com um plano de acao implementavel, acompanhado de perto pela nossa equipe. Trabalhamos lado a lado com nossos clientes, combinando rigor analitico com pragmatismo para gerar resultados que aparecem no balanco.",
  },
];
