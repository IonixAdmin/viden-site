# Phase 3: Secoes de Conteudo - Context

**Gathered:** 2026-02-16
**Status:** Ready for planning

<domain>
## Phase Boundary

Tres secoes visuais na pagina principal: Servicos, Sobre e Equipe. Apresentam o que a Viden faz, quem e a empresa e quem sao os socios. Conteudo ja existe nos data files (services.ts, team.ts). Esta fase implementa a apresentacao visual. Ordem na pagina: Servicos → Sobre → Equipe.

</domain>

<decisions>
## Implementation Decisions

### Layout dos cards de servico
- Layout com 1 card destacado (Consultoria) + 2 cards menores (M&A, Treinamento)
- Card destacado e maior mas sem badge ou indicador extra — tamanho comunica importancia
- Icones simples estilo linha (Heroicons/Lucide) para cada servico
- Sub-servicos (features) ocultos por padrao, expandem ao clicar (accordion)
- Card mostra: icone + titulo + descricao curta; clique revela lista de sub-servicos

### Secao Sobre: tom e estrutura
- Estrutura em blocos tematicos (ex: Quem Somos, Nossa Filosofia, Nossos Numeros) com titulos
- Sem imagem — conteudo textual puro com numeros de destaque
- Conceito "Boutique" abandonado — linguagem direta e pratica, sem o termo "boutique"
- Tom profissional mas acessivel, orientado ao PME

### Perfis da equipe
- Grid de 4 colunas (todos na mesma linha)
- Placeholder de foto: circulo com iniciais do socio em cor (ex: "RO" para Ricardo Oliveira)
- Credenciais exibidas como tags/badges (pill style) abaixo do perfil
- Bio completa oculta por padrao, expande ao clicar — card mostra nome, cargo e credenciais
- LinkedIn link opcional (presente no data file)

### Identidade visual entre secoes
- Fundos alternados: branco → cinza claro → branco (Servicos branco, Sobre cinza, Equipe branco)
- Animacoes de entrada sutis (fade-in ao scroll via Intersection Observer)
- Ordem fixa: Servicos → Sobre → Equipe

### Claude's Discretion
- Numeros de impacto na secao Sobre: decidir se complementam ou repetem o Hero
- Padrao de titulo de secao: titulo simples ou titulo + subtitulo
- Espacamento e tipografia entre secoes
- Design exato dos accordions (servicos e bio)
- Cores dos circulos de iniciais dos socios

</decisions>

<specifics>
## Specific Ideas

- Cards de servico com hierarquia visual clara: Consultoria maior, M&A e Treinamento como cards secundarios lado a lado abaixo
- Accordion nos cards e nas bios mantém a pagina limpa — usuario explora o que interessa
- Tags de credenciais devem transmitir peso institucional (KPMG, FGV, NYU) sem parecer curriculo

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-secoes-de-conteudo*
*Context gathered: 2026-02-16*
