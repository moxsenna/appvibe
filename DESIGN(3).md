# AppVibe Studio — DESIGN.md

> **Status:** AppVibe V2 visual source of truth  
> **Scope:** Main marketing website, portfolio/work archive, case studies, demos presentation, services/capabilities, industries/use cases, about, contact, resources/blog shell  
> **Primary language:** Bahasa Indonesia  
> **Secondary language:** English  
> **Implementation target:** Existing React + TypeScript + Tailwind + Vite repository  
> **Do not use this file to redesign portfolio/demo products themselves.** Each portfolio project may retain its own brand and UI system.

---

## 0. Authority & Source-of-Truth Order

For AppVibe V2 implementation, use the following priority:

1. **`/DESIGN.md` — this document**  
   Final authority for visual language, layout behavior, responsive rules, UI patterns, motion, and design quality.

2. **Approved AppVibe V2 Claude Design prototype**  
   Use as a high-fidelity composition reference. Reproduce its intent and hierarchy, not its generated markup literally.

3. **Current repository data**  
   `src/data/*` remains the factual/content source of truth for portfolio inventory, demos, services, industries, FAQ, process, testimonials, and other existing structured content.

4. **Current routing, i18n, SEO, demo and blog behavior**  
   Preserve working product functionality unless a change is explicitly required by the V2 information architecture.

5. **Legacy AppVibe design documentation and styles**  
   Historical reference only. They do not have visual authority over V2.

### Explicitly deprecated visual language

Do not preserve legacy visual choices merely because they exist in Tailwind or CSS:

- navy / blue / violet / cyan startup palette,
- blue-purple gradients,
- mesh hero backgrounds,
- glowing elements,
- glass cards,
- bento-card patterns,
- generic rounded cards,
- excessive box shadows,
- pill eyebrows,
- floating ornaments,
- decorative background grids,
- repeated three-column SaaS feature grids,
- typewriter/floating/parallax gimmicks.

Legacy utility names may be removed or migrated when no longer used.

---

# 1. Brand Positioning

AppVibe Studio is a **custom software, digital product, and website studio**.

Do not position AppVibe as only:

- a website agency,
- a landing-page service,
- a “light app” builder,
- a mini-app studio,
- a generic AI agency.

AppVibe can design and build digital systems according to the real needs and workflows of a business.

The mental model:

> **From the website customers see to the systems the company runs on.**

Primary positioning territory:

> **Website · Produk digital · Software custom**

Core idea:

> **Bisnis Anda punya cara kerja sendiri. Softwarenya harus mengikuti.**

Supporting meaning:

> AppVibe designs and builds customer-facing digital products and internal business software. The solution should follow the business workflow rather than force the business into a predefined template.

The website must communicate both worlds:

### A. Yang dilihat pelanggan

- company / corporate websites,
- landing pages and campaigns,
- ecommerce,
- booking,
- customer portals,
- member areas,
- SaaS and digital products,
- customer-facing applications.

### B. Yang dipakai tim Anda

- operational systems,
- workflow systems,
- CRM and sales operations,
- approval flows,
- inventory,
- HR/internal administration,
- project and field operations,
- dashboards and reporting,
- integrations,
- automation,
- AI-assisted workflows,
- other custom internal software.

A visitor who only needs a website must still feel immediately welcome.

A company with a unique internal process must also immediately understand that AppVibe is relevant.

---

# 2. Design Character

The AppVibe website should feel like:

> **editorial digital studio × product design practice × custom software consultancy**

Desired qualities:

- thoughtful,
- capable,
- restrained,
- contemporary,
- human,
- technically credible,
- business-aware,
- high-craft,
- calm confidence.

Avoid:

- “creative agency for creative agency’s sake,”
- fashion-editorial abstraction that hurts clarity,
- sterile enterprise consultancy,
- overly futuristic developer portfolio,
- luxury branding that feels inaccessible to SMEs,
- generic SaaS landing page aesthetics.

The design should remain strong when animation is disabled.

---

# 3. Core Design Principles

## 3.1 The work is the brand

Actual portfolio work must be one of the dominant visual materials.

Prefer:

- real screenshots,
- UI crops,
- full-width project imagery,
- interface details,
- real demo photography,
- real AppVibe-created assets.

Do not let generic containers become more visually important than the projects inside them.

## 3.2 Typography creates hierarchy

Use scale, weight, typeface role, line length, and spacing before using decorative effects.

## 3.3 Borders before shadows

Most hierarchy should come from:

- whitespace,
- thin rules,
- surface change,
- typography,
- scale,
- alignment.

Shadows are reserved for functionally floating elements.

## 3.4 Containment must be earned

Do not put every block inside a card.

Use cards/containers only when they improve understanding or interaction.

## 3.5 Editorial rhythm over repeated component grids

Vary section structure:

- large work,
- row,
- split composition,
- full-width statement,
- text index,
- selective grid,
- dark inverse section,
- open whitespace.

Avoid:

> section → 3 cards → section → 3 cards → section → 3 cards

## 3.6 Business clarity before visual cleverness

A non-technical business owner should understand the offer within roughly 5–10 seconds.

---

# 4. Color System

AppVibe V2 uses a **cool-neutral editorial foundation with a restrained muted-teal signal accent**.

Do not reintroduce legacy blue-purple startup colors.

## 4.1 Primary tokens

| Token | Value | Role |
|---|---:|---|
| `--av-bg` | `#F6F7F8` | Main page background |
| `--av-surface` | `#FFFFFF` | Selective raised/contained surface |
| `--av-ink` | `#12161B` | Primary text, dark surface, strong rules |
| `--av-text` | `#3A3F45` | Primary body copy |
| `--av-text-secondary` | `#4B5057` | Supporting copy |
| `--av-muted` | `#6B6F76` | Metadata and tertiary text |
| `--av-border` | `#DCDEE1` | Default hairline |
| `--av-border-soft` | `#E6E8EA` | Quiet separators |
| `--av-accent` | `#4B7F88` | AppVibe signal accent |
| `--av-accent-on-dark` | `#7FB3BC` | Accent on dark surfaces |

## 4.2 Dark/inverse tokens

| Token | Value | Role |
|---|---:|---|
| `--av-dark` | `#12161B` | Inverse section background |
| `--av-dark-border` | `#2C3238` | Hairline on dark |
| `--av-dark-text` | `#F6F7F8` | Primary inverse text |
| `--av-dark-body` | `#D5D9DD` | Body text on dark |
| `--av-dark-muted` | `#8F959C` | Metadata on dark |

## 4.3 Color behavior

The site should be mostly neutral.

Recommended visual ratio:

- ~85–92% neutral/background/ink,
- ~5–10% supporting grayscale surfaces,
- ~2–5% accent.

Accent is for:

- editorial emphasis,
- metadata highlights,
- focused links,
- active states,
- selected small details.

Do not make entire pages teal.

Do not use gradients as brand identity.

No blue-purple gradient CTAs.

---

# 5. Typography

Use three clearly separated roles.

## 5.1 Display / editorial — Newsreader

**Font:** `Newsreader`

Use for:

- homepage hero,
- major editorial statements,
- selected section openers,
- case-study introduction,
- occasional high-impact quotes or transitions.

Do not use Newsreader on every card, every capability, or every small heading.

Suggested weights:

- 300 for very large editorial moments,
- 400 default,
- 500 sparingly.

Italic may be used selectively for one phrase in a major statement.

### Display scale

Use fluid typography rather than fixed desktop values.

Recommended:

```css
--display-xl: clamp(2.5rem, 6vw, 4.875rem);
--display-lg: clamp(2.125rem, 4.5vw, 3.25rem);
--display-md: clamp(1.875rem, 3.4vw, 2.875rem);
```

Hero line-height: `1.00–1.08`.

Large display tracking: approximately `-0.01em` to `-0.025em`.

## 5.2 Functional / body — Public Sans

**Font:** `Public Sans`

Use for:

- body copy,
- navigation,
- buttons,
- capability names,
- project titles where functional clarity matters,
- UI labels,
- forms,
- service content,
- industry content,
- footer.

Suggested weights:

- 400 body,
- 500 navigation/buttons,
- 600 selective project/service headings.

Body line-height: `1.55–1.75`.

Normal body width should usually stay under `65ch`.

## 5.3 Metadata — IBM Plex Mono

**Font:** `IBM Plex Mono`

Use sparingly for:

- project number,
- category,
- status,
- “LIVE DEMO,”
- technical annotations,
- year,
- section index,
- small metadata,
- interface-like labels.

Typical size:

- `10–13px`,
- uppercase optional,
- letter spacing `0.06em–0.14em`.

Do not use mono for long paragraphs.

## 5.4 Type hierarchy rule

A page should not feel like an editorial magazine only.

The ratio should communicate:

> editorial craft + software competence

Large Newsreader moments should be surrounded by enough Public Sans functional content to keep AppVibe grounded in software/product work.

---

# 6. Layout & Grid

## 6.1 Main container

Desktop content maximum:

```css
max-width: 1360px;
```

Recommended outer gutters:

- ≥1440 viewport: `52px`
- 1100–1439: `32px`
- 768–1099: `28–32px`
- 430–767: `22–24px`
- ≤429: `20–22px`

Do not globally assign identical vertical padding to every wrapper.

Each section owns its own vertical rhythm.

## 6.2 Desktop grid

Use a flexible 12-column mental model.

Preferred compositions include:

- `7 / 5`
- `5 / 7`
- `8 / 4`
- `4 / 8`
- `6 / 6`
- `3 / 9`
- full-width
- asymmetric work layouts.

Avoid using `4 / 4 / 4` by default.

## 6.3 Section spacing

Approximate range:

- desktop major section: `72–112px`
- desktop compact transition: `32–56px`
- tablet major section: `64–88px`
- mobile major section: `52–72px`
- mobile compact transition: `28–44px`

Whitespace is part of the identity.

Do not fill empty space with decoration.

---

# 7. Responsive System

Responsive design is not “desktop stacked vertically.”

Target explicitly:

- **390px**
- **430px**
- **768px**
- **1280px**
- **1440px+**

## 7.1 Mobile 390/430

Design intentionally:

- compact sticky header,
- real mobile navigation,
- readable hero with controlled line breaks,
- CTAs stacked or arranged by priority,
- project imagery cropped for mobile rather than simply shrinking,
- metadata order optimized for reading,
- capability sections become editorial rows,
- desktop vertical dividers become horizontal rules,
- touch targets minimum ~44px where interactive,
- no horizontal overflow.

Avoid huge empty gaps caused by desktop section padding.

## 7.2 Tablet 768

Tablet must be a distinct composition, not a broken desktop or oversized mobile.

Use two columns selectively where content allows.

Portfolio imagery can retain more horizontal presence.

Navigation may already use the compact menu depending on real fit.

## 7.3 Desktop

Keep strong editorial asymmetry and generous whitespace.

Do not spread short copy across unnecessarily wide lines.

---

# 8. Navigation

## 8.1 Recommended primary IA

Bahasa Indonesia:

- Kapabilitas
- Karya
- Industri
- Proses
- Tentang
- ID / EN
- **Ceritakan kebutuhan**

English equivalent may use:

- Capabilities
- Work
- Industries
- Process
- About
- ID / EN
- **Tell us what you need**

Exact route labels may be adjusted to fit current route architecture, but the language should remain natural.

## 8.2 “Karya”, not “Kerja”

Use portfolio vocabulary consistently:

- Karya
- Proyek
- Studi Kasus
- Demo

Avoid using **pekerjaan** as the generic noun for portfolio work.

## 8.3 Mobile navigation

Mobile nav must:

- open/close clearly,
- show primary destinations,
- include consultation CTA,
- close automatically after selecting a destination,
- reset menu state after navigation,
- maintain focus/accessibility behavior.

`ID / EN` must act as a clear language control, not decorative text.

---

# 9. Buttons & Links

## 9.1 Primary button

Default:

- dark ink background,
- light text,
- square or near-square geometry,
- strong readable padding,
- no gradient,
- no glow,
- no large radius.

Example role:

> Lihat Karya & Demo

## 9.2 Secondary action

Often an editorial text link with underline/bottom rule.

Example:

> Ceritakan proses bisnis Anda

## 9.3 Consultation CTA

Preferred wording:

> Ceritakan kebutuhan

Avoid:

> Kirim brief

The visitor is not expected to already know the technical specification.

## 9.4 Geometry

Default controls:

- radius `0–4px`,
- up to `6px` only where functional softness improves usability.

Pills only when semantically justified:

- filter,
- status,
- selected category.

Do not make all buttons pills.

---

# 10. Borders, Elevation & Surfaces

## 10.1 Borders

Default:

```css
1px solid var(--av-border);
```

Strong structural rule:

```css
1px solid var(--av-ink);
```

Dark:

```css
1px solid var(--av-dark-border);
```

## 10.2 Shadows

Default:

> none

Allowed for:

- popover,
- dropdown,
- modal,
- temporary overlay,
- other genuinely floating UI.

Avoid permanent card shadows.

## 10.3 Surfaces

Primary page:

`#F6F7F8`

Selective white:

`#FFFFFF`

Dark inverse section:

`#12161B`

Use surface changes intentionally, not every section.

---

# 11. Homepage Composition

The old homepage sequence is deprecated.

Do not automatically preserve:

> Hero → Problem → Solution → Services → Portfolio → Industries → Process → FAQ → CTA

V2 homepage should follow buyer comprehension.

Recommended narrative:

## 11.1 Hero

Eyebrow:

> Website · Produk digital · Software custom

Core statement:

> Bisnis Anda punya cara kerja sendiri. Softwarenya harus mengikuti.

Supporting copy must explain that AppVibe builds from customer-facing websites/products to internal operational systems.

Primary CTA:

> Lihat Karya & Demo

Secondary:

> Ceritakan proses bisnis Anda

## 11.2 Two-world capability bridge

Immediately show:

### 01 · Yang dilihat pelanggan

Explain websites, landing pages, portals, SaaS, customer flows.

### 02 · Yang dipakai tim Anda

Explain internal operations, workflow, sales/CRM, inventory, approval, reporting, automation, AI.

This section is a key AppVibe differentiator.

## 11.3 Show work early

Strong work appears early.

Do not force visitors to read several explanatory sections before seeing capability.

## 11.4 Featured work

Use one dominant project, followed by differently weighted project rows/tiles.

Do not make all featured projects equal.

## 11.5 Deep project/case-study moment

A dark inverse section may explain one project:

> Masalah → yang dibangun → catatan

This is useful for proving product thinking.

## 11.6 Capabilities / custom software

Explain that a project may begin from:

- a business problem,
- an inefficient workflow,
- spreadsheets,
- chat-based coordination,
- an idea,
- a website requirement.

## 11.7 Industries/use cases

Text-led and problem-led.

Avoid generic icon-card industry grids.

## 11.8 Process

Non-technical, reassuring, concrete.

## 11.9 Founder / studio trust

Human, factual, direct.

Preferred sentiment:

> Diskusi langsung dengan orang yang merancang dan membangun proyek Anda.

Avoid statements that permanently lock AppVibe into a one-person operating model.

## 11.10 Final CTA

Low-pressure.

Invite a conversation about the business need.

---

# 12. Karya / Portfolio Index

The Karya page should feel like a **studio work archive**, not ecommerce.

## 12.1 Hierarchy

Recommended:

1. selected/featured work,
2. larger editorial project rows,
3. secondary project groups,
4. denser archive further down.

Do not use only:

```css
repeat(auto-fit, minmax(...))
```

for the entire page.

## 12.2 Project actions

Keep clearly distinct:

- **Studi Kasus →**
- **Buka Demo ↗**

Case Study = reasoning/context.

Demo = interactive experience.

## 12.3 Project state integrity

Projects may be:

- CLIENT PROJECT
- STUDIO PROJECT
- CONCEPT
- INTERACTIVE DEMO

Never fabricate client relationships.

Use labels subtly.

## 12.4 No false proof

Do not present demo/project count as evidence of paying-client volume.

Avoid ambiguous copy such as:

> 15 pekerjaan dipublikasi

Prefer:

> 15 demo & studi kasus

only when factually accurate.

---

# 13. Portfolio Visual Treatment

## 13.1 Production rule

The design prototype may contain placeholders.

**The production site should use real AppVibe portfolio imagery whenever available.**

The local implementation agent must audit:

- `public/images/portfolio/`
- `public/images/demo/`
- `public/images/demos/`
- `public/images/about/`
- related content/data image references.

## 13.2 Project-specific presentation

Do not apply one universal browser mockup.

### Website
Use:

- full-page crop,
- large webpage screenshot,
- selected section composition.

### Dashboard/internal system
Use:

- raw interface,
- full dashboard crop,
- focused detail crop,
- occasional contextual window frame only when useful.

### Mobile app
Use device frame only when it gives meaningful context.

### Desktop app
Use application-window treatment if appropriate.

### Landing page
Use long-page crop or selected campaign moments.

## 13.3 The project itself should dominate

Avoid:

- browser dots everywhere,
- thick fake browser frames,
- decorative mockup shells,
- cards around every screenshot.

---

# 14. Capabilities

Capabilities must explain **business outcomes and systems**, not technology stacks.

Recommended architecture:

## Customer-facing

01. Website bisnis & company profile  
02. Landing page campaign  
03. Aplikasi pelanggan & portal  
04. Produk digital & SaaS

## Internal / operational

05. Sistem operasional & workflow  
06. Manajemen customer & sales  
07. Data perusahaan & reporting  
08. Integrasi & automation

This taxonomy is a strong current direction and should only change for a clear information-architecture reason.

Prefer editorial rows and structured indexes over repeated bordered cards.

---

# 15. Industries

Industry content should communicate business understanding.

Pattern:

> Industry → common business problem → possible digital solution → relevant work

Examples may include:

- klinik & kecantikan,
- properti & konstruksi,
- edukasi & pelatihan,
- jasa profesional,
- restoran & kuliner,
- travel & hospitality,
- B2B & manufaktur,
- SaaS & produk digital,
- UMKM & produk lokal.

Do not invent industry expertise unsupported by current content.

---

# 16. Case Studies

Reusable structure:

1. project identity,
2. status/type,
3. context,
4. business problem,
5. target user,
6. solution,
7. what was built,
8. flow,
9. selected screens,
10. business value,
11. notes / honest limitations,
12. demo CTA where relevant,
13. consultation CTA.

Business owners should understand why the system exists.

Avoid turning case studies into engineering docs.

Technical stack may appear as supporting metadata, not the main story.

---

# 17. Demos

Interactive demos are a key competitive advantage.

The presentation must make clear:

> screenshot ≠ case study ≠ interactive demo

Use visible “LIVE DEMO” or equivalent metadata where appropriate.

Demo routes/functionality should remain intact.

Do not rebuild individual demos simply to match the AppVibe main-site identity.

Each demo can have its own product/brand visual language.

---

# 18. About / Founder

Tone:

- factual,
- human,
- direct,
- credible.

Do not fabricate:

- team size,
- office,
- awards,
- client logos,
- years of operation,
- enterprise scale.

Useful messaging:

> Diskusi langsung dengan orang yang merancang dan membangun proyek Anda.

Focus on:

- understanding the business,
- translating needs into product structure,
- designing,
- building,
- reviewing iteratively.

---

# 19. Contact & Conversion

Primary conversion path:

> WhatsApp consultation

The website should make it safe to approach AppVibe without a formal technical brief.

Useful prompts:

- Ceritakan kebutuhan bisnis Anda.
- Ceritakan proses yang ingin dirapikan.
- Belum tahu bentuk sistemnya? Tidak masalah.

Keep forms concise.

Do not introduce enterprise procurement friction for first contact.

---

# 20. Content & Copy

## 20.1 Voice

Bahasa Indonesia should be:

- natural,
- intelligent,
- direct,
- concise,
- warm,
- business-aware,
- non-technical by default.

## 20.2 Avoid startup clichés

Avoid:

- Transformasi digital bisnis Anda
- Elevate your digital presence
- Unlock your potential
- Transforming ideas into reality
- Next-generation solution
- Innovative digital experience
- Cutting-edge technology
- Seamless digital solutions
- Empowering businesses

Prefer concrete language.

## 20.3 Technology is supporting proof

Do not lead with:

- React,
- API,
- Supabase,
- Cloudflare,
- Vite,
- serverless.

Technology may appear later where it supports credibility.

---

# 21. Motion

Motion is refinement, not spectacle.

Preferred:

- opacity reveal,
- subtle vertical reveal,
- small image hover response,
- navigation state transition,
- gallery transition,
- minimal page transition.

Typical duration:

- micro-interaction: `160–240ms`
- component transition: `220–320ms`
- editorial reveal: `320–520ms`
- large initial hero reveal may reach ~`650ms` if subtle.

Preferred easing:

```css
cubic-bezier(0.2, 0.8, 0.2, 1)
```

Avoid:

- constant floating,
- animated gradient,
- scroll-jacking,
- aggressive parallax,
- typewriter hero,
- motion on every section.

Respect `prefers-reduced-motion`.

---

# 22. Accessibility

Required:

- WCAG-conscious contrast,
- visible focus,
- keyboard navigation,
- semantic buttons/links,
- correct heading hierarchy,
- touch targets around 44px where appropriate,
- accessible mobile menu,
- language-control semantics,
- meaningful image alt text,
- reduced-motion support.

Do not rely on color alone for interactive state.

---

# 23. Performance

AppVibe’s own website should demonstrate good craftsmanship.

Prioritize:

- WebP/AVIF where appropriate,
- explicit image dimensions/aspect ratios,
- responsive images,
- lazy loading below the fold,
- font loading discipline,
- minimal animation dependencies,
- no unnecessary video hero,
- no heavy effect libraries for simple transitions.

Avoid adding a dependency when CSS/React already solves the requirement cleanly.

---

# 24. Blog / Resources

The resource area should inherit AppVibe V2 typography and color system without becoming visually overdesigned.

Blog prose can preserve readable long-form conventions, but migrate away from:

- blue gradient accents,
- large rounded blocks everywhere,
- legacy `brand-*` colors,
- generic shadows.

Keep:

- strong reading width,
- clear heading rhythm,
- usable code blocks,
- tables,
- WhatsApp templates where content requires them.

The blog should feel like the same studio, but optimized for reading.

---

# 25. Component Vocabulary

Create only what the site genuinely needs.

Recommended V2 primitives:

- `SiteHeader`
- `MobileMenu`
- `LanguageSwitch`
- `EditorialEyebrow`
- `PrimaryButton`
- `TextLink`
- `SectionRule`
- `ProjectFeature`
- `ProjectRow`
- `ProjectArchiveItem`
- `ProjectMeta`
- `ProjectStatus`
- `ProjectVisual`
- `CaseStudyGallery`
- `CapabilityRow`
- `IndustryUseCaseRow`
- `ProcessRow`
- `InverseSection`
- `ConsultationCTA`
- `SiteFooter`

Naming may follow existing project conventions.

Do not create components simply to make a design-system showcase.

---

# 26. Tailwind / CSS Migration Guidance

The existing repository contains legacy tokens and utilities.

The V2 implementation should replace them systematically.

## Remove or deprecate when unused

Examples:

- `brand.navy`
- `brand.blue`
- `brand.violet`
- `brand.cyan`
- `hero-gradient`
- `hero-mesh`
- `cta-gradient`
- `grid-pattern`
- glow shadows
- glass shadows
- float animations
- `.glass-card`
- `.glass-card-light`
- `.mesh-hero`
- `.premium-eyebrow`
- `.premium-eyebrow-dark`
- `.bento-card`
- `.showcase-card`
- `.hero-parallax`

Do not keep dead legacy utilities “just in case.”

## Add V2 semantic tokens

Prefer semantic naming such as:

- `canvas`
- `surface`
- `ink`
- `text`
- `muted`
- `hairline`
- `signal`
- `inverse`

Exact Tailwind structure is implementation-defined, but visual values must follow this document.

---

# 27. What Must Be Preserved from the Current Product

Visual redesign must not silently remove product equity.

Preserve unless intentionally superseded:

- Bahasa Indonesia routes/content,
- English routes/content,
- portfolio inventory,
- case-study routes,
- interactive demos,
- demo index,
- blog/resources,
- existing SEO/meta behavior,
- JSON-LD where valid,
- sitemap behavior,
- WhatsApp/contact flows,
- optional Supabase demo behavior,
- accessibility support,
- reduced-motion support.

Design rewrite is not permission to delete working functionality.

---

# 28. Anti-AI-Slop Checklist

Before accepting a screen, reject it if it depends on:

- giant blue/purple gradient headline,
- mesh glow,
- floating blobs,
- glass panels,
- generic dashboard decoration in hero,
- repeated bento grids,
- three cards everywhere,
- pill above every heading,
- icons in circles everywhere,
- excessive radius,
- excessive shadow,
- random abstract illustration,
- fake stats,
- fake client logos,
- fake testimonials,
- oversized gradient CTA.

Ask:

> Could this page belong to 100 generic AI-generated agencies?

If yes, improve it.

---

# 29. Final Quality Tests

## Identity test

Does the site feel recognizably AppVibe rather than a generic studio template?

## Work test

Does actual work dominate over UI chrome?

## Business test

Can a non-technical owner understand the offer quickly?

## Custom-software test

Would a company needing an internal system know AppVibe is relevant?

## Website-client test

Would someone who only needs a website still feel welcome?

## Trust test

Is every project/client/proof claim honest?

## Mobile test

Does 390px feel intentionally composed?

## Tablet test

Does 768px feel intentionally designed?

## Static test

Does the page still feel premium with animations off?

## Conversion test

Is the path clear?

> understand → see work → understand capability → trust → contact

---

# 30. Final Brand Standard

AppVibe V2 should make a prospective client think:

> **“Kalau website mereka sendiri sedetail ini, saya percaya mereka bisa menangani kebutuhan digital bisnis saya.”**

And a company with a custom operational need should think:

> **“Mereka bukan cuma bikin website. Kalau proses internal kami perlu dibuatkan sistem khusus, mereka bisa diajak bicara.”**

That is the quality bar.
