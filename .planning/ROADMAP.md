# Roadmap: Viden Consulting — Site Institucional

## Overview

Este roadmap entrega o site institucional da Viden Consulting em 5 fases, partindo da fundacao tecnica ate o polimento final. Cada fase entrega uma capacidade verificavel: primeiro o esqueleto do projeto com Astro + Tailwind, depois a navegacao e hero que capturam atencao, seguido pelas secoes de conteudo principal (servicos, sobre, equipe), depois social proof e contato que convertem visitantes em leads, e finalmente responsividade, SEO e performance que garantem que o site funciona bem em qualquer dispositivo e e encontrado no Google.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Fundacao Tecnica** - Projeto Astro configurado com Tailwind, layout base, design tokens e estrutura de rotas
- [x] **Phase 2: Navegacao & Hero** - Header fixo, hero com proposta de valor e CTAs visiveis em cada secao
- [x] **Phase 3: Secoes de Conteudo** - Servicos, Sobre e Equipe com conteudo orientado ao cliente PME
- [ ] **Phase 4: Social Proof & Contato** - Logos de clientes, depoimentos, cases, formulario de contato e WhatsApp
- [ ] **Phase 5: Responsividade, SEO & Performance** - Design responsivo, meta tags, sitemap, Lighthouse > 90

## Phase Details

### Phase 1: Fundacao Tecnica
**Goal**: O projeto Astro esta funcional com layout base, design tokens da marca, estrutura de dados tipada e rotas configuradas — pronto para receber secoes de conteudo
**Depends on**: Nothing (first phase)
**Requirements**: TECH-01, TECH-02, TECH-06
**Success Criteria** (what must be TRUE):
  1. Visitante acessa localhost e ve uma pagina renderizada com layout base (header placeholder, slot de conteudo, footer placeholder)
  2. Rotas /servicos, /equipe e /contato existem e renderizam paginas distintas alem da home
  3. Design tokens da marca (cores, fontes, espacamento) estao definidos e aplicados via Tailwind
  4. Arquivos de dados tipados (services.ts, team.ts, clients.ts) existem com interfaces TypeScript e dados placeholder
**Plans**: 3 plans

Plans:
- [x] 01-01: Inicializacao do projeto Astro 5.x + Tailwind CSS v4
- [x] 01-02: BaseLayout, design tokens e estrutura de componentes
- [x] 01-03: Sistema de rotas e arquivos de dados tipados

### Phase 2: Navegacao & Hero
**Goal**: Visitante ve header profissional com navegacao e hero convincente que comunica o que a Viden faz e para quem em menos de 5 segundos
**Depends on**: Phase 1
**Requirements**: HERO-01, HERO-02, NAV-01, NAV-02
**Success Criteria** (what must be TRUE):
  1. Header fixo visivel durante scroll com logo, links de navegacao para cada secao e botao "Fale Conosco" destacado
  2. Hero exibe headline focada no problema do cliente PME e proposta de valor da Viden acima da dobra
  3. Numeros de impacto (placeholders editaveis) visiveis no hero transmitindo credibilidade
  4. Botao CTA visivel e acessivel em cada secao do site, levando a area de contato
**Plans**: 2 plans

Plans:
- [x] 02-01: Nav foundation: shared data, CTAButton, Header com mobile menu e scroll spy
- [x] 02-02: Hero com headline, metricas e CTA; CTAs em cada secao

### Phase 3: Secoes de Conteudo
**Goal**: Visitante entende os servicos oferecidos, conhece a historia da Viden e ve os perfis da equipe com credenciais que geram confianca
**Depends on**: Phase 2
**Requirements**: SERV-01, SERV-02, ABOUT-01, ABOUT-02, TEAM-01, TEAM-02
**Success Criteria** (what must be TRUE):
  1. Visitante ve 3 cards de servico (Consultoria, M&A, Treinamento) com descricao orientada a resultado e lista de sub-servicos
  2. Secao Sobre conta a historia e filosofia da Viden em tom profissional mas acessivel, sem jargao corporativo
  3. Perfil de cada socio visivel com foto (ou placeholder), nome, cargo, bio resumida e credenciais (KPMG, FGV, IBMEC, NYU)
  4. Todo o conteudo fala do problema do cliente antes de falar da Viden — linguagem orientada ao PME
**Plans**: 3 plans

Plans:
- [x] 03-01-PLAN.md — ServicosSection com cards hierarquicos, icones Lucide e accordion de sub-servicos
- [x] 03-02-PLAN.md — SobreSection + EquipeSection com about.ts, blocos narrativos e grid de perfis
- [x] 03-03-PLAN.md — Integracao das secoes no index.astro e animacoes fade-in via Intersection Observer

### Phase 4: Social Proof & Contato
**Goal**: Visitante ve provas de credibilidade (logos, depoimentos, cases) e tem multiplos caminhos para entrar em contato com a Viden
**Depends on**: Phase 3
**Requirements**: PROOF-01, PROOF-02, PROOF-03, CONTACT-01, CONTACT-02, CONTACT-03
**Success Criteria** (what must be TRUE):
  1. Barra de logos de clientes em grayscale visivel (com placeholders editaveis)
  2. 2-3 depoimentos de clientes exibidos (com placeholders editaveis)
  3. Grid de cases/transacoes realizadas visivel (anonimizado, com placeholders editaveis)
  4. Formulario de contato com campos nome, email, telefone, empresa e mensagem renderizado (layout only)
  5. Botao flutuante de WhatsApp visivel no canto inferior direito em todas as paginas
**Plans**: TBD

Plans:
- [ ] 04-01: Secao Social Proof (logos, depoimentos, cases)
- [ ] 04-02: Secao Contato com formulario e informacoes
- [ ] 04-03: Botao flutuante WhatsApp e Footer

### Phase 5: Responsividade, SEO & Performance
**Goal**: Site funciona perfeitamente em mobile/tablet/desktop, e encontravel no Google e atinge Lighthouse > 90 em todas as categorias
**Depends on**: Phase 4
**Requirements**: TECH-03, TECH-04, TECH-05
**Success Criteria** (what must be TRUE):
  1. Site renderiza corretamente e e navegavel em mobile (360px), tablet (768px) e desktop (1280px+)
  2. Meta tags, Open Graph e JSON-LD (Organization/LocalBusiness) presentes em todas as paginas
  3. Sitemap.xml gerado automaticamente com todas as rotas do site
  4. Lighthouse score > 90 em Performance, Accessibility, Best Practices e SEO
**Plans**: TBD

Plans:
- [ ] 05-01: Responsividade mobile e tablet
- [ ] 05-02: SEO (meta tags, Open Graph, JSON-LD, sitemap)
- [ ] 05-03: Otimizacao de performance e auditoria Lighthouse

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Fundacao Tecnica | 3/3 | ✓ Complete | 2026-02-16 |
| 2. Navegacao & Hero | 2/2 | ✓ Complete | 2026-02-16 |
| 3. Secoes de Conteudo | 3/3 | ✓ Complete | 2026-02-16 |
| 4. Social Proof & Contato | 0/3 | Not started | - |
| 5. Responsividade, SEO & Performance | 0/3 | Not started | - |
