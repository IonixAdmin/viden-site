# Requirements: Viden Consulting — Site Institucional

**Defined:** 2026-02-16
**Core Value:** PMEs devem entender em segundos o que a Viden faz e sentir confianca suficiente para entrar em contato.

## v1 Requirements

### Hero & Navegacao

- [x] **HERO-01**: Visitante ve headline focada no problema do cliente PME e proposta de valor da Viden acima da dobra
- [x] **HERO-02**: Visitante ve numeros de impacto com placeholders editaveis (metricas reais adicionadas depois)
- [x] **NAV-01**: Header fixo com logo, links de navegacao e botao CTA "Fale Conosco"
- [x] **NAV-02**: CTA visivel e acessivel em cada secao do site

### Servicos

- [x] **SERV-01**: Visitante ve 3 cards de servico (Consultoria, M&A, Treinamento) com descricao orientada a resultado
- [x] **SERV-02**: Cada card lista os sub-servicos oferecidos de forma clara

### Sobre

- [x] **ABOUT-01**: Secao conta a historia e filosofia da Viden de forma humana e acessivel
- [x] **ABOUT-02**: Tom profissional mas acessivel — sem jargao corporativo pesado

### Equipe

- [x] **TEAM-01**: Perfil de cada socio com foto (ou placeholder), nome, cargo e bio resumida
- [x] **TEAM-02**: Credenciais e background profissional visiveis (KPMG, FGV, IBMEC, NYU etc.)

### Social Proof

- [ ] **PROOF-01**: Barra de logos de clientes em grayscale (placeholders se necessario)
- [ ] **PROOF-02**: 2-3 depoimentos de clientes (placeholders editaveis)
- [ ] **PROOF-03**: Grid de cases/transacoes realizadas (anonimizado, placeholders editaveis)

### Contato

- [ ] **CONTACT-01**: Formulario de contato com campos: nome, email, telefone, empresa, mensagem (layout only)
- [ ] **CONTACT-02**: Botao flutuante de WhatsApp no canto inferior direito
- [ ] **CONTACT-03**: Endereco, telefone e informacoes de localizacao visiveis

### Tecnico

- [ ] **TECH-01**: Site construido com Astro 5.x + Tailwind CSS v4
- [ ] **TECH-02**: Routing hibrido — home com scroll + URLs individuais (/servicos, /equipe etc.)
- [ ] **TECH-03**: Design responsivo (mobile, tablet, desktop)
- [ ] **TECH-04**: Performance Lighthouse > 90 em todas as categorias
- [ ] **TECH-05**: SEO basico (meta tags, Open Graph, sitemap, JSON-LD)
- [ ] **TECH-06**: HTTPS via hosting (Vercel/Netlify)

## v2 Requirements

### Conteudo & Growth

- **CONTENT-01**: Secao Insights/Blog com 5+ artigos atemporais sobre financas para PMEs
- **CONTENT-02**: Paginas dedicadas por servico (/consultoria, /m-and-a, /treinamento)
- **CONTENT-03**: Backend real do formulario de contato (envio de email)

### Analytics

- **ANALYTICS-01**: Google Analytics / Tag Manager integrado
- **ANALYTICS-02**: Tracking de conversao (cliques em CTA, submits de formulario)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Chat ao vivo / Chatbot | Impraticavel para equipe de 4 socios. WhatsApp e mais adequado. |
| Area do cliente / Portal | Complexidade desproporcional. Usar Google Drive/Dropbox para documentos. |
| Calculadoras financeiras | Podem desvalorizar o servico profissional de valuation. |
| Multi-idioma (PT + EN) | Publico-alvo e PME no Brasil. Ingles so se houver demanda real. |
| Tabela de precos | Consultoria e servico customizado. Precificacao na reuniao. |
| Newsletter / Email marketing | Overkill para lancamento. Pode vir depois com base e conteudo. |
| Animacoes pesadas / Parallax | Prejudica performance, distrai do conteudo. Minimalismo > efeitos. |
| Blog com cadencia fixa | Blog abandonado e pior que nao ter blog. So quando tiver conteudo. |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| HERO-01 | Phase 2 | Complete |
| HERO-02 | Phase 2 | Complete |
| NAV-01 | Phase 2 | Complete |
| NAV-02 | Phase 2 | Complete |
| SERV-01 | Phase 3 | Complete |
| SERV-02 | Phase 3 | Complete |
| ABOUT-01 | Phase 3 | Complete |
| ABOUT-02 | Phase 3 | Complete |
| TEAM-01 | Phase 3 | Complete |
| TEAM-02 | Phase 3 | Complete |
| PROOF-01 | Phase 4 | Pending |
| PROOF-02 | Phase 4 | Pending |
| PROOF-03 | Phase 4 | Pending |
| CONTACT-01 | Phase 4 | Pending |
| CONTACT-02 | Phase 4 | Pending |
| CONTACT-03 | Phase 4 | Pending |
| TECH-01 | Phase 1 | Complete |
| TECH-02 | Phase 1 | Complete |
| TECH-03 | Phase 5 | Pending |
| TECH-04 | Phase 5 | Pending |
| TECH-05 | Phase 5 | Pending |
| TECH-06 | Phase 1 | Complete |

**Coverage:**
- v1 requirements: 22 total
- Mapped to phases: 22
- Unmapped: 0

---
*Requirements defined: 2026-02-16*
*Last updated: 2026-02-16 after Phase 3 completion*
