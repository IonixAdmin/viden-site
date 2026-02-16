# Feature Research

**Domain:** Site institucional para consultoria financeira boutique (M&A, consultoria operacional/financeira, treinamento) focada em PMEs no Brasil
**Researched:** 2026-02-16
**Confidence:** MEDIUM (based on multiple web sources cross-referenced; no single authoritative source for this exact niche)

## Feature Landscape

### Table Stakes (Users Expect These)

Features visitors assume exist. Missing any of these and the site feels amateur or incomplete -- prospects leave and contact a competitor.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Hero section com proposta de valor clara | Visitante decide em 5 segundos se continua no site. Precisa comunicar "o que fazemos" e "para quem" acima da dobra | LOW | Evitar taglines abstratas. Ser direto: "Consultoria financeira e M&A para empresas em crescimento" |
| Pagina de Servicos com outcomes claros | Prospects querem entender exatamente o que a firma faz e que resultado entrega. Servicos vagos = desconfianca | MEDIUM | 3 servicos principais (Consultoria, M&A, Treinamento) cada um com problema que resolve e resultado que entrega |
| Pagina Sobre / Quem Somos | Consultoria e servico de confianca -- clientes contratam pessoas, nao empresas. Historia e valores da firma sao essenciais | LOW | Contar a historia da Viden de forma humana, nao corporativa demais |
| Perfis da Equipe com credenciais | 88% das pessoas pesquisam profissionais antes de contratar. Background dos 4 socios (KPMG, bancos, FGV, IBMEC, NYU) e o maior ativo de credibilidade | MEDIUM | Foto profissional, nome, cargo, background resumido, formacao. LinkedIn opcional |
| Formulario de Contato funcional | Unico canal de conversao do site. Sem formulario = sem leads | LOW | Nome, email, telefone, empresa, mensagem. Layout only por agora (sem backend), mas precisa estar visivel e acessivel |
| CTA (Call to Action) visivel em todas as paginas | Toda pagina precisa de um caminho claro para contato. Visitante nunca deve se perguntar "e agora, como falo com eles?" | LOW | Botao "Fale Conosco" ou "Agende uma Conversa" fixo no header e repetido em cada secao |
| Design responsivo (mobile-first) | Mais de 50% do trafego web vem de mobile. Site quebrado no celular = perda imediata de credibilidade | MEDIUM | Testar em dispositivos reais. Nao so redimensionar -- repensar hierarquia para tela pequena |
| Performance e carregamento rapido | Sites lentos (>3s) perdem 53% dos visitantes. Especialmente critico em mobile no Brasil com conexoes variaveis | MEDIUM | Otimizar imagens, lazy loading, minimizar JS. Lighthouse score > 90 |
| HTTPS e seguranca basica | Navegadores modernos alertam sobre sites sem HTTPS. Essencial para credibilidade em servicos financeiros | LOW | SSL via hosting (Vercel/Netlify incluem automaticamente) |
| SEO basico (meta tags, Open Graph) | Site precisa aparecer quando alguem busca "consultoria financeira [cidade]" ou o nome da empresa | LOW | Title tags, meta descriptions, OG tags para compartilhamento em redes sociais |

### Differentiators (Competitive Advantage)

Features that most boutique consulting firms in Brazil do NOT have well. These separate Viden from the sea of generic consulting sites.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Secao de Cases / Transacoes realizadas | Em M&A, historico de deals e o que vende. "Assessoramos X transacoes totalizando R$ Y" gera confianca imediata. 83% dos prospects pesquisam resultados antes de contratar | MEDIUM | Pode comecar anonimizado: "Empresa do setor X, faturamento Y, resultado Z". Nao precisa ser case study completo -- um grid de transacoes ja diferencia |
| Conteudo / Insights (blog ou artigos) | Thought leadership posiciona a firma como autoridade. Gera trafego organico via SEO. Firmas com conteudo recebem 6x mais leads | HIGH | Nao lancar vazio. Ter 3-5 artigos antes de publicar. Pode ser simples: artigos curtos sobre temas relevantes para PMEs |
| Depoimentos de clientes | 88% confiam em depoimentos tanto quanto recomendacoes pessoais. Aumenta conversao em 30%+ | LOW | Comecar com 2-3 depoimentos reais. Texto com nome e empresa. Video e melhor mas texto ja funciona |
| Numeros de impacto / metricas | "+X empresas assessoradas", "R$ Xbi em transacoes", "+Y anos de experiencia combinada" -- numeros concretos constroem credibilidade mais rapido que texto | LOW | Secao de numeros no Hero ou logo abaixo. Dados reais da Viden |
| Logos de clientes atendidos | Prova social visual instantanea. Visitante ve logos conhecidos e confia mais | LOW | Barra de logos com permissao dos clientes. Grayscale para elegancia |
| Pagina dedicada por servico | Em vez de listar tudo numa pagina so, ter /consultoria, /m-and-a, /treinamento com detalhes especificos de cada servico, processo, e resultados | MEDIUM | Permite SEO por servico e aprofunda a comunicacao para cada publico |
| WhatsApp como canal de contato | No Brasil, WhatsApp e o canal preferido de comunicacao empresarial. Botao flutuante de WhatsApp e mais acessivel que formulario para muitos prospects | LOW | Botao flutuante no canto inferior direito com link wa.me. Complementa (nao substitui) o formulario |

### Anti-Features (Commonly Requested, Often Problematic)

Features that parecem boas ideias mas criam problemas para uma consultoria boutique neste estagio.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| Chat ao vivo / Chatbot | "Atendimento instantaneo" | Requer equipe monitorando 24/7 ou bot mal configurado que frustra visitantes. Para boutique com 4 socios, e impraticavel e passa impressao de empresa que nao e | WhatsApp button + formulario de contato. Resposta em horario comercial e mais honesto e adequado ao porte |
| Area do cliente / Portal | "Clientes acessam documentos online" | Complexidade de autenticacao, seguranca de dados financeiros, manutencao continua. Desproporcional para MVP de site institucional | Google Drive/Dropbox compartilhado com clientes. Resolver via ferramentas existentes, nao via site |
| Blog com publicacao frequente | "Precisamos postar toda semana" | Equipe de 4 consultores ocupados nao vai manter cadencia. Blog abandonado (ultimo post ha 6 meses) e pior que nao ter blog | Secao "Insights" com 5-10 artigos atemporais. Atualizar quando possivel, sem pressao de cadencia |
| Calculadoras financeiras interativas | "Visitantes calculam valuation online" | Complexidade alta, resultados imprecisos geram expectativa errada, podem desvalorizar o servico de valuation profissional | Texto explicando o processo de valuation e convidando para uma conversa personalizada |
| Animacoes e efeitos pesados | "Site precisa ser moderno e animado" | Prejudica performance (especialmente mobile Brasil), distrai do conteudo, aumenta tempo de desenvolvimento. Consultoria financeira nao e agencia criativa | Transicoes sutis, micro-animacoes em hover. Elegancia vem de tipografia e espacamento, nao de parallax |
| Multi-idioma (PT + EN) | "Clientes internacionais" | Dobra o trabalho de conteudo e manutencao. Se o publico-alvo e PME no Brasil, ingles e desperdicio de esforco neste estagio | Site 100% em portugues. Adicionar ingles apenas se/quando houver demanda real de clientes internacionais |
| Secao de precos / tabela de valores | "Transparencia nos precos" | Consultoria financeira e servico customizado. Precos fixos podem afastar clientes grandes ou desvalorizar o servico. Precificacao de M&A depende do deal | CTA claro para "Solicite uma proposta" ou "Agende uma conversa". Precificacao acontece na reuniao |
| Newsletter com automacao de email | "Capturar leads com email marketing" | Requer plataforma de email, criacao de conteudo regular, conformidade com LGPD, segmentacao. Overkill para lancamento | Formulario de contato simples. Email marketing pode vir depois quando houver base e conteudo |

## Feature Dependencies

```
[Hero + Proposta de Valor]
    nao depende de nada -- primeira coisa a construir

[Servicos]
    depende de definicao de copy/conteudo
    └── [Paginas dedicadas por servico] (expansao futura)

[Equipe]
    depende de fotos profissionais e bios aprovadas

[Contato]
    └── [Formulario] depende de decisao de backend (futuro)
    └── [WhatsApp] nao depende de nada tecnico

[Cases/Transacoes]
    depende de permissao de clientes para divulgar
    └── [Depoimentos] pode ser coletado em paralelo

[Insights/Blog]
    depende de conteudo escrito (3-5 artigos minimo)
    └── nao lancar secao vazia

[Numeros de impacto]
    depende de dados reais compilados pela equipe Viden

[Logos de clientes]
    depende de permissao dos clientes
```

### Dependency Notes

- **Paginas dedicadas por servico requerem copy detalhada**: Nao adianta criar 3 paginas com texto generico. Melhor uma secao bem feita do que 3 paginas rasas.
- **Cases/Transacoes requerem permissao**: Pode comecar com dados anonimizados (setor + faturamento + resultado) enquanto coleta permissoes.
- **Blog requer conteudo pre-existente**: Nunca lancar blog vazio. Ter pelo menos 3-5 artigos prontos antes de publicar a secao.
- **Formulario de contato (frontend) nao depende de backend**: Layout-only funciona para MVP, mas precisa de backend antes de ir ao ar de verdade.

## MVP Definition

### Launch With (v1)

Minimo viavel para ir ao ar e comecar a gerar credibilidade online.

- [ ] Hero com proposta de valor clara e CTA -- primeira impressao define tudo
- [ ] Secao de Servicos (3 servicos com descricao orientada a resultado) -- visitante precisa entender o que a firma faz
- [ ] Secao Sobre / Historia da Viden -- constroi confianca e humaniza
- [ ] Perfis dos 4 socios com credenciais -- maior ativo de credibilidade da firma
- [ ] Formulario de contato (layout funcional) -- unico canal de conversao
- [ ] Numeros de impacto (se disponiveis) -- credibilidade instantanea com baixo esforco
- [ ] Design responsivo e performatico -- mais da metade do trafego e mobile
- [ ] SEO basico (meta tags, OG tags) -- ser encontravel no Google

### Add After Validation (v1.x)

Features para adicionar nas primeiras semanas/meses apos lancamento.

- [ ] WhatsApp floating button -- quando houver numero dedicado para atendimento
- [ ] Logos de clientes -- quando tiver permissoes coletadas
- [ ] Depoimentos de clientes (2-3 iniciais) -- quando tiver depoimentos reais aprovados
- [ ] Cases/Transacoes realizadas (anonimizados ou com permissao) -- quando tiver dados compilados
- [ ] Backend real do formulario de contato (envio de email ou integracao) -- antes de divulgar o site

### Future Consideration (v2+)

Features para considerar quando o site estiver gerando trafego consistente.

- [ ] Secao Insights/Blog (com 5+ artigos) -- quando houver conteudo produzido
- [ ] Paginas dedicadas por servico (/consultoria, /m-and-a, /treinamento) -- quando quiser ranquear para termos especificos no Google
- [ ] Integracao com Google Analytics / Tag Manager -- para medir conversao
- [ ] Otimizacao de conversao (A/B testing de CTAs) -- quando tiver trafego suficiente

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Hero + proposta de valor | HIGH | LOW | P1 |
| Servicos (secao unica) | HIGH | LOW | P1 |
| Sobre / Historia | HIGH | LOW | P1 |
| Perfis da Equipe | HIGH | MEDIUM | P1 |
| Formulario de contato | HIGH | LOW | P1 |
| CTA em todas as paginas | HIGH | LOW | P1 |
| Design responsivo | HIGH | MEDIUM | P1 |
| SEO basico | MEDIUM | LOW | P1 |
| Performance otimizada | MEDIUM | MEDIUM | P1 |
| HTTPS | HIGH | LOW | P1 |
| Numeros de impacto | HIGH | LOW | P1 |
| WhatsApp button | MEDIUM | LOW | P2 |
| Logos de clientes | MEDIUM | LOW | P2 |
| Depoimentos | HIGH | LOW | P2 |
| Cases/Transacoes | HIGH | MEDIUM | P2 |
| Paginas por servico | MEDIUM | MEDIUM | P3 |
| Blog/Insights | MEDIUM | HIGH | P3 |

**Priority key:**
- P1: Must have for launch -- site nao funciona sem isso
- P2: Should have -- adicionar nas primeiras semanas, depende de conteudo externo
- P3: Nice to have -- considerar quando site estiver rodando

## Competitor Feature Analysis

Analise baseada em sites de consultorias financeiras boutique no Brasil encontrados na pesquisa.

| Feature | Consultorias grandes (EY, BTG) | Boutiques BR (4blue, Crescento, Blue Numbers) | Viden (recomendado) |
|---------|-------------------------------|-----------------------------------------------|---------------------|
| Hero claro | Sim, corporativo e polido | Variavel -- alguns bons, muitos genericos | Direto e humano, sem jargao corporativo |
| Servicos detalhados | Sim, com paginas dedicadas por servico | Geralmente lista simples | Secao unica bem feita, evoluir para paginas dedicadas |
| Equipe com perfis | Sim, extensivo | Muitos nao mostram equipe ou mostram pouco | Perfis completos dos 4 socios -- diferencial claro |
| Cases/Deals | Sim, secao de transacoes | Raramente presente em boutiques menores | Oportunidade de diferenciacao forte |
| Blog/Insights | Sim, robusto | Variavel -- muitos com blog abandonado | Comecar sem, adicionar quando tiver conteudo |
| Depoimentos | Raro nas grandes | Alguns tem, maioria nao | Adicionar com 2-3 reais -- diferencial facil |
| Design | Corporativo, pesado | Variavel, muitos desatualizados | Minimalista, moderno, leve -- se destacar pelo design |
| WhatsApp | Nao | Maioria tem | Incluir -- padrao do mercado BR |
| Mobile | Sim | Variavel | Excelente -- muitos concorrentes falham aqui |

## Sources

- [Lounge Lizard - Top 10 Financial Website Designs 2026](https://www.loungelizard.com/blog/top-10-best-financial-services-website-designs/) - Design patterns and best practices
- [Stratedia - 6 Must-Have Features for M&A Website](https://stratedia.com/industry/professional-services/mergers-acquisitions/web-design-mergers-acquisitions/) - M&A specific features
- [Thomas Digital - 40 Best M&A Websites](https://thomasdigital.com/industry/ma-websites) - M&A website patterns and deal showcases
- [Consulting Success - 45 Best Consulting Websites 2025](https://www.consultingsuccess.com/best-consulting-websites) - Consulting website best practices
- [Consulting Success - 10 Steps to Consulting Website](https://www.consultingsuccess.com/consulting-website) - Core pages and sections
- [Consulting Success - Testimonials and Case Studies](https://www.consultingsuccess.com/consulting-testimonials) - Social proof strategies
- [Tsavo Neal - 11 Best Small Consulting Firm Websites](https://tsavoneal.com/best-small-consulting-firm-websites/) - Small firm specific patterns
- [SiteBuilder Report - 25 Financial Advisor Websites](https://www.sitebuilderreport.com/inspiration/financial-advisor-websites) - Financial advisor design examples
- [Knapsack Creative - Best Consulting Websites](https://knapsackcreative.com/best-consulting-websites) - Design examples
- [WealthTender - How to Display Testimonials](https://wealthtender.com/advisors/marketing/financial-advisor-testimonials/) - Testimonial best practices

---
*Feature research for: Viden Consulting -- site institucional consultoria financeira boutique (M&A, consultoria, treinamento) para PMEs no Brasil*
*Researched: 2026-02-16*
