# Phase 2: Navegacao & Hero - Research

**Researched:** 2026-02-16
**Domain:** Astro static site - Navigation, Hero section, CTA patterns
**Confidence:** HIGH

## Summary

This phase enhances the existing Header.astro component (adding CTA button, mobile menu, scroll-based active state) and builds the Hero section with headline, impact metrics, and call-to-action. A reusable CTA component ensures every section has a visible path to the contact area.

The existing codebase already provides a solid foundation: Header.astro has sticky positioning, nav links as hash anchors, and a mobile menu button placeholder. BaseLayout includes `scroll-smooth` on the html element. The index.astro has all section IDs defined. The work is primarily enhancement and content implementation, not greenfield.

**Primary recommendation:** Keep everything in pure Astro components with Tailwind styling and vanilla JS `<script>` tags for interactivity (mobile menu toggle, scroll spy). No UI framework needed.

## Standard Stack

### Core (already installed - no new dependencies)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Astro | 5.17.x | Static site framework | Already in project |
| Tailwind CSS | 4.1.x | Utility-first CSS | Already in project via @tailwindcss/vite |

### Supporting
No new libraries required. All interactivity (mobile menu, scroll spy) is achievable with vanilla JS in Astro `<script>` tags.

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Vanilla JS scroll spy | IntersectionObserver polyfill | Not needed - IntersectionObserver has 97%+ browser support |
| Vanilla JS mobile menu | Alpine.js or similar | Overkill for a toggle - adds unnecessary dependency |
| Static metrics display | Animated counter library | Out of scope (no heavy animations per requirements) |

**Installation:** None needed. Zero new dependencies.

## Architecture Patterns

### Recommended Component Structure
```
src/
├── components/
│   ├── Header.astro          # Enhanced: CTA button, mobile menu, active state
│   ├── Hero.astro             # NEW: headline, subheadline, metrics, CTA
│   ├── CTAButton.astro        # NEW: reusable CTA component
│   └── Footer.astro           # Existing, unchanged
├── data/
│   ├── services.ts            # Existing (wire in later phases)
│   ├── team.ts                # Existing (wire in later phases)
│   ├── clients.ts             # Existing (wire in later phases)
│   └── metrics.ts             # NEW: hero impact metrics data
├── layouts/
│   └── BaseLayout.astro       # Existing, unchanged
└── pages/
    └── index.astro            # Updated: imports Hero component
```

### Pattern 1: Astro Client-Side Scripts for Interactivity

**What:** Astro processes `<script>` tags in components, bundling them automatically. Scripts run once per page even if the component appears multiple times.

**When to use:** Mobile menu toggle, scroll spy for active nav state.

**Example:**
```astro
<!-- Inside Header.astro -->
<script>
  // Mobile menu toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  menuBtn?.addEventListener("click", () => {
    const isOpen = mobileMenu?.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  // Scroll spy for active nav link
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("nav a[href^='#']");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("text-accent-400", isActive);
            link.classList.toggle("text-neutral-200", !isActive);
          });
        }
      });
    },
    { rootMargin: "-50% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
</script>
```

**Confidence:** HIGH - This is standard Astro pattern per official docs.

### Pattern 2: TypeScript Data File for Metrics

**What:** Follow the established project pattern of TypeScript data files with exported interfaces.

**When to use:** Hero impact metrics (editable placeholders per HERO-02).

**Example:**
```typescript
// src/data/metrics.ts
export interface HeroMetric {
  id: string;
  value: string;       // e.g. "R$3bi+", "200+", "25+"
  label: string;       // e.g. "em transacoes assessoradas"
}

export const heroMetrics: HeroMetric[] = [
  {
    id: "transacoes",
    value: "R$3bi+",
    label: "em transacoes assessoradas",
  },
  {
    id: "clientes",
    value: "200+",
    label: "clientes atendidos",
  },
  {
    id: "experiencia",
    value: "25+",
    label: "anos de experiencia",
  },
];
```

**Confidence:** HIGH - Matches existing data file pattern (services.ts, team.ts, clients.ts).

### Pattern 3: Reusable CTA Button Component

**What:** A single Astro component for the "Fale Conosco" CTA used across all sections (NAV-02).

**When to use:** Header CTA button, Hero CTA button, section CTAs.

**Example:**
```astro
---
// src/components/CTAButton.astro
interface Props {
  variant?: "primary" | "outline" | "nav";
  href?: string;
  class?: string;
}

const {
  variant = "primary",
  href = "#contato",
  class: className = "",
} = Astro.props;

const baseClasses = "inline-flex items-center justify-center font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent-400 focus:ring-offset-2";

const variantClasses = {
  primary: "bg-accent-500 text-white hover:bg-accent-400 px-6 py-3 text-base",
  outline: "border-2 border-accent-500 text-accent-500 hover:bg-accent-500 hover:text-white px-6 py-3 text-base",
  nav: "bg-accent-500 text-white hover:bg-accent-400 px-4 py-2 text-sm",
};
---

<a href={href} class:list={[baseClasses, variantClasses[variant], className]}>
  <slot>Fale Conosco</slot>
</a>
```

**Confidence:** HIGH - Standard Astro component pattern with Props interface.

### Pattern 4: Scroll Offset for Sticky Header

**What:** The sticky header (h-16 = 4rem) overlaps anchor targets. CSS `scroll-padding-top` on the html element compensates.

**When to use:** Already have `scroll-smooth` on html; add scroll-padding-top alongside it.

**Example:**
```astro
<!-- In BaseLayout.astro -->
<html lang="pt-BR" class="scroll-smooth scroll-pt-20">
```

**Confidence:** HIGH - Standard Tailwind utility. `scroll-pt-20` = 5rem, giving 1rem breathing room above the 4rem header.

### Anti-Patterns to Avoid

- **JavaScript smooth scroll:** Do NOT use `window.scrollTo` or JS-based smooth scroll. The `scroll-smooth` CSS class on `<html>` already handles this natively. JS smooth scroll conflicts with native behavior.
- **Over-componentizing:** Do NOT create separate components for each nav link or each metric card. These are simple repeated elements best handled with `.map()` in the parent component.
- **Framework for toggle:** Do NOT add React/Alpine/etc just for a mobile menu toggle. A vanilla JS event listener is sufficient for a boolean state toggle.
- **Animated counters:** Out of scope per requirements (no heavy animations). Display metrics as static text.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Smooth scrolling | JS scroll library | `scroll-smooth` CSS class | Already on `<html>`, native, zero JS |
| Scroll spy | Custom scroll event listener | IntersectionObserver API | Performant, no scroll jank, built-in browser API |
| Responsive menu | Complex state management | `classList.toggle("hidden")` | Single boolean state, vanilla JS is perfect |
| Focus management | Custom focus trap | Native `focus:ring` + semantic HTML | Accessibility comes free with proper HTML |

**Key insight:** This is a static marketing site with minimal interactivity. Every problem can be solved with native browser APIs and Tailwind utilities. Adding any JS library would be over-engineering.

## Common Pitfalls

### Pitfall 1: Sticky Header Covering Anchor Targets
**What goes wrong:** Clicking a nav link scrolls to the section, but the sticky header covers the section heading.
**Why it happens:** `scroll-smooth` scrolls to the element's top edge, which is under the fixed header.
**How to avoid:** Add `scroll-pt-20` (or equivalent scroll-padding-top) to the `<html>` element. The value should be slightly larger than the header height (h-16 = 4rem, so use 5rem).
**Warning signs:** Section headings are hidden behind the header when clicking nav links.

### Pitfall 2: Mobile Menu Not Closing on Link Click
**What goes wrong:** User taps a nav link in the mobile menu, page scrolls to section, but menu stays open covering content.
**Why it happens:** Only the hamburger button toggles the menu; clicking a link inside doesn't close it.
**How to avoid:** Add click listeners to mobile nav links that close the menu after navigation.
**Warning signs:** Menu remains visible after selecting a link on mobile.

### Pitfall 3: Hero Text Contrast on Dark Background
**What goes wrong:** Subheadline or metrics text is hard to read against the primary-500 (#1a365d) background.
**Why it happens:** Using `text-neutral-200` or similar light gray that doesn't have enough contrast ratio.
**How to avoid:** Use `text-white` for headlines and `text-neutral-100` or `text-neutral-200` for secondary text. Verify contrast ratio meets WCAG AA (4.5:1 for normal text, 3:1 for large text). Against #1a365d, white (#ffffff) passes easily.
**Warning signs:** Text feels "washed out" or hard to read.

### Pitfall 4: CTA Button Accessibility
**What goes wrong:** CTA buttons look clickable but lack proper focus states or screen reader labels.
**Why it happens:** Focusing only on visual design without keyboard/screen reader testing.
**How to avoid:** Use `<a>` elements (not `<button>`) for navigation CTAs. Include `focus:ring` utilities. Ensure link text is descriptive ("Fale Conosco" is fine - it communicates action).
**Warning signs:** Tab key doesn't visually highlight CTAs; screen reader doesn't announce destination.

### Pitfall 5: Metrics Without Context
**What goes wrong:** Numbers like "3bi+" or "200+" displayed without clear labels make no sense to visitors.
**Why it happens:** Designing metrics as big numbers with tiny labels that get lost.
**How to avoid:** Each metric needs: large value + clear descriptive label. Layout should give equal visual weight to both. Consider "R$3bi+ em transacoes assessoradas" format.
**Warning signs:** A first-time visitor cannot understand what a metric means in under 2 seconds.

### Pitfall 6: Duplicate navLinks Arrays
**What goes wrong:** Header.astro and Footer.astro both define `navLinks` arrays independently. Changes to one don't propagate.
**Why it happens:** Copy-paste during initial scaffold.
**How to avoid:** Extract nav links to a shared data file (e.g., `src/data/navigation.ts`) and import in both Header and Footer. This phase is a good time to do this since Header is being enhanced.
**Warning signs:** Nav links in header and footer are out of sync.

## Code Examples

### Hero Section Layout
```astro
---
// src/components/Hero.astro
import CTAButton from "./CTAButton.astro";
import { heroMetrics } from "../data/metrics";
---

<section id="hero" class="py-section bg-primary-500 text-white">
  <div class="max-w-container mx-auto px-spacing-container text-center">
    <!-- Headline - focused on client PME problem -->
    <h1 class="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4 max-w-4xl mx-auto">
      Sua empresa merece crescer com estrategia e seguranca
    </h1>

    <!-- Subheadline - Viden's value proposition -->
    <p class="text-lg md:text-xl text-neutral-200 max-w-2xl mx-auto mb-8">
      Consultoria empresarial especializada em PMEs. Diagnosticamos, planejamos e
      executamos para transformar desafios em resultados concretos.
    </p>

    <!-- CTA -->
    <CTAButton variant="primary" class="mb-12">
      Fale Conosco
    </CTAButton>

    <!-- Impact Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/20">
      {heroMetrics.map((metric) => (
        <div class="text-center">
          <p class="font-heading text-3xl md:text-4xl font-bold text-accent-400">
            {metric.value}
          </p>
          <p class="text-sm md:text-base text-neutral-200 mt-1">
            {metric.label}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>
```

### Enhanced Header with CTA and Mobile Menu
```astro
---
// src/components/Header.astro
import CTAButton from "./CTAButton.astro";
import { navLinks } from "../data/navigation";
---

<header class="sticky top-0 z-50 bg-primary-500/95 backdrop-blur-sm shadow-md">
  <div class="max-w-container mx-auto px-spacing-container flex items-center justify-between h-16">
    <a href="/" class="font-heading text-2xl font-bold text-white tracking-wide">
      VIDEN
    </a>

    <!-- Desktop nav -->
    <nav class="hidden md:flex items-center gap-6">
      {navLinks.map((link) => (
        <a
          href={link.href}
          class="text-sm font-medium text-neutral-200 hover:text-accent-400 transition-colors"
        >
          {link.label}
        </a>
      ))}
      <CTAButton variant="nav">Fale Conosco</CTAButton>
    </nav>

    <!-- Mobile menu button -->
    <button
      class="md:hidden text-white p-2"
      aria-label="Abrir menu"
      aria-expanded="false"
      id="mobile-menu-btn"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  </div>

  <!-- Mobile menu panel -->
  <div id="mobile-menu" class="hidden md:hidden bg-primary-600 border-t border-primary-400">
    <nav class="flex flex-col px-spacing-container py-4 gap-3">
      {navLinks.map((link) => (
        <a
          href={link.href}
          class="mobile-nav-link text-sm font-medium text-neutral-200 hover:text-accent-400 transition-colors py-2"
        >
          {link.label}
        </a>
      ))}
      <CTAButton variant="primary" class="mt-2 text-center">Fale Conosco</CTAButton>
    </nav>
  </div>
</header>

<script>
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  // Toggle mobile menu
  menuBtn?.addEventListener("click", () => {
    const isHidden = mobileMenu?.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu?.classList.add("hidden");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll spy: highlight active nav link
  const sections = document.querySelectorAll("section[id]");
  const allNavLinks = document.querySelectorAll("a[href^='#']");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          allNavLinks.forEach((link) => {
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("text-accent-400");
              link.classList.remove("text-neutral-200");
            } else if (!link.closest(".mobile-menu") && link.getAttribute("href")?.startsWith("#")) {
              link.classList.remove("text-accent-400");
              link.classList.add("text-neutral-200");
            }
          });
        }
      });
    },
    { rootMargin: "-20% 0px -70% 0px" }
  );

  sections.forEach((s) => observer.observe(s));
</script>
```

### Shared Navigation Data
```typescript
// src/data/navigation.ts
export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "#hero", label: "Home" },
  { href: "#servicos", label: "Servicos" },
  { href: "#sobre", label: "Quem Somos" },
  { href: "#equipe", label: "Equipe" },
  { href: "#contato", label: "Contato" },
];
```

### Section CTA Pattern (for NAV-02)
```astro
---
// Example usage in a section - pattern to repeat in each section
import CTAButton from "../components/CTAButton.astro";
---

<section id="servicos" class="py-section">
  <div class="max-w-container mx-auto px-spacing-container">
    <h2 class="font-heading text-3xl font-bold text-primary-500 mb-8 text-center">
      Nossos Servicos
    </h2>
    <!-- section content -->
    <div class="text-center mt-12">
      <CTAButton variant="outline">
        Fale Conosco
      </CTAButton>
    </div>
  </div>
</section>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| JS smooth scroll libraries | CSS `scroll-behavior: smooth` | 2020+ (now universal) | Zero JS needed |
| jQuery scroll spy | IntersectionObserver API | 2019+ (97%+ support) | Native, performant |
| CSS-only hamburger menus (checkbox hack) | Vanilla JS toggle with aria | Current best practice | Better accessibility |
| Animated counter libraries | Static display for MVP | N/A | Simpler, faster, no FOUC |

**Deprecated/outdated:**
- jQuery-based scroll plugins: Unnecessary weight for simple scroll behavior
- position: fixed + JS offset calculation: Use CSS `scroll-padding-top` instead

## Open Questions

1. **Hero headline copy**
   - What we know: Must focus on client PME problem and Viden's value proposition (HERO-01)
   - What's unclear: Exact wording is not specified in requirements; the current placeholder is "Transformamos desafios em resultados"
   - Recommendation: Use compelling copy from the existing data files (team bios mention "R$3bi+ em transacoes", "25+ anos") as inspiration. Planner should define headline text in the plan or mark it as placeholder to be refined.

2. **Metric values for Hero**
   - What we know: Must be editable placeholders (HERO-02), real metrics added later
   - What's unclear: Which specific metrics to display
   - Recommendation: Use 3 metrics derived from team.ts data: "R$3bi+" (transactions), "200+" (clients - placeholder), "25+" (years experience). Store in metrics.ts data file for easy editing.

3. **Logo - text vs image**
   - What we know: Current header uses text "VIDEN" as logo
   - What's unclear: Whether a real logo image will be provided
   - Recommendation: Keep text logo for now. It works well and avoids image dependency. Can be swapped later.

## Sources

### Primary (HIGH confidence)
- Existing codebase analysis (Header.astro, index.astro, BaseLayout.astro, global.css, data files)
- [Astro Client-Side Scripts docs](https://docs.astro.build/en/guides/client-side-scripts/) - Script processing and bundling behavior
- IntersectionObserver API - MDN (well-established browser API, 97%+ support)

### Secondary (MEDIUM confidence)
- [Hero Section Design Best Practices 2025-2026](https://www.perfectafternoon.com/2025/hero-section-design/) - Layout patterns, CTA placement
- [Landing Page Best Practices](https://landingi.com/landing-page/41-best-practices/) - Metrics display, above-the-fold requirements

### Tertiary (LOW confidence)
- None. All research for this phase is based on established patterns and existing codebase.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - No new dependencies, all patterns use existing Astro + Tailwind
- Architecture: HIGH - Follows established project patterns (data files, component structure)
- Pitfalls: HIGH - Well-known issues with sticky headers and anchor navigation
- Code examples: HIGH - Based on existing codebase patterns and standard Astro component authoring

**Research date:** 2026-02-16
**Valid until:** 2026-06-16 (stable patterns, no fast-moving dependencies)
