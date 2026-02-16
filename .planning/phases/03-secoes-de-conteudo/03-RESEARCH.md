# Phase 3: Secoes de Conteudo - Research

**Researched:** 2026-02-16
**Domain:** Astro content sections with Tailwind v4, Lucide icons, accordion patterns, scroll animations
**Confidence:** HIGH

## Summary

This phase builds three visual content sections (Servicos, Sobre, Equipe) on the landing page. Data files already exist for services (`services.ts`) and team (`team.ts`), but **no `about.ts` data file exists** -- Sobre content must be created. The existing index.astro already has placeholder sections with correct IDs and alternating backgrounds, providing the skeleton to fill in.

Key technical needs: Lucide icons for services, accordion expand/collapse for sub-services and team bios, initials-circle placeholders for team photos, and Intersection Observer fade-in animations. All can be implemented with the existing stack (Astro 5 + Tailwind v4) plus one new dependency (`@lucide/astro`).

**Primary recommendation:** Create one Astro component per section (ServicosSection, SobreSection, EquipeSection), use `@lucide/astro` for service icons, native HTML `<details>/<summary>` for accordions, and a single `<script>` with Intersection Observer for fade-in animations.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Layout com 1 card destacado (Consultoria) + 2 cards menores (M&A, Treinamento)
- Card destacado e maior mas sem badge ou indicador extra — tamanho comunica importancia
- Icones simples estilo linha (Heroicons/Lucide) para cada servico
- Sub-servicos (features) ocultos por padrao, expandem ao clicar (accordion)
- Card mostra: icone + titulo + descricao curta; clique revela lista de sub-servicos
- Estrutura em blocos tematicos (ex: Quem Somos, Nossa Filosofia, Nossos Numeros) com titulos
- Sem imagem — conteudo textual puro com numeros de destaque
- Conceito "Boutique" abandonado — linguagem direta e pratica, sem o termo "boutique"
- Tom profissional mas acessivel, orientado ao PME
- Grid de 4 colunas (todos na mesma linha)
- Placeholder de foto: circulo com iniciais do socio em cor (ex: "RO" para Ricardo Oliveira)
- Credenciais exibidas como tags/badges (pill style) abaixo do perfil
- Bio completa oculta por padrao, expande ao clicar — card mostra nome, cargo e credenciais
- LinkedIn link opcional (presente no data file)
- Fundos alternados: branco -> cinza claro -> branco (Servicos branco, Sobre cinza, Equipe branco)
- Animacoes de entrada sutis (fade-in ao scroll via Intersection Observer)
- Ordem fixa: Servicos -> Sobre -> Equipe

### Claude's Discretion
- Numeros de impacto na secao Sobre: decidir se complementam ou repetem o Hero
- Padrao de titulo de secao: titulo simples ou titulo + subtitulo
- Espacamento e tipografia entre secoes
- Design exato dos accordions (servicos e bio)
- Cores dos circulos de iniciais dos socios

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope
</user_constraints>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| @lucide/astro | 0.563.0 | Line-style SVG icons for service cards | Official Astro package, tree-shakable, renders inline SVG |
| Astro 5.x | ^5.17.1 | Component framework (already installed) | Project stack |
| Tailwind CSS v4 | ^4.1.18 | Styling (already installed) | Project stack |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| None | -- | Intersection Observer is native browser API | No library needed |
| None | -- | HTML `<details>/<summary>` is native | No library needed for accordions |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| @lucide/astro | astro-icon + icon packs | astro-icon adds complexity with icon resolver; Lucide direct import is simpler and tree-shakable |
| Native `<details>` | Alpine.js x-collapse | Alpine.js adds JS dependency for something achievable with CSS |
| Inline SVG components | CDN icon font | Icon fonts load all icons; inline SVG loads only what's used |

**Installation:**
```bash
npm install @lucide/astro
```

## Architecture Patterns

### Recommended Component Structure
```
src/
├── components/
│   ├── ServicosSection.astro    # Services section with cards + accordion
│   ├── SobreSection.astro       # About section with thematic blocks
│   ├── EquipeSection.astro      # Team section with profile grid
│   └── (existing components)
├── data/
│   ├── services.ts              # EXISTS - service cards data
│   ├── team.ts                  # EXISTS - team profiles data
│   └── about.ts                 # NEW - about section content blocks
└── pages/
    └── index.astro              # Import and place section components
```

### Pattern 1: Section Component Pattern
**What:** Each section is a self-contained Astro component that imports its own data and renders completely.
**When to use:** Every content section in this phase.
**Example:**
```astro
---
// ServicosSection.astro
import { services } from "../data/services";
import { ChartBar, Handshake, GraduationCap } from "@lucide/astro";
---
<section id="servicos" class="py-section">
  <div class="max-w-container mx-auto px-spacing-container">
    <!-- section content -->
  </div>
</section>
```

### Pattern 2: Icon Mapping for Dynamic Rendering
**What:** Map service `icon` string field to actual Lucide component.
**When to use:** Service cards need to render icons dynamically from data.
**Example:**
```astro
---
import { ChartBar, Handshake, GraduationCap, type Icon } from "@lucide/astro";

const iconMap: Record<string, typeof Icon> = {
  "chart-bar": ChartBar,
  "handshake": Handshake,
  "academic-cap": GraduationCap,
};
---
{services.map((service) => {
  const IconComponent = iconMap[service.icon];
  return <IconComponent size={32} class="text-accent-500" />;
})}
```

### Pattern 3: Native HTML Accordion with `<details>/<summary>`
**What:** Use semantic HTML for expand/collapse without JavaScript.
**When to use:** Sub-services accordion and team bio expansion.
**Example:**
```astro
<details class="group">
  <summary class="cursor-pointer list-none flex items-center justify-between">
    <span>Ver sub-servicos</span>
    <svg class="w-5 h-5 transition-transform group-open:rotate-180">
      <!-- chevron icon -->
    </svg>
  </summary>
  <div class="pt-3">
    <ul class="space-y-1">
      {service.features.map((f) => <li>{f}</li>)}
    </ul>
  </div>
</details>
```

### Pattern 4: Intersection Observer Fade-In
**What:** Single script at page level observes elements with a `data-animate` attribute.
**When to use:** All three sections for entrance animation.
**Example:**
```astro
<script>
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
</script>
```
CSS classes:
```css
[data-animate] {
  opacity: 0;
  transform: translateY(1rem);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
[data-animate].animate-in {
  opacity: 1;
  transform: translateY(0);
}
```

### Pattern 5: Initials Circle Placeholder
**What:** Extract initials from name, render in a colored circle.
**When to use:** Team profile photos (no real photos available).
**Example:**
```astro
---
function getInitials(name: string): string {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}
const colors = ["bg-primary-500", "bg-accent-500", "bg-primary-400", "bg-primary-700"];
---
<div class={`w-20 h-20 rounded-full ${colors[index]} flex items-center justify-center`}>
  <span class="text-white font-heading text-2xl font-bold">
    {getInitials(member.name)}
  </span>
</div>
```

### Anti-Patterns to Avoid
- **Alpine.js for simple accordion:** HTML `<details>/<summary>` handles this natively without adding a JS framework dependency.
- **Icon font CDN:** Loads hundreds of icons when only 3 are needed. Use Lucide tree-shaking.
- **Scroll library (AOS, etc.):** A few lines of Intersection Observer code replace an entire library for simple fade-in.
- **Counter animations for numbers:** Already decided against in Phase 2 research. Display numbers statically.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| SVG icons | Custom SVG paths | @lucide/astro components | Consistent design, proper accessibility, tree-shakable |
| Accordion expand/collapse | Custom JS toggle | HTML `<details>/<summary>` | Native, accessible, keyboard support built-in |
| Scroll animations | Custom scroll event listeners | Intersection Observer API | Performant, no scroll jank, native API |
| Icon mapping | Conditional rendering chain | Record<string, Component> map | Clean, extensible, type-safe |

## Common Pitfalls

### Pitfall 1: Icon Name Mismatch
**What goes wrong:** The `services.ts` data file uses icon names (`chart-bar`, `handshake`, `academic-cap`) that may not exactly match Lucide component names.
**Why it happens:** Data was written before icon library was chosen.
**How to avoid:** Use an explicit icon map (Record) that maps data file strings to Lucide components. Lucide names: `ChartBar` (component) / `chart-bar` (import path), `Handshake`, `GraduationCap` (note: NOT `AcademicCap` -- that's Heroicons naming; Lucide uses `GraduationCap`).
**Warning signs:** Icons not rendering or build errors on import.

### Pitfall 2: Missing About Data File
**What goes wrong:** `services.ts` and `team.ts` exist but there is NO `about.ts` data file. The Sobre section content must be authored.
**Why it happens:** Phase 1 created data files for structured data (services, team, clients) but the about section is narrative content that wasn't structured.
**How to avoid:** Create `about.ts` with thematic blocks (Quem Somos, Nossa Filosofia, Nossos Numeros) as a typed data structure. Content must follow the decided tone: professional but accessible, PME-oriented, no "boutique" language.
**Warning signs:** Hardcoded strings in component instead of data file.

### Pitfall 3: Sobre Numbers Duplicating Hero Metrics
**What goes wrong:** Hero already shows "R$3bi+", "200+ clientes", "25+ anos". If Sobre repeats the same numbers, it feels redundant.
**Why it happens:** Both sections want to convey credibility through numbers.
**How to avoid:** (Claude's discretion recommendation) Use DIFFERENT numbers in Sobre that complement Hero. Hero has high-level impact metrics. Sobre can use operational numbers (e.g., "4 socios especializados", "Projetos em 15+ setores", "Programas de treinamento para 500+ profissionais") or omit numbers entirely in favor of narrative blocks. Recommend: skip standalone numbers block in Sobre since Hero already handles credibility metrics. Focus Sobre on narrative (Quem Somos, Nossa Filosofia).
**Warning signs:** Visitor sees the same "R$3bi+" twice while scrolling.

### Pitfall 4: 4-Column Grid Breaking on Tablet
**What goes wrong:** 4 columns on tablet (768px-1024px) makes cards too narrow.
**Why it happens:** Locked decision is "grid de 4 colunas (todos na mesma linha)" but this applies to desktop.
**How to avoid:** Use responsive grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`. The locked decision means 4 columns at desktop; smaller screens must adapt gracefully.
**Warning signs:** Cramped cards on iPad-sized screens.

### Pitfall 5: details/summary Default Styling
**What goes wrong:** Browser adds a default disclosure triangle marker to `<summary>` that clashes with custom design.
**Why it happens:** Default browser styles for `<details>/<summary>`.
**How to avoid:** Add `list-none` to `<summary>` and hide the marker with `[&::-webkit-details-marker]:hidden`. Use a custom chevron icon instead.
**Warning signs:** Two indicators (default triangle + custom chevron) appearing.

### Pitfall 6: Fade-in Flash on Fast Scroll
**What goes wrong:** Elements start invisible (`opacity: 0`) and if JS is slow to load, content may flash or remain hidden.
**Why it happens:** CSS hides elements before JS observer initializes.
**How to avoid:** Add the initial hidden styles via JS too, or use `noscript` fallback. Alternatively, set `[data-animate]` styles in the `<script>` itself so without JS content is visible by default. Best approach: add the opacity-0 class via JS in the observer setup, not in CSS.
**Warning signs:** Content invisible with JS disabled.

## Code Examples

### Service Card Layout (1 Featured + 2 Standard)
```astro
<!-- Consultoria: featured card spanning full width or larger -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
  <!-- Featured card: full width on mobile, full width on desktop -->
  <div class="md:col-span-2 bg-white border border-neutral-200 rounded-xl p-8 shadow-sm">
    <IconComponent size={40} class="text-accent-500 mb-4" />
    <h3 class="font-heading text-2xl font-bold text-primary-500 mb-2">{service.title}</h3>
    <p class="text-neutral-600 mb-4">{service.shortDescription}</p>
    <details class="group">
      <summary class="cursor-pointer list-none text-sm text-accent-500 font-medium flex items-center gap-1">
        Ver sub-servicos
        <ChevronDown size={16} class="transition-transform group-open:rotate-180" />
      </summary>
      <ul class="mt-3 space-y-1 text-neutral-600 text-sm">
        {service.features.map((f) => <li class="flex items-start gap-2"><Check size={14} class="text-accent-500 mt-0.5 shrink-0" />{f}</li>)}
      </ul>
    </details>
  </div>
  <!-- Two standard cards side by side -->
  {standardServices.map((service) => (
    <div class="bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
      <!-- same structure, smaller -->
    </div>
  ))}
</div>
```

### Team Profile Card with Initials + Credential Pills
```astro
<div class="text-center">
  <!-- Initials circle -->
  <div class={`w-20 h-20 rounded-full ${color} mx-auto mb-4 flex items-center justify-center`}>
    <span class="text-white font-heading text-2xl font-bold">{initials}</span>
  </div>
  <h3 class="font-heading text-lg font-bold text-primary-500">{member.name}</h3>
  <p class="text-neutral-500 text-sm mb-3">{member.role}</p>
  <!-- Credential pills -->
  <div class="flex flex-wrap justify-center gap-1.5 mb-3">
    {member.credentials.map((c) => (
      <span class="text-xs bg-primary-50 text-primary-500 px-2 py-0.5 rounded-full">{c}</span>
    ))}
  </div>
  <!-- Expandable bio -->
  <details class="group text-left">
    <summary class="cursor-pointer list-none text-sm text-accent-500 font-medium text-center">
      Ver bio completa
    </summary>
    <p class="mt-2 text-sm text-neutral-600">{member.bio}</p>
  </details>
</div>
```

### Intersection Observer Script
```html
<script>
  function initScrollAnimations() {
    const elements = document.querySelectorAll("[data-animate]");
    if (!elements.length) return;

    // Set initial state via JS (content visible without JS)
    elements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(1rem)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // Run on page load
  initScrollAnimations();
</script>
```

## Discretion Recommendations

### Section Title Pattern
**Recommendation:** Use title + subtitle pattern for consistency and to add client-oriented messaging.
- Title: `font-heading text-3xl font-bold text-primary-500`
- Subtitle: `text-neutral-500 text-lg max-w-2xl mx-auto mt-2`
- Example: "Nossos Servicos" + "Solucoes praticas para os desafios do seu negocio"

### Sobre Section Numbers
**Recommendation:** Omit standalone numbers block in Sobre. Hero already displays the key impact metrics (R$3bi+, 200+ clientes, 25+ anos). Repeating them in Sobre adds no value. Instead, weave relevant numbers naturally into the narrative text of each thematic block. Keep Sobre focused on two blocks: "Quem Somos" (story/mission) and "Nossa Abordagem" (how they work, philosophy).

### Accordion Design
**Recommendation:** Minimal accordion with text trigger + chevron icon. No borders or background changes on the accordion trigger. Just a colored text link ("Ver sub-servicos" / "Ver bio completa") with a small rotating chevron. This keeps the design clean and unobtrusive.

### Initials Circle Colors
**Recommendation:** Use 4 distinct colors from the existing palette, one per team member. Suggested mapping:
- Ricardo Oliveira (RO): `bg-primary-500` (main navy blue)
- Marcelo Bessa (MB): `bg-accent-500` (gold)
- Rogerio Oliveira (RO): `bg-primary-400` (lighter blue, avoids collision with Ricardo)
- Tercio Rangel (TR): `bg-primary-700` (darker navy)

### Spacing Between Sections
**Recommendation:** Continue using `py-section` (6rem) as established in global.css. This is already the pattern from Phase 2 and provides generous breathing room between sections.

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| AOS/ScrollReveal libraries | Native Intersection Observer | Widely supported since 2020 | No JS library needed, better performance |
| Custom JS accordion | HTML `<details>/<summary>` | Always available, recently better styled | No JS needed, accessible by default |
| Icon fonts (Font Awesome CDN) | Tree-shakable icon packages | 2022+ standard | Only loads icons you use |
| Tailwind v3 `@apply` in config | Tailwind v4 `@theme` block | v4 (2024) | Design tokens in CSS, not JS |

## Open Questions

1. **About section content authoring**
   - What we know: No `about.ts` exists. Content must be written following the decided tone (professional, accessible, PME-oriented, no "boutique").
   - What's unclear: Exact copy for thematic blocks. The data files for services and team provide factual content but the Sobre narrative doesn't exist yet.
   - Recommendation: Create `about.ts` with structured blocks. Draft content during implementation, keeping it editable in the data file.

2. **LinkedIn links on team cards**
   - What we know: `team.ts` interface has optional `linkedin?: string` field but current data entries don't have LinkedIn URLs populated.
   - What's unclear: Whether URLs will be added before this phase.
   - Recommendation: Build the LinkedIn icon/link into the component conditionally. It will render when data is present, gracefully hide when absent.

## Sources

### Primary (HIGH confidence)
- Codebase inspection: `services.ts`, `team.ts`, `metrics.ts`, `global.css`, `index.astro`, `Hero.astro`, `CTAButton.astro` -- all read directly
- [Lucide Astro official docs](https://lucide.dev/guide/packages/lucide-astro) -- installation, usage, props
- [Lucide icons catalog](https://lucide.dev/icons) -- verified icon names (ChartBar, Handshake, GraduationCap)

### Secondary (MEDIUM confidence)
- [@lucide/astro npm](https://www.npmjs.com/package/@lucide/astro) -- version 0.563.0 confirmed
- [MDN Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) -- standard browser API

### Tertiary (LOW confidence)
- WebSearch results for accordion patterns -- general community patterns, verified against HTML spec

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- Lucide Astro verified via official docs, one small dependency
- Architecture: HIGH -- follows established project patterns from Phase 1-2, native APIs
- Pitfalls: HIGH -- identified from direct codebase inspection (missing about.ts, icon name mismatches, Hero metric duplication)

**Research date:** 2026-02-16
**Valid until:** 2026-03-16 (stable stack, no fast-moving dependencies)
