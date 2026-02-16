# Architecture Research

**Domain:** Institutional website (financial consulting firm, single-page, static)
**Researched:** 2026-02-16
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Build Layer (Astro)                       │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┐                                                │
│  │  Page     │  src/pages/index.astro (single entry point)   │
│  │  (Route)  │  Composes Layout + Sections                   │
│  └────┬─────┘                                                │
│       │                                                      │
├───────┴─────────────────────────────────────────────────────┤
│                     Layout Layer                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │  BaseLayout.astro                                     │    │
│  │  - <html>, <head>, meta tags, SEO, fonts, favicon     │    │
│  │  - <slot /> receives page content                     │    │
│  └──────────────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────────────┤
│                     Section Layer                             │
│  ┌────────┐ ┌──────────┐ ┌───────┐ ┌──────┐ ┌─────────┐    │
│  │  Hero  │ │ Services │ │ About │ │ Team │ │ Clients │    │
│  └────────┘ └──────────┘ └───────┘ └──────┘ └─────────┘    │
│  ┌─────────┐ ┌────────┐                                     │
│  │ Contact │ │ Footer │                                     │
│  └─────────┘ └────────┘                                     │
├─────────────────────────────────────────────────────────────┤
│                     UI Component Layer                        │
│  ┌────────┐ ┌────────┐ ┌──────────┐ ┌──────────────┐       │
│  │ Button │ │  Card  │ │ TeamCard │ │ ClientLogo   │       │
│  └────────┘ └────────┘ └──────────┘ └──────────────┘       │
│  ┌────────┐ ┌──────────┐ ┌────────────┐                    │
│  │  Nav   │ │ FormField│ │ SectionHdr │                    │
│  └────────┘ └──────────┘ └────────────┘                    │
├─────────────────────────────────────────────────────────────┤
│                     Static Assets (public/)                   │
│  ┌──────┐ ┌────────┐ ┌──────────┐ ┌─────────┐             │
│  │ Logo │ │ Fonts  │ │ Favicon  │ │ Images  │             │
│  └──────┘ └────────┘ └──────────┘ └─────────┘             │
└─────────────────────────────────────────────────────────────┘
         │
         ▼ (astro build)
┌─────────────────────────────────────────────────────────────┐
│  Static Output (dist/)                                       │
│  - index.html (single file, all sections)                    │
│  - CSS bundle (Tailwind, purged)                             │
│  - Optimized images                                          │
│  - Zero JavaScript (unless explicitly added)                 │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Layer |
|-----------|----------------|-------|
| `pages/index.astro` | Single page entry point; imports layout and all sections in order | Page |
| `layouts/BaseLayout.astro` | HTML shell: `<html>`, `<head>`, SEO meta, Open Graph, fonts, global styles, `<slot />` | Layout |
| `sections/Hero.astro` | Above-the-fold: headline, subheadline, CTA button, possibly background image | Section |
| `sections/Services.astro` | Grid/list of consulting services with icons and descriptions | Section |
| `sections/About.astro` | Company story, mission, value proposition | Section |
| `sections/Team.astro` | Team member cards with photo, name, role | Section |
| `sections/Clients.astro` | Client logo grid or carousel, optional testimonials | Section |
| `sections/Contact.astro` | Contact form (layout-only), address, phone, email, map embed | Section |
| `components/Nav.astro` | Fixed/sticky navigation with anchor links to sections | UI |
| `components/Footer.astro` | Copyright, social links, legal text | UI |
| `components/Button.astro` | Reusable CTA button (primary/secondary variants) | UI |
| `components/Card.astro` | Generic card wrapper for services | UI |
| `components/TeamCard.astro` | Photo + name + role card for team members | UI |
| `components/ClientLogo.astro` | Single client logo with alt text | UI |
| `components/SectionHeader.astro` | Consistent section title + subtitle styling | UI |
| `components/FormField.astro` | Input/textarea wrapper with label styling | UI |

## Recommended Project Structure

```
viden-site/
├── public/                    # Static assets (served as-is)
│   ├── favicon.svg            # Site favicon
│   ├── images/
│   │   ├── logo.svg           # Viden logo
│   │   ├── team/              # Team member photos
│   │   │   ├── member-1.webp
│   │   │   └── member-2.webp
│   │   ├── clients/           # Client logos
│   │   │   ├── client-1.svg
│   │   │   └── client-2.svg
│   │   └── hero-bg.webp       # Hero background (if used)
│   └── robots.txt             # SEO: crawler instructions
├── src/
│   ├── components/            # Reusable UI components
│   │   ├── Nav.astro          # Navigation bar
│   │   ├── Footer.astro       # Page footer
│   │   ├── Button.astro       # CTA button variants
│   │   ├── Card.astro         # Service card
│   │   ├── TeamCard.astro     # Team member card
│   │   ├── ClientLogo.astro   # Single client logo
│   │   ├── SectionHeader.astro# Reusable section title
│   │   └── FormField.astro    # Form input wrapper
│   ├── sections/              # Page sections (one per viewport block)
│   │   ├── Hero.astro
│   │   ├── Services.astro
│   │   ├── About.astro
│   │   ├── Team.astro
│   │   ├── Clients.astro
│   │   └── Contact.astro
│   ├── layouts/               # Page-level layout wrapper
│   │   └── BaseLayout.astro   # HTML shell + SEO + global styles
│   ├── data/                  # Content data (typed arrays/objects)
│   │   ├── services.ts        # Services list
│   │   ├── team.ts            # Team members
│   │   └── clients.ts         # Client info
│   ├── pages/                 # Route entry points (Astro convention)
│   │   └── index.astro        # Single page: imports all sections
│   └── styles/                # Global styles (minimal with Tailwind)
│       └── global.css         # @tailwind directives, custom properties
├── astro.config.mjs           # Astro config + Tailwind integration
├── tailwind.config.mjs        # Tailwind: colors, fonts, breakpoints
├── tsconfig.json              # TypeScript config
└── package.json
```

### Structure Rationale

- **`sections/` separate from `components/`:** Sections are page-level blocks that compose UI components. This separation makes the page composition in `index.astro` extremely readable -- just a list of `<Section />` imports in visual order.
- **`data/` directory:** Extracting content into typed TypeScript files decouples content from presentation. When content changes (new team member, new service), you edit a data file, not component markup. This also makes future CMS migration trivial.
- **`components/` flat (no subdirectories):** For a site with fewer than 15 UI components, flat organization is simpler. Subdirectories add navigational overhead without benefit at this scale.
- **`public/images/` organized by concern:** Team photos, client logos, and general images in separate folders prevents a messy flat image dump.

## Architectural Patterns

### Pattern 1: Props-Driven Sections with Data Files

**What:** Sections receive structured data via props or direct imports from `src/data/` files. Content is never hardcoded inside component markup.

**When to use:** Always. Even for a "simple" static site, separating content from layout pays off immediately.

**Trade-offs:** Adds one extra file per content type. Worth it for maintainability.

**Example:**

```typescript
// src/data/services.ts
export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    title: "Consultoria Financeira",
    description: "Análise e planejamento financeiro para PMEs.",
    icon: "chart-bar",
  },
  {
    title: "Gestão de Riscos",
    description: "Identificação e mitigação de riscos empresariais.",
    icon: "shield-check",
  },
];
```

```astro
---
// src/sections/Services.astro
import { services } from "../data/services";
import Card from "../components/Card.astro";
import SectionHeader from "../components/SectionHeader.astro";
---

<section id="servicos" class="py-20 bg-white">
  <div class="container mx-auto px-4">
    <SectionHeader
      title="Nossos Serviços"
      subtitle="Soluções sob medida para o seu negócio"
    />
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
      {services.map((service) => (
        <Card title={service.title} description={service.description} icon={service.icon} />
      ))}
    </div>
  </div>
</section>
```

### Pattern 2: Composable Layout with Slot

**What:** `BaseLayout.astro` owns the HTML document shell, SEO meta, and global elements (Nav, Footer). Pages inject content via Astro's `<slot />`.

**When to use:** Every page. Even with a single page, this pattern keeps the document structure clean and makes adding pages later trivial.

**Trade-offs:** None for this project size. Pure upside.

**Example:**

```astro
---
// src/layouts/BaseLayout.astro
interface Props {
  title: string;
  description: string;
}

const { title, description } = Astro.props;
---

<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={description} />
    <title>{title}</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

    <!-- Open Graph -->
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
  </head>
  <body class="bg-white text-gray-900 font-sans antialiased">
    <Nav />
    <main>
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

```astro
---
// src/pages/index.astro
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../sections/Hero.astro";
import Services from "../sections/Services.astro";
import About from "../sections/About.astro";
import Team from "../sections/Team.astro";
import Clients from "../sections/Clients.astro";
import Contact from "../sections/Contact.astro";
---

<BaseLayout
  title="Viden Consulting | Consultoria Financeira"
  description="Consultoria financeira especializada para pequenas e médias empresas."
>
  <Hero />
  <Services />
  <About />
  <Team />
  <Clients />
  <Contact />
</BaseLayout>
```

### Pattern 3: Tailwind Design Tokens via Config

**What:** Define brand colors, fonts, and spacing in `tailwind.config.mjs` as design tokens. Reference them via utility classes throughout all components.

**When to use:** Always with Tailwind. Centralizes visual identity.

**Trade-offs:** Requires upfront design token definition, but prevents inconsistent color/spacing usage across components.

**Example:**

```javascript
// tailwind.config.mjs
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#dbe4ff',
          500: '#1a3a6b',  // Primary: dark navy (finance/trust)
          600: '#15305a',
          700: '#0f2648',
          900: '#091a33',
        },
        accent: {
          400: '#c9a84c',  // Gold accent (premium feel)
          500: '#b8942f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

## Data Flow

### Build-Time Data Flow (Astro Static Site)

```
Content Data (src/data/*.ts)
    │
    ▼ (imported at build time)
Section Components (src/sections/*.astro)
    │
    ▼ (composed via props)
UI Components (src/components/*.astro)
    │
    ▼ (slotted into)
Layout (src/layouts/BaseLayout.astro)
    │
    ▼ (rendered as)
Page (src/pages/index.astro)
    │
    ▼ (astro build)
Static HTML + CSS (dist/index.html)
```

**Key insight:** There is no runtime data flow. All data resolution happens at build time. Astro compiles `.astro` files into static HTML. No JavaScript reaches the browser unless explicitly opted in.

### User Navigation Flow (Runtime)

```
User lands on page
    │
    ▼
Nav renders with anchor links (#servicos, #sobre, #equipe, etc.)
    │
    ▼ (click anchor link)
Browser smooth-scrolls to section (CSS scroll-behavior: smooth)
    │
    ▼ (at Contact section)
User fills form fields (layout only, no submission)
```

### Key Data Flows

1. **Content to markup:** `src/data/*.ts` files export typed arrays/objects. Section components import these and iterate with `.map()` to produce markup. This is one-directional: data files -> sections -> HTML.

2. **Props downward:** Section components pass data to UI components via Astro props. `Services.astro` passes `title`, `description`, `icon` to `Card.astro`. No upward communication is needed.

3. **SEO metadata:** `index.astro` passes `title` and `description` props to `BaseLayout.astro`, which renders them into `<head>` meta tags. Single source of truth per page.

## Build Order (Dependencies Between Components)

This defines the order in which components should be implemented. Components earlier in the list have zero dependencies. Components later depend on earlier ones.

### Phase 1: Foundation (no dependencies)

| Order | Component | Depends On | Rationale |
|-------|-----------|------------|-----------|
| 1 | `tailwind.config.mjs` | Nothing | Design tokens must exist before any component uses them |
| 2 | `src/styles/global.css` | Tailwind config | `@tailwind` directives and custom base styles |
| 3 | `src/data/*.ts` | Nothing | Content files are standalone TypeScript |
| 4 | `src/layouts/BaseLayout.astro` | global.css | HTML shell needs global styles loaded |

### Phase 2: UI Components (depend only on Tailwind tokens)

| Order | Component | Depends On | Rationale |
|-------|-----------|------------|-----------|
| 5 | `Button.astro` | Tailwind config | Reused by Hero, Contact |
| 6 | `SectionHeader.astro` | Tailwind config | Reused by every section |
| 7 | `Card.astro` | Tailwind config | Used by Services |
| 8 | `TeamCard.astro` | Tailwind config | Used by Team |
| 9 | `ClientLogo.astro` | Tailwind config | Used by Clients |
| 10 | `FormField.astro` | Tailwind config | Used by Contact |
| 11 | `Nav.astro` | Tailwind config | Used by BaseLayout |
| 12 | `Footer.astro` | Tailwind config | Used by BaseLayout |

### Phase 3: Sections (depend on UI components + data)

| Order | Component | Depends On | Rationale |
|-------|-----------|------------|-----------|
| 13 | `Hero.astro` | Button, SectionHeader | First viewport, sets visual tone |
| 14 | `Services.astro` | Card, SectionHeader, services.ts | Core value proposition |
| 15 | `About.astro` | SectionHeader | Text-heavy, minimal dependencies |
| 16 | `Team.astro` | TeamCard, SectionHeader, team.ts | Needs team photos (partial) |
| 17 | `Clients.astro` | ClientLogo, SectionHeader, clients.ts | Needs client logos (partial) |
| 18 | `Contact.astro` | FormField, Button, SectionHeader | CTA section |

### Phase 4: Page Assembly (depends on all sections)

| Order | Component | Depends On | Rationale |
|-------|-----------|------------|-----------|
| 19 | `index.astro` | BaseLayout + all sections | Final composition |

## Anti-Patterns

### Anti-Pattern 1: Client-Side JavaScript for Static Content

**What people do:** Add React/Vue components or client-side JS for animations, carousels, or interactions that could be CSS-only.
**Why it's wrong:** Breaks Astro's zero-JS advantage. Hurts Core Web Vitals. A financial consulting site does not need a JS framework in the browser.
**Do this instead:** Use CSS transitions, `scroll-behavior: smooth`, CSS-only animations. If absolutely needed, use a `<script>` tag in the Astro component for tiny vanilla JS (intersection observer for scroll animations, for example).

### Anti-Pattern 2: Hardcoding Content in Component Markup

**What people do:** Write service names, team member details, and descriptions directly in `.astro` template markup.
**Why it's wrong:** Any content change requires editing component files. Mix of concerns. Error-prone for non-developers updating content.
**Do this instead:** Use `src/data/*.ts` files. Components import and iterate over data. Content changes touch only data files.

### Anti-Pattern 3: Monolithic Single-File Page

**What people do:** Put all sections inline in `index.astro` -- 500+ lines of HTML in one file.
**Why it's wrong:** Unreadable, unmaintainable, impossible to work on sections independently.
**Do this instead:** Extract each section into its own `.astro` file. `index.astro` becomes a clean composition of 6-8 imports.

### Anti-Pattern 4: Tailwind Class Duplication Instead of Components

**What people do:** Copy-paste long Tailwind class strings across multiple similar elements (e.g., repeating card styles for each service).
**Why it's wrong:** Inconsistency risk. One card gets updated, others don't. Violates DRY.
**Do this instead:** Extract repeated class patterns into Astro components (`Card.astro`, `SectionHeader.astro`). The component encapsulates the Tailwind classes.

### Anti-Pattern 5: Ignoring Image Optimization

**What people do:** Use raw `.png` or `.jpg` files directly in `public/` without optimization.
**Why it's wrong:** Large images are the primary performance killer for static sites. A 2MB hero image destroys load time.
**Do this instead:** Use `.webp` format. Use Astro's built-in `<Image />` component from `astro:assets` for automatic optimization (resize, format conversion, lazy loading). Place source images in `src/assets/` instead of `public/` to enable Astro's image pipeline.

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| Single-page (current) | Current architecture is perfect. No adjustments needed. |
| Multi-page (blog, cases) | Add `src/pages/blog/` with dynamic routes. Add content collections with Markdown/MDX. Layout already supports this via `<slot />`. |
| CMS-managed content | Replace `src/data/*.ts` with headless CMS (Strapi, Sanity). Astro fetches at build time. Component layer stays identical. |
| Multilingual (pt/en) | Add i18n routing via Astro's built-in i18n or manual `/en/` prefix pages. Data files get language variants. |

### Scaling Priorities

1. **First growth:** Adding a blog or case studies page. The layout/component architecture already supports this -- add new pages that reuse existing components.
2. **Second growth:** CMS integration. The `src/data/*.ts` pattern is designed to be swappable with API calls to a headless CMS with minimal refactoring.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| Google Fonts | `<link>` in BaseLayout `<head>` or `@import` in global.css | Prefer `<link rel="preconnect">` + `<link>` for performance |
| Google Analytics / Tag Manager | Script tag in BaseLayout `<head>` with `is:inline` | Add only in production via environment variable check |
| Contact form backend (future) | Form `action` attribute pointing to external service | Formspree, Netlify Forms, or similar. Current phase: layout only, no backend |
| Hosting (Vercel/Netlify/Cloudflare Pages) | `astro build` outputs to `dist/`. Deploy is a static file upload. | All three support Astro natively with zero config |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| Data files <-> Sections | Direct TypeScript import | Type-safe, build-time only |
| Sections <-> UI Components | Astro props (one-way) | Parent passes data down, no upward flow |
| Layout <-> Page | `<slot />` composition | Page injects content into layout slot |
| Nav <-> Sections | HTML anchor links (`#id`) | No JavaScript needed. Browser-native behavior |

## Sources

- [Astro Project Structure - Official Docs](https://docs.astro.build/en/basics/project-structure/)
- [Astro Components - Official Docs](https://docs.astro.build/en/basics/astro-components/)
- [Tailwind CSS + Astro Installation - Tailwind Docs](https://tailwindcss.com/docs/installation/framework-guides/astro)
- [Astro + Tailwind Integration - Astro Docs](https://docs.astro.build/en/guides/integrations-guide/tailwind/)
- [AstroWind Template (Astro + Tailwind reference architecture)](https://astrowind.vercel.app/)
- [Astro Landing Page Template (mhyfritz)](https://github.com/mhyfritz/astro-landing-page)

---
*Architecture research for: Viden Consulting institutional website*
*Researched: 2026-02-16*
