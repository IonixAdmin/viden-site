# Stack Research

**Domain:** Site institucional estatico para consultoria financeira
**Researched:** 2026-02-16
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Astro | 5.17.x (stable) | Framework SSG | Projetado para sites com conteudo estatico. Zero JS no client por padrao = Lighthouse 100. Ecossistema maduro com integracoes oficiais para SEO, sitemap e imagens. Astro 6 esta em beta (requer Node 22+) -- usar v5 estavel ate o lancamento oficial do v6. |
| Tailwind CSS | 4.x (via @tailwindcss/vite) | Estilizacao utility-first | Configuracao CSS-first com `@theme` (sem tailwind.config.js). Build incremental 100x mais rapido que v3. Integra nativamente via Vite plugin no Astro 5.2+. |
| TypeScript | 5.x | Tipagem | Suportado nativamente pelo Astro. Previne erros em props de componentes e dados estruturados. |
| Node.js | 20 LTS / 22 LTS | Runtime | Astro 5.x suporta Node 20+. Se migrar para Astro 6, Node 22+ sera obrigatorio. |

### SEO e Performance

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @astrojs/sitemap | 3.7.x | Geracao automatica de sitemap.xml | Sempre -- essencial para SEO. Gera sitemap no build automaticamente. |
| astro-seo | 1.1.x | Meta tags e Open Graph | Sempre -- simplifica `<title>`, `<meta description>`, OG tags, Twitter cards. Componente Astro declarativo. |
| astro-seo-schema | latest | JSON-LD structured data | Sempre -- rich snippets para "Organization", "LocalBusiness", "Service". Essencial para consultoria financeira aparecer bem no Google. |

### Otimizacao de Assets

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| sharp | (built-in no Astro) | Otimizacao de imagens | Automatico -- Astro usa sharp internamente para comprimir, converter WebP/AVIF, e gerar srcset responsivo. |
| astro-font | latest | Otimizacao de fontes | Se usar Google Fonts ou fontes customizadas. Self-hosting automatico, elimina request externo, melhora CLS. |
| astro-compress | latest | Minificacao HTML/CSS/JS | Opcional no build -- comprime output final. Util se o hosting nao fizer isso automaticamente. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| Prettier | Formatacao de codigo | Usar com prettier-plugin-astro para formatar arquivos .astro |
| ESLint | Linting | Configurar com @typescript-eslint para TS |
| Astro Check | Verificacao de tipos | `astro check` -- validacao de tipos nos templates .astro |

## Instalacao

```bash
# Criar projeto
npm create astro@latest viden-site

# Core -- Tailwind CSS v4 via Vite plugin
npm install tailwindcss @tailwindcss/vite

# SEO
npm install astro-seo astro-seo-schema

# Sitemap (integracao oficial)
npx astro add sitemap

# Fontes (se usar Google Fonts)
npm install astro-font

# Dev dependencies
npm install -D prettier prettier-plugin-astro
```

## Configuracao Essencial

### astro.config.mjs

```javascript
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://videnconsulting.com.br", // URL de producao
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### src/styles/global.css

```css
@import "tailwindcss";

@theme {
  --color-primary: #1a365d;   /* Azul corporativo */
  --color-secondary: #2d3748;
  --font-family-sans: "Inter", sans-serif;
}
```

**IMPORTANTE:** O `@astrojs/tailwind` (integracao antiga) esta deprecated para Tailwind v4. Usar `@tailwindcss/vite` diretamente no config do Vite.

## Hosting / Deploy

| Platform | Free Tier | Why Consider | Recommendation |
|----------|-----------|--------------|----------------|
| **Vercel** | 100GB bandwidth/mes | Deploy automatico via Git, preview deploys, analytics. Zero config para Astro estatico. | **RECOMENDADO** -- melhor DX para sites estaticos, dominio customizado gratis, SSL automatico. |
| Netlify | 100GB bandwidth/mes | Similar ao Vercel, bom form handling nativo. | Alternativa solida. Considerar se precisar de form backend nativo. |
| Cloudflare Pages | Ilimitado bandwidth | Sem limite de bandwidth no free tier. CDN global. | Alternativa se bandwidth for preocupacao (improvavel para site institucional). |

**Para site estatico nao precisa de adapter.** Astro gera HTML puro no build. Qualquer CDN serve.

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| **Astro** | Next.js | Apenas se o site precisar de autenticacao, dashboard, ou funcionalidades dinamicas pesadas. Overkill para site institucional estatico. |
| **Astro** | Hugo/11ty | Se a equipe preferir nao usar Node/npm. Hugo e mais rapido no build, mas perde o ecossistema de componentes. |
| **Tailwind CSS v4** | CSS Modules / Vanilla CSS | Se a equipe nao conhece Tailwind. Mas Tailwind e mais rapido para prototipar e manter consistencia visual. |
| **Tailwind CSS v4** | Tailwind CSS v3 | Nenhuma razao para usar v3 em projeto novo. v4 e mais rapido, configuracao mais simples. |
| **Vercel** | GitHub Pages | Se quiser zero custo garantido. Mas perde preview deploys e analytics. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| React/Vue/Svelte (como framework principal) | Site 100% estatico nao precisa de framework reativo. Adiciona JS desnecessario ao client. | Componentes .astro puros (zero JS). Usar React/Vue apenas se precisar de ilha interativa (ex: formulario complexo). |
| @astrojs/tailwind (integracao antiga) | Deprecated para Tailwind v4. Mantida apenas para projetos legados em Tailwind v3. | @tailwindcss/vite -- plugin Vite nativo. |
| WordPress/CMS headless | Complexidade desnecessaria para site com conteudo fixo. Overhead de manter CMS, API, etc. | Conteudo direto nos componentes .astro. Se precisar editar sem dev, considerar Astro Content Collections com Markdown. |
| Astro 6 beta | Requer Node 22+, APIs quebrando entre betas, nao recomendado para producao. | Astro 5.17.x (estavel). Migrar para v6 quando sair versao estavel. |
| Frameworks CSS pesados (Bootstrap, Material UI) | Adicionam JS e CSS desnecessarios. Conflitam com Tailwind. | Tailwind CSS v4 com design system customizado via @theme. |
| Google Fonts via CDN externo | Bloqueia renderizacao, prejudica CLS e LCP. | astro-font para self-hosting automatico, ou fontes locais em /public/fonts/. |

## Stack Patterns by Variant

**Se o cliente quiser editar conteudo sem desenvolvedor:**
- Usar Astro Content Collections com arquivos Markdown
- Conteudo em `src/content/` com frontmatter tipado
- Nao requer CMS, mas precisa de Git para publicar

**Se precisar de formulario de contato funcional (fase futura):**
- Usar Netlify Forms (se hospedar na Netlify) -- zero backend
- Ou Formspree/Resend para envio de email -- servico externo simples
- Ou Astro com endpoint API (server-side) -- requer adapter

**Se precisar de blog no futuro:**
- Astro Content Collections com Markdown/MDX
- @astrojs/mdx para componentes dentro do conteudo
- Ja esta no ecossistema, migracao trivial

## Version Compatibility

| Package | Compatible With | Notes |
|---------|-----------------|-------|
| Astro 5.17.x | Node 20+ | Node 20 LTS ou 22 LTS |
| @tailwindcss/vite 4.x | Astro 5.2+ | Requer Astro 5.2+ para suporte nativo |
| @astrojs/sitemap 3.7.x | Astro 5.x | Integracao oficial, sempre compativel |
| astro-seo 1.1.x | Astro 4.x/5.x | Componente Astro padrao |
| Tailwind CSS v4 | Safari 16.4+, Chrome 111+, Firefox 128+ | Usa CSS moderno (@property, cascade layers). Sem suporte para browsers antigos. |

## Sources

- [Tailwind CSS official Astro guide](https://tailwindcss.com/docs/installation/framework-guides/astro) -- instalacao verificada (HIGH confidence)
- [Astro GitHub releases](https://github.com/withastro/astro/releases) -- versao 5.17.2 estavel confirmada (HIGH confidence)
- [Tailwind CSS GitHub releases](https://github.com/tailwindlabs/tailwindcss/releases) -- versao 4.1.18 confirmada (HIGH confidence)
- [Astro 6 Beta announcement](https://astro.build/blog/astro-6-beta/) -- beta 6.0.0-beta.12, nao recomendado para producao (HIGH confidence)
- [@astrojs/sitemap npm](https://www.npmjs.com/package/@astrojs/sitemap) -- versao 3.7.0 (HIGH confidence)
- [astro-seo npm](https://www.npmjs.com/package/astro-seo) -- versao 1.1.0 (HIGH confidence)
- [astro-font GitHub](https://github.com/rishi-raj-jain/astro-font/) -- otimizacao de fontes (MEDIUM confidence)
- [Astro deploy docs](https://docs.astro.build/en/guides/deploy/) -- plataformas de deploy (HIGH confidence)

---
*Stack research for: Viden Consulting -- site institucional*
*Researched: 2026-02-16*
