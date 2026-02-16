# Project Research Summary

**Project:** Viden Consulting - Site Institucional
**Domain:** Static institutional website for boutique financial consulting firm (M&A, operational/financial consulting, training) targeting SMEs in Brazil
**Researched:** 2026-02-16
**Confidence:** MEDIUM-HIGH

## Executive Summary

The Viden site is a classic static institutional website for a professional services firm with four key differentiators: strong team credentials (KPMG, banks, FGV, IBMEC, NYU backgrounds), M&A transaction history, and a target market of Brazilian SMEs. Research reveals a straightforward technical approach (Astro static site generator with Tailwind CSS v4) combined with nuanced content strategy challenges specific to boutique consulting firms in Brazil.

The recommended approach prioritizes content-first development to avoid the primary pitfall identified: corporate jargon alienating the SME audience. Unlike typical corporate sites, this requires speaking directly to business owner problems rather than showcasing credentials. The technical stack is simple and well-documented (Astro 5.x + Tailwind v4 + Vercel deployment), but content strategy demands active prevention measures. Single-page architecture is common but creates SEO limitations that should be addressed upfront via multi-page routing, even if the experience feels single-page.

Key risks center on content (corporate language, vague value propositions) rather than technical complexity. The site must balance credibility signals (team bios, transaction history) with accessibility (plain language, client-focused messaging). A layout-only contact form risks becoming permanent decoration if backend integration isn't explicitly planned for phase 2. WhatsApp integration is table stakes for the Brazilian SME market and should be treated as equal priority to the contact form.

## Key Findings

### Recommended Stack

**Core technologies (HIGH confidence):**
- **Astro 5.17.x**: Static site generator designed for content-focused sites, zero client-side JavaScript by default, achieves Lighthouse 100 scores with mature SEO ecosystem
- **Tailwind CSS 4.x**: CSS-first utility framework via `@tailwindcss/vite`, 100x faster build than v3, eliminates config file overhead with `@theme` directive
- **TypeScript 5.x**: Native Astro support, type-safe component props and structured data
- **Node.js 20 LTS**: Astro 5.x runtime requirement (Node 22 LTS if migrating to Astro 6 later)

**SEO and Performance:**
- **@astrojs/sitemap**: Automatic sitemap.xml generation (essential for discovery)
- **astro-seo**: Declarative meta tags, Open Graph, Twitter Cards
- **astro-seo-schema**: JSON-LD structured data for Organization/LocalBusiness rich snippets
- **sharp (built-in)**: Automatic image optimization, WebP/AVIF conversion, responsive srcset

**Deployment:**
- **Vercel (recommended)**: Zero-config Astro support, automatic preview deploys, free SSL/CDN, 100GB bandwidth free tier
- Alternatives: Netlify (if native form handling needed), Cloudflare Pages (unlimited bandwidth)

**Critical version note:** Astro 6 is in beta (requires Node 22+), stick with stable Astro 5.17.x for production. Tailwind v4 uses modern CSS features (no IE11 support), but target audience (Brazilian SME decision-makers) uses modern browsers.

### Expected Features

**Must have (table stakes) — P1 for launch:**
- **Hero with clear value proposition**: 5-second decision window, must communicate "what we do" and "for whom" above fold
- **Services page with outcome focus**: Describe results delivered, not process — avoid methodological jargon
- **About/Story section**: Consultancy is trust-based, clients hire people not companies
- **Team profiles with credentials**: KPMG/FGV/IBMEC/NYU backgrounds are primary credibility asset, but must connect to client problems
- **Functional contact form**: Layout-only acceptable for MVP if WhatsApp is active alternative, but backend integration must be phase 2 (not "someday")
- **CTAs on every page**: Never make visitor wonder "how do I contact them"
- **Mobile-responsive**: 50%+ traffic from mobile, broken mobile = lost credibility
- **Performance optimized**: Sites >3s lose 53% of visitors, critical for Brazilian variable connections
- **HTTPS**: Browser warnings destroy trust in financial services
- **Basic SEO**: Meta tags, Open Graph for social sharing, sitemap.xml

**Should have (competitive advantage) — P2 after validation:**
- **Transaction/case history**: "X deals totaling R$Y" builds credibility instantly (83% of prospects research results before hiring)
- **Client testimonials**: 88% trust testimonials like personal recommendations, increases conversion 30%+
- **Impact metrics**: "+X companies served", "R$Xbi in transactions", "+Y years combined experience"
- **Client logos**: Visual social proof, grayscale for elegance
- **WhatsApp button**: Brazilian SMEs prefer WhatsApp over forms — floating button bottom-right, complementary to form
- **Dedicated service pages**: /consultoria, /m-and-a, /treinamento for SEO and deep-dive per service

**Defer (v2+) — Future consideration:**
- **Insights/Blog section**: Only launch with 5+ articles, never empty — abandoned blog worse than no blog
- **Multi-language (EN)**: Wait for actual international client demand, don't double content effort prematurely
- **Calculators/interactive tools**: High complexity, low value for boutique consulting where service is customized

**Anti-features (avoid entirely):**
- **Live chat/chatbot**: Requires 24/7 monitoring or bad bot experience, impractical for 4-person team
- **Client portal**: Authentication/security complexity disproportionate to MVP, use existing tools (Google Drive)
- **Pricing tables**: Consulting is customized, fixed prices misrepresent value or deter large clients
- **Heavy animations**: Hurts mobile performance, financial consulting isn't creative agency

### Architecture Approach

**Single-file page composition pattern (HIGH confidence):** Astro follows a layered structure where `src/pages/index.astro` imports and composes all sections (Hero, Services, About, Team, Clients, Contact) in visual order. Each section is a standalone `.astro` component that imports reusable UI components (Button, Card, TeamCard) and data from typed TypeScript files (`src/data/services.ts`, `src/data/team.ts`).

**Major components:**
1. **BaseLayout.astro** — HTML shell with `<head>`, SEO meta, Open Graph, fonts, global Nav/Footer, `<slot />` for page content
2. **Section components** — Page-level blocks (Hero, Services, About, Team, Clients, Contact) that compose UI components
3. **UI components** — Reusable primitives (Button, Card, TeamCard, ClientLogo, SectionHeader, FormField)
4. **Data files** — Typed TypeScript arrays/objects decoupling content from presentation

**Key patterns:**
- **Props-driven sections with data files**: Content never hardcoded in components, always imported from `src/data/*.ts` for maintainability
- **Composable layout with slot**: `BaseLayout` owns document structure, pages inject via `<slot />`, trivial to add pages later
- **Tailwind design tokens via config**: Brand colors, fonts, spacing centralized in `tailwind.config.mjs`, referenced via utility classes
- **Build-time static generation**: All data resolution at build time, zero runtime JavaScript unless explicitly opted in

**Structure separates `/sections` from `/components`**: Sections are page-level blocks, components are reusable UI primitives. This makes `index.astro` extremely readable as a visual composition list. Data directory decouples content from presentation, making future CMS migration trivial.

### Critical Pitfalls

1. **Speaking about the company instead of the client** — Hero says "we are experts" when it should say "your business is stuck, we unstick it." PME owner with urgent financial problem doesn't see themselves reflected. Prevention: Every section starts with client problem before Viden credential. Rule: 2 client sentences per 1 Viden sentence. Review all copy with "does the SME owner recognize themselves here?"

2. **Corporate jargon alienating SME audience** — Terms like "buy/sell side advisory", "escrow account", "earn-out", "competency gaps" appear without explanation. SME owner making R$5M/year wants "help renegotiating debt" in plain language. Prevention: Create internal glossary mapping technical terms to neighbor-bar explanations. Test: would you say this in a bar? Avoid passive voice, limit technical terms to 3 per section max with context.

3. **Single-page architecture killing future SEO** — One URL means one ranking opportunity, keyword dilution (consulting + M&A + training all same page), zero internal linking, no service-specific targeting. Prevention: Use Astro multi-page routing from start (/servicos, /equipe, /contato with individual URLs) even if experience feels single-page. Create dedicated pages per service (/consultoria, /m-and-a, /treinamento) for targeted SEO. Decide architecture before first commit — changing single-to-multi-page later is significant refactor.

4. **Contact form as permanent decoration** — Layout-only form never gets backend integration, becomes visual element that doesn't work. Or when integrated, lacks spam protection and inbox fills with garbage. Prevention: Include real form integration as explicit phase 2 deliverable (not vague "v2 someday"). Choose service upfront (Formspree/Netlify Forms/Resend) so layout is compatible. Add honeypot field from start. Pragmatic alternative: WhatsApp button until form works — SMEs prefer WhatsApp anyway.

5. **Minimalist design becoming empty design** — Pursuit of clean aesthetics produces pages with minimal content, lots of whitespace, no social proof, no differentiators. Visitor sees beautiful generic page with no reason to trust or contact. Prevention: Minimalism = every element has purpose, not = few elements. Every section needs: value statement + proof/credential + CTA. Include social proof (client logos, metrics, testimonials). Whitespace gives breathing room between meaningful content, not hiding for lack of content.

**Additional high-impact pitfalls:**
- **Images not optimized**: LCP >4s on mobile, any image >200KB breaks performance — use Astro Image component with WebP/AVIF
- **Missing analytics from launch**: Can't measure or optimize without data, historical data lost forever — install Google Analytics on deploy 1
- **DNS/domain misconfigured**: Site works on hosting subdomain but real domain doesn't point correctly — test videnconsulting.com.br with and without www before announcing

## Implications for Roadmap

Based on research, suggested phase structure prioritizes content strategy and architecture decisions before visual design, with explicit checkpoints to prevent identified pitfalls.

### Phase 1: Foundation & Content Strategy
**Rationale:** Content decisions drive structure. Corporate-to-client language shift and single-vs-multi-page architecture must be decided before any code. These choices are harder to change later and have highest impact on success.

**Delivers:**
- Content strategy document defining tone of voice (SME-accessible, problem-focused)
- Glossary mapping technical terms to plain language
- URL structure and routing plan (multi-page for SEO)
- Wireframes showing information architecture
- Copy for all sections (Hero, Services, About, Team, Contact) reviewed for client-focus

**Addresses (from FEATURES.md):**
- Hero value proposition clarity
- Services described by outcomes not process
- Team bios connecting credentials to client problems

**Avoids (from PITFALLS.md):**
- Corporate jargon alienation (Pitfall #2)
- Company-centric messaging (Pitfall #1)
- Single-page SEO trap (Pitfall #3)

**Research flag:** Likely does NOT need `/gsd:research-phase` — content strategy is domain-specific but well-documented pattern for professional services.

### Phase 2: Technical Foundation
**Rationale:** With content and structure decided, set up Astro project with correct architecture patterns. This creates the skeleton that phases 3-4 will fill with content and styling.

**Delivers:**
- Astro 5.17.x project initialized with Tailwind CSS v4 via @tailwindcss/vite
- Project structure: `/sections`, `/components`, `/data`, `/layouts`, `/pages`
- BaseLayout with SEO meta tags, Open Graph, structured data (JSON-LD)
- Data files scaffolded (`services.ts`, `team.ts`, `clients.ts`) with TypeScript interfaces
- Routing configured for multi-page (/, /servicos, /equipe, /contato)
- Tailwind design tokens defined (brand colors, fonts, spacing)

**Uses (from STACK.md):**
- Astro 5.17.x (Node 20 LTS)
- Tailwind CSS 4.x via Vite plugin
- @astrojs/sitemap for sitemap.xml
- astro-seo for meta tags
- astro-seo-schema for structured data

**Implements (from ARCHITECTURE.md):**
- Props-driven sections with data files pattern
- Composable layout with slot pattern
- Component layer separation (sections vs UI components)

**Avoids (from PITFALLS.md):**
- Hardcoding content in components (makes copy changes require dev)
- Single-page architecture (SEO limitation)
- Missing SEO from start (can't retrofit easily)

**Research flag:** Does NOT need research — Astro + Tailwind setup is well-documented with official guides (HIGH confidence).

### Phase 3: UI Component Library
**Rationale:** Build reusable UI primitives before sections, following dependency order from architecture research. These components encode Tailwind design tokens and will be composed by sections.

**Delivers:**
- Button.astro (primary/secondary variants, reused by Hero and Contact)
- SectionHeader.astro (consistent title + subtitle styling)
- Card.astro (for Services section)
- TeamCard.astro (photo + name + role + bio)
- ClientLogo.astro (single logo with alt text)
- FormField.astro (input/textarea wrapper with label)
- Nav.astro (fixed/sticky navigation with anchor links)
- Footer.astro (copyright, social links)

**Uses (from STACK.md):**
- Tailwind utility classes referencing design tokens
- TypeScript props for type safety

**Implements (from ARCHITECTURE.md):**
- UI component layer (reusable primitives)
- Design token pattern via Tailwind config

**Avoids (from PITFALLS.md):**
- Tailwind class duplication (extract to components instead)

**Research flag:** Does NOT need research — standard Astro component patterns (HIGH confidence).

### Phase 4: Section Development
**Rationale:** Compose UI components into page-level sections with real content from phase 1. Each section imports data files and UI components, implementing the visual hierarchy from wireframes.

**Delivers:**
- Hero.astro (headline, subheadline, CTA button, optional background image)
- Services.astro (grid of service cards with icons and outcome descriptions)
- About.astro (company story, mission, value proposition in client-focused language)
- Team.astro (4 partner profiles with photos, credentials connected to client value)
- Clients.astro (client logo grid, optional metrics/testimonials if available)
- Contact.astro (form layout, WhatsApp button, address/phone/email)

**Addresses (from FEATURES.md):**
- All P1 table stakes features (Hero, Services, About, Team, Contact, CTAs)
- Mobile-responsive layout via Tailwind breakpoints

**Implements (from ARCHITECTURE.md):**
- Section layer composing UI components
- Props-driven data flow from data files

**Avoids (from PITFALLS.md):**
- Empty minimalist design (each section has value + proof + CTA)
- Missing CTAs (button in Hero, repeated in Contact)

**Research flag:** Does NOT need research — straightforward composition (HIGH confidence).

### Phase 5: Assets & Optimization
**Rationale:** With structure and sections complete, optimize images, fonts, and performance. This phase addresses technical performance pitfalls before deployment.

**Delivers:**
- Team member photos converted to WebP/AVIF, optimized with Astro Image component
- Client logos optimized (SVG where possible, or compressed raster)
- Hero background image (if used) optimized and lazy-loaded
- Fonts self-hosted via astro-font or local files in /public/fonts/
- Favicon and apple-touch-icon configured
- Lighthouse audit passing: Performance >90, Accessibility >90, Best Practices >90, SEO 100

**Uses (from STACK.md):**
- Astro built-in sharp for image processing
- astro-font for font optimization
- astro-compress for HTML/CSS/JS minification

**Avoids (from PITFALLS.md):**
- Unoptimized images breaking LCP/mobile performance (Pitfall #6 from technical debt)
- Google Fonts via CDN (FOUT/CLS issues)

**Research flag:** Does NOT need research — Astro image optimization is built-in and well-documented (HIGH confidence).

### Phase 6: Integration & Pre-Launch
**Rationale:** Connect external services and prepare for production deployment. Explicit phase ensures contact form and analytics aren't forgotten (common pitfall).

**Delivers:**
- Contact form backend integration (Formspree/Netlify Forms/Resend)
- WhatsApp floating button with pre-filled message
- Google Analytics or Tag Manager configured with basic events (page views, CTA clicks, form submits)
- Sitemap.xml pointing to production domain (not localhost)
- robots.txt configured
- 404 page designed and tested

**Addresses (from FEATURES.md):**
- Functional contact form (P1 table stakes)
- WhatsApp channel (P2 competitive advantage, but essential for Brazilian SME market)

**Avoids (from PITFALLS.md):**
- Form as permanent decoration (Pitfall #4)
- Missing analytics from launch (Pitfall from "Looks Done But Isn't")
- Spam vulnerability (add honeypot + rate limiting)

**Research flag:** MIGHT need targeted research if choosing less common form service, but Formspree/Netlify Forms patterns are well-documented (MEDIUM confidence).

### Phase 7: Deployment & DNS
**Rationale:** Deploy to production hosting and configure custom domain. Testing phase catches DNS/SSL issues before public announcement.

**Delivers:**
- Deployed to Vercel (or Netlify/Cloudflare Pages)
- Custom domain videnconsulting.com.br configured with CNAME/A records
- SSL certificate active (automatic via hosting)
- www redirect configured
- Preview deployment tested
- Production URL verified accessible

**Uses (from STACK.md):**
- Vercel (recommended) — zero-config Astro support, automatic SSL, free tier 100GB bandwidth

**Avoids (from PITFALLS.md):**
- DNS misconfiguration making site inaccessible on real domain
- HTTPS not configured (browser warnings for financial services site)

**Research flag:** Does NOT need research — Vercel/Netlify Astro deployment is one-click (HIGH confidence).

### Phase 8 (Optional): Social Proof & Polish
**Rationale:** Add competitive advantage features that depend on external content (client permissions, testimonials). Deferred to allow launch without blocking on client approvals.

**Delivers:**
- Client logos (with permissions) in Clients section
- 2-3 client testimonials with names and companies
- Impact metrics (X companies served, R$Y in transactions, Z years combined experience)
- Transaction history (anonymized or with permission)

**Addresses (from FEATURES.md):**
- Client logos (P2 competitive advantage)
- Testimonials (P2, increases conversion 30%+)
- Impact metrics (P2, instant credibility)
- Transaction/case history (P2, strongest differentiator for M&A)

**Avoids (from PITFALLS.md):**
- Empty minimalist design with no proof points
- Launching before any social proof available (if this content is ready, merge into Phase 4)

**Research flag:** Does NOT need research — standard social proof patterns (HIGH confidence).

### Phase Ordering Rationale

1. **Content before code (Phase 1 first)**: Corporate-to-SME language shift and architecture decisions are hardest to change. Getting these wrong undermines everything built later. Research shows jargon alienation and company-centric messaging are top pitfalls for professional services sites.

2. **Foundation before components (Phase 2 before 3)**: Tailwind design tokens and data file structure must exist before components reference them. Architecture pattern research shows clear dependency order.

3. **Components before sections (Phase 3 before 4)**: UI primitives (Button, Card, SectionHeader) are reused by multiple sections. Building in dependency order prevents refactoring loops.

4. **Structure before optimization (Phase 4 before 5)**: Can't optimize images and performance until content and layout are finalized. Premature optimization wastes effort on temporary designs.

5. **Integration before deployment (Phase 6 before 7)**: Testing form submission and analytics in staging prevents "looks done but isn't" syndrome where site deploys with broken contact form.

6. **Launch without social proof (Phase 8 optional)**: Social proof is valuable but shouldn't block launch if client permissions/testimonials are delayed. Better to launch clean site and add proof within 2-4 weeks than delay indefinitely.

### Research Flags

**Phases needing deeper research:**
- **None identified**: All suggested phases use well-documented patterns (Astro components, Tailwind styling, Vercel deployment). Stack research shows HIGH confidence for recommended technologies with official documentation.

**Phases with standard patterns (skip `/gsd:research-phase`):**
- **Phases 2-7**: Astro static site generation, Tailwind component patterns, image optimization, and Vercel deployment all have authoritative official guides and mature ecosystems.
- **Phase 1**: Content strategy for professional services is well-established (speak to client problems, avoid jargon, focus on outcomes). Multiple sources cross-referenced in features and pitfalls research.

**Potential future research needs:**
- If blog/insights section added later (v2+): Research Astro Content Collections and MDX patterns for Markdown-based content.
- If CMS integration desired: Research headless CMS options (Strapi, Sanity) and Astro integration patterns, but this isn't needed for static institutional site.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Astro 5.17.x and Tailwind CSS v4 official docs verified, versions confirmed via npm/GitHub releases, deployment platforms have native Astro support |
| Features | MEDIUM-HIGH | Multiple industry sources (Consulting Success, professional services agencies) cross-referenced for table stakes features; Brazilian SME market patterns (WhatsApp preference) well-documented; anti-features identified via common mistakes articles |
| Architecture | HIGH | Astro project structure from official docs, component patterns from Astro guides, Tailwind design token approach from official framework guide, reference templates (AstroWind) validated patterns |
| Pitfalls | MEDIUM | Content strategy pitfalls (jargon, company-centric) validated across multiple consulting best practices sources; technical pitfalls (single-page SEO, form integration) from domain-specific articles; Brazilian market patterns based on documented preferences |

**Overall confidence:** MEDIUM-HIGH

Research synthesizes authoritative technical sources (official Astro/Tailwind docs, verified npm versions) with cross-referenced professional services best practices. Technical stack is mature and well-documented (HIGH confidence). Content strategy and feature prioritization draw from multiple consulting-specific sources with consistent patterns (MEDIUM-HIGH confidence, risk of cargo-culting best practices without Viden-specific validation).

### Gaps to Address

**Content validation gap**: Research identified what professional services sites should do (client-focused language, outcome-based messaging) but doesn't validate Viden's specific value propositions or differentiation in the Brazilian M&A market. **Mitigation**: Phase 1 (content strategy) should include stakeholder interviews with Viden partners to extract specific client problems they solve and outcomes they've delivered. Don't copy generic consulting language — validate messaging with real examples.

**Brazilian market nuances**: Research confirms WhatsApp preference for SMEs and importance of plain language for non-financial audiences, but doesn't validate specific regional language preferences (Brazilian Portuguese variants, business formality levels). **Mitigation**: Have copy reviewed by someone in Viden's target market (Brazilian SME owner or decision-maker) before launch, not just by finance professionals.

**Social proof availability**: Features research recommends client logos, testimonials, and transaction history as key differentiators, but no visibility into what Viden can actually share given confidentiality constraints. **Mitigation**: Phase 1 should include content audit determining what case examples, client names, and metrics Viden has permission to publish. If limited, plan alternative proof points (industry awards, media mentions, speaking engagements).

**Form integration decision deferred**: Research lists multiple backend options (Formspree, Netlify Forms, Resend) but doesn't recommend one. **Mitigation**: Phase 2 should include form service evaluation based on: (1) spam protection quality, (2) email delivery reliability in Brazil, (3) form field flexibility, (4) free tier limits. Test with real email before production.

**SEO keyword strategy**: Architecture research recommends multi-page structure for SEO but doesn't identify target keywords or search intent for Viden's services in Brazilian market. **Mitigation**: Phase 1 should include basic keyword research (Google Keyword Planner or similar) for "consultoria financeira [cidade]", "assessoria M&A", "consultoria operacional PME" to inform URL structure and meta descriptions.

## Sources

### Primary (HIGH confidence)
- [Tailwind CSS official Astro guide](https://tailwindcss.com/docs/installation/framework-guides/astro) — Tailwind v4 + Astro installation (STACK)
- [Astro official documentation](https://docs.astro.build/en/basics/project-structure/) — Project structure and component patterns (ARCHITECTURE)
- [Astro GitHub releases](https://github.com/withastro/astro/releases) — Version 5.17.2 stable confirmed (STACK)
- [Tailwind CSS GitHub releases](https://github.com/tailwindlabs/tailwindcss/releases) — Version 4.1.18 confirmed (STACK)
- [@astrojs/sitemap npm](https://www.npmjs.com/package/@astrojs/sitemap) — Version 3.7.0 (STACK)

### Secondary (MEDIUM confidence)
- [Consulting Success - 45 Best Consulting Websites 2025](https://www.consultingsuccess.com/best-consulting-websites) — Feature patterns (FEATURES)
- [Consulting Success - 10 Steps to Client-Generating Website](https://www.consultingsuccess.com/consulting-website) — Core pages and pitfalls (FEATURES, PITFALLS)
- [Stratedia - M&A Website Must-Haves](https://stratedia.com/industry/professional-services/mergers-acquisitions/web-design-mergers-acquisitions/) — M&A specific features (FEATURES)
- [Thomas Digital - 40 Best M&A Websites](https://thomasdigital.com/industry/ma-websites) — M&A patterns and deal showcases (FEATURES)
- [Lounge Lizard - Top 10 Financial Website Designs 2026](https://www.loungelizard.com/blog/top-10-best-financial-services-website-designs/) — Design patterns (FEATURES)
- [Tsavo Neal - 11 Best Small Consulting Firm Websites](https://tsavoneal.com/best-small-consulting-firm-websites/) — Small firm specific patterns (FEATURES)
- [Ample WebSol - Single-Page SEO Impact 2025](https://amplewebsol.com/how-single-page-websites-impact-seo-in-2025/) — SEO pitfall (PITFALLS)
- [Network Solutions - One-Page vs Multi-Page](https://www.networksolutions.com/blog/one-page-vs-multi-page-website/) — Architecture decision (PITFALLS)
- [Contentsquare - 14 Common UX Design Mistakes](https://contentsquare.com/guides/ux-design/mistakes/) — UX pitfalls (PITFALLS)
- [AstroWind Template](https://astrowind.vercel.app/) — Reference architecture (ARCHITECTURE)

### Tertiary (LOW confidence)
- Domain knowledge about Brazilian SME market and WhatsApp preference — Widely documented pattern but no single authoritative source (FEATURES, PITFALLS)
- Viden site current state (identified issues: corporate tone, jargon) — From project context, not verified firsthand (PITFALLS)

---
*Research completed: 2026-02-16*
*Ready for roadmap: yes*
