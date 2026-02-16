export interface HeroMetric {
  id: string;
  value: string;
  label: string;
}

export const heroMetrics: HeroMetric[] = [
  { id: "transacoes", value: "R$3bi+", label: "em transacoes assessoradas" },
  { id: "clientes", value: "200+", label: "clientes atendidos" },
  { id: "experiencia", value: "25+", label: "anos de experiencia" },
];
