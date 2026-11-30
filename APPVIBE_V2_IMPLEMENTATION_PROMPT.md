# AppVibe V2 — Local Repository Implementation Prompt

You are the implementation agent working inside the **existing local AppVibe repository**.

Your mission is to implement the approved **AppVibe V2 website redesign** into the real production codebase.

This is not a greenfield project.

Do not throw away working product functionality.

Do not merely reskin the old components.

You must migrate the current site to the approved V2 design while preserving the valuable product/content/SEO/demo/i18n foundations already in the repository.

---

## REQUIRED INPUTS

Before making changes, read in this order:

1. `/DESIGN.md`
2. the attached/reference approved **AppVibe Studio Website V2 HTML prototype**
3. `README.md`
4. `src/data/portfolio.ts`
5. `src/data/demos.ts`
6. `src/data/services.ts`
7. `src/data/industries.ts`
8. `src/data/process.ts`
9. `src/data/faq.ts`
10. current route/page/layout structure
11. `src/i18n/*`
12. current SEO/meta/JSON-LD utilities
13. `tailwind.config.ts`
14. `src/styles/globals.css`
15. existing assets under `public/images/**`

Also inspect any repository-local agent instructions such as `AGENTS.md`, `CLAUDE.md`, or equivalent before editing.

---

# 1. NON-NEGOTIABLE DESIGN AUTHORITY

`/DESIGN.md` is the visual source of truth.

The approved Claude Design HTML is a **high-fidelity visual/composition reference**, not code to copy verbatim.

Do NOT paste its generated inline-style markup into production.

Translate the design into:

- maintainable React components,
- TypeScript,
- the existing routing architecture,
- Tailwind/CSS tokens,
- reusable project patterns,
- responsive layout primitives.

Where the prototype and legacy styles disagree, `/DESIGN.md` wins.

Where the prototype and factual portfolio data disagree, repository data wins.

Where old design documentation conflicts with `/DESIGN.md`, the old design documentation is legacy.

---

# 2. FIRST: AUDIT BEFORE EDITING

Before implementation, inspect the codebase and write a short migration plan.

Identify:

- current homepage sections and which should be deleted/replaced/reused,
- current layout/header/footer components,
- current Portfolio/Karya pages,
- case-study page,
- Services page,
- Industries page,
- About page,
- Contact page,
- Blog index/post layout,
- demo index/detail routes,
- current i18n route behavior,
- SEO/meta/JSON-LD behavior,
- WhatsApp CTA behavior,
- current portfolio image mapping,
- all legacy style classes still in use.

Do not start by changing colors.

Understand the site architecture first.

---

# 3. CREATE A SAFE IMPLEMENTATION BRANCH

Unless the user already placed you on an explicit feature branch, create/use:

`feat/appvibe-v2`

Do not implement directly on the main production branch unless explicitly instructed.

Keep commits coherent and reversible.

Suggested stages:

1. `chore(design): add AppVibe V2 tokens and typography`
2. `feat(layout): rebuild V2 header navigation and footer`
3. `feat(home): implement AppVibe V2 homepage`
4. `feat(work): rebuild Karya archive and project presentation`
5. `feat(capabilities): migrate capabilities and industries`
6. `feat(case-study): rebuild case study layout`
7. `feat(content): migrate about contact and resource shell`
8. `fix(responsive): complete mobile tablet accessibility pass`
9. `chore(cleanup): remove legacy visual utilities`
10. `fix(qa): production audit`

Adapt commit boundaries to actual repository structure.

---

# 4. PRESERVE PRODUCT EQUITY

Do not break or remove:

- Indonesian site,
- English site,
- language route behavior,
- portfolio content inventory,
- portfolio detail routes,
- live demos,
- demo index/detail routes,
- blog/resources,
- existing valid SEO metadata,
- canonical/hreflang behavior,
- sitemap generation,
- JSON-LD,
- WhatsApp/contact behavior,
- optional Supabase demo fallback/behavior,
- existing working analytics hooks where present.

The visual rewrite is not permission to simplify the application into a static mockup.

---

# 5. REBUILD THE VISUAL FOUNDATION

The existing Tailwind configuration and global CSS contain legacy AppVibe V1 visual DNA.

You must migrate them.

## Legacy elements to remove/deprecate when no longer referenced

- navy / blue / violet / cyan brand palette,
- hero mesh,
- hero gradient,
- CTA gradients,
- glow shadows,
- glass shadows,
- grid background pattern,
- float/pulse-glow animations,
- `.glass-card`,
- `.glass-card-light`,
- `.mesh-hero`,
- `.premium-eyebrow`,
- `.premium-eyebrow-dark`,
- `.bento-card`,
- `.showcase-card`,
- `.hero-parallax`.

Do not leave dead V1 visual utilities after migration unless a still-active isolated demo intentionally depends on them.

Important:
Do not unintentionally restyle independent `/demo` products if they use their own CSS/design.

## Implement V2 tokens

Core values:

- canvas: `#F6F7F8`
- surface: `#FFFFFF`
- ink: `#12161B`
- body: `#3A3F45`
- secondary: `#4B5057`
- muted: `#6B6F76`
- border: `#DCDEE1`
- border-soft: `#E6E8EA`
- signal teal: `#4B7F88`
- signal-on-dark: `#7FB3BC`
- dark: `#12161B`
- dark-border: `#2C3238`
- dark-body: `#D5D9DD`
- dark-muted: `#8F959C`

Use semantic token names.

Do not retain V1 names such as `brand-violet` as aliases for unrelated new colors.

---

# 6. TYPOGRAPHY

Implement:

### Newsreader
For editorial/display moments only.

### Public Sans
Main functional/body/UI typeface.

### IBM Plex Mono
Metadata/status/project-number/technical annotation only.

Load fonts efficiently.

Do not use Newsreader on every heading.

Do not use mono for long paragraphs.

Use the fluid scale and hierarchy defined in `/DESIGN.md`.

---

# 7. REBUILD HOMEPAGE COMPOSITION

The current homepage component sequence is legacy.

Do not just restyle:

- `ProblemSection`
- `SolutionSection`
- `ServicesSection`
- etc.

The approved V2 homepage narrative is different.

Implement approximately:

## A. Hero

Eyebrow:

`Website · Produk digital · Software custom`

Headline:

`Bisnis Anda punya cara kerja sendiri. Softwarenya harus mengikuti.`

Supporting meaning:
AppVibe designs/builds products from customer-facing websites and portals to internal operational software.

Primary CTA:
`Lihat Karya & Demo`

Secondary CTA:
`Ceritakan proses bisnis Anda`

Use repository i18n patterns so English content is not hard-coded into Indonesian components.

## B. Two-world bridge

`01 · Yang dilihat pelanggan`

`02 · Yang dipakai tim Anda`

This section is essential.

On mobile:
- stack intentionally,
- replace desktop vertical divider with horizontal divider,
- preserve visual hierarchy.

## C. Strong work early

Show real AppVibe work immediately after the capability bridge.

## D. Featured portfolio hierarchy

One dominant project.

Then editorial project rows.

Then smaller secondary work.

Do not turn everything into equal cards.

## E. Dark deep-dive project section

Use the approved inverse section concept:

`Masalah → yang dibangun → catatan`

Use real portfolio data.

## F. Capabilities/custom software

Explain both customer-facing and internal systems.

## G. Industries/use cases

Problem-led editorial treatment.

## H. Process

Reassuring/non-technical.

## I. Founder/studio trust

Human and factual.

## J. Final consultation CTA

Low-friction WhatsApp-first conversion.

Do not re-add generic Problem/Solution filler simply because old components existed.

---

# 8. REAL PORTFOLIO ASSET MIGRATION — DO THIS LOCALLY

The approved design prototype intentionally used visual placeholders.

Now that you are inside the real repository, replace those placeholders with real work.

Audit:

- `public/images/portfolio/`
- `public/images/demo/`
- `public/images/demos/`
- `public/images/about/`
- relevant image paths in `src/data/portfolio.ts`
- relevant demo metadata.

Map the best visual to each project.

Do not use a random image merely because it exists.

For each project choose intentional crops/aspect ratios.

### Presentation rule

Website:
- real full-page/section screenshot.

Internal dashboard:
- raw interface or useful detail crop.

Landing page:
- campaign section/full page.

Mobile:
- device context only if useful.

Do not place every screenshot in identical fake browser chrome.

No diagonal placeholder patterns should remain in production when real assets exist.

If a specific project genuinely has no suitable visual:
- create a restrained neutral fallback,
- mark it clearly in your implementation notes,
- do not fabricate a fake screenshot.

---

# 9. KARYA / PORTFOLIO PAGE

Do not leave the entire portfolio as:

`repeat(auto-fit, minmax(...))`

Use hierarchy.

Recommended:

1. featured work,
2. major editorial rows,
3. secondary work,
4. denser archive.

Filtering may remain if it improves discovery.

Keep clear actions:

- `Studi Kasus →`
- `Buka Demo ↗`

Use transparent project status:

- Studio Project
- Client Project
- Concept
- Interactive Demo

Do not imply studio projects are paid clients.

Do not use “pekerjaan” as portfolio terminology.

Use:

- Karya
- Proyek
- Studi Kasus
- Demo

If an existing label says:
`15 pekerjaan dipublikasi`

replace with a factually clear equivalent such as:
`15 demo & studi kasus`

only if the number is accurate.

---

# 10. FLAGSHIP INTERNAL SYSTEM NAMING

Do not use:

`LeadFlow CRM Lite`

The word “Lite” unnecessarily narrows AppVibe’s perceived capability.

Rename the presentation to the best accurate option based on current demo content:

Preferred candidates:

- `LeadFlow CRM`
- `LeadFlow Operations`
- `LeadFlow Sales Operations`

Do not rename routes/IDs blindly if doing so would break stable URLs.

Presentation label may change independently from internal slug when appropriate.

---

# 11. CAPABILITIES

Use the approved capability architecture.

Customer-facing:

1. Website bisnis & company profile
2. Landing page campaign
3. Aplikasi pelanggan & portal
4. Produk digital & SaaS

Internal:

5. Sistem operasional & workflow
6. Manajemen customer & sales
7. Data perusahaan & reporting
8. Integrasi & automation

Prefer editorial rows/indexes.

Do not convert these into eight identical rounded cards.

Use existing structured repository data where possible.

If the current `services.ts` schema cannot express V2 cleanly, refactor the data shape carefully rather than duplicating content inside JSX.

---

# 12. INDUSTRIES

Use current industry data.

Present:

industry → problem → solution/use case → related work

Avoid icon-grid boilerplate.

Make it easy for a business owner to imagine:

“AppVibe could build this for my workflow.”

---

# 13. CASE STUDY PAGE

Rebuild the reusable case-study presentation around:

- project identity,
- project status,
- context,
- business problem,
- solution,
- what was built,
- user flow,
- project screens,
- business value,
- notes,
- live demo CTA,
- consultation CTA.

Keep it business-readable.

Do not make technology stack the hero.

Use real screenshots from repository assets.

Do not put every screen inside the same laptop/browser mockup.

---

# 14. SERVICES / CAPABILITIES PAGE

The page must answer:

- what problem this solves,
- what AppVibe can build,
- examples/use cases,
- related work,
- how to start.

Avoid six/eight identical feature cards.

Use V2 editorial composition.

---

# 15. ABOUT

Preserve factual founder/studio information.

Preferred framing:

`Diskusi langsung dengan orang yang merancang dan membangun proyek Anda.`

Avoid permanently locking the business into:
`tidak ada account manager`
or other claims that become false if AppVibe grows.

Do not fabricate team/office/awards.

Use real founder imagery if available and suitable.

---

# 16. CONTACT

Primary path should remain WhatsApp-oriented.

CTA language:

`Ceritakan kebutuhan`

The page must reassure visitors they do not need a formal technical brief.

Keep any form concise.

Preserve existing contact safeguards and contextual WhatsApp templates where useful.

---

# 17. BLOG / RESOURCES

Migrate the blog shell to V2.

Do not destroy long-form readability.

Remove V1 visual leakage where appropriate:

- blue gradient accents,
- excessive rounding,
- card shadows,
- legacy brand-blue dependency.

Keep code blocks, tables, article content, and existing blog build pipeline working.

Do not rewrite article content as part of this design migration unless necessary for broken UI.

---

# 18. RESPONSIVE IMPLEMENTATION — P0

Do not use one generic CSS rule that collapses every grid.

Create intentional responsive behavior.

Verify at:

- 390 × representative mobile height
- 430 × representative mobile height
- 768 × representative tablet height
- 1280 desktop
- 1440 desktop

### Mobile checklist

- no horizontal overflow,
- logo/header fits,
- burger works,
- menu closes after navigation,
- language switch is usable,
- hero line breaks feel intentional,
- hero CTA hierarchy is clear,
- two-world block stacks correctly,
- dividers change direction correctly,
- portfolio crops are good,
- metadata order reads naturally,
- no giant arbitrary section gaps,
- forms fit,
- footer fits.

### Tablet checklist

Do not simply inherit mobile one-column layout everywhere.

Use the extra width intentionally.

---

# 19. MOBILE NAVIGATION INTERACTION

Implement accessible menu state.

Required:

- toggle Menu/Tutup,
- close when route destination selected,
- close after consultation CTA navigation,
- Escape closes menu where appropriate,
- focus behavior is reasonable,
- menu button has semantic accessible state,
- `aria-expanded`,
- `aria-controls`,
- language switch remains operable.

---

# 20. MOTION

Remove/avoid legacy gimmicks such as float/parallax hero behavior.

Use restrained motion only.

Respect reduced motion.

Do not add an animation dependency unless necessary.

Preferred easing:

`cubic-bezier(0.2, 0.8, 0.2, 1)`

Avoid making initial page load feel slow.

---

# 21. ACCESSIBILITY

During migration preserve/improve:

- visible focus,
- keyboard support,
- semantic links/buttons,
- correct headings,
- alt text,
- reduced motion,
- touch targets,
- contrast,
- mobile menu semantics,
- language semantics.

Do not turn clickable navigation into non-semantic `<span>` behavior like the prototype.

The prototype is visual reference only.

Production must use proper HTML semantics.

---

# 22. SEO & ROUTING

Do not break:

- localized routes,
- metadata,
- canonical,
- hreflang,
- sitemap,
- JSON-LD,
- demo URLs,
- portfolio URLs,
- blog URLs.

When changing labels such as “Kerja” → “Karya,” do not rename stable routes unnecessarily.

Separate presentation language from route compatibility.

If a route rename would provide material value, implement redirect/backward compatibility rather than silently breaking links.

---

# 23. DATA-FIRST IMPLEMENTATION

Do not duplicate portfolio content inside new React components.

Use/refactor current data modules.

New visual components should consume structured data.

Avoid creating one-off hard-coded project content unless content is truly unique and justified.

---

# 24. COMPONENT STRATEGY

Build V2 primitives only as needed.

Likely useful:

- SiteHeader
- MobileMenu
- LanguageSwitch
- ProjectFeature
- ProjectRow
- ProjectArchiveItem
- ProjectVisual
- ProjectMeta
- ProjectStatus
- CapabilityRow
- IndustryUseCaseRow
- CaseStudyGallery
- ProcessRow
- InverseSection
- ConsultationCTA
- SiteFooter

Reuse current components when their semantics remain good.

Rewrite rather than force-fit components whose internal model is fundamentally V1.

---

# 25. DO NOT REDESIGN THE DEMOS THEMSELVES

The main AppVibe marketing site is being redesigned.

Existing interactive demos are portfolio artifacts and may intentionally have different aesthetics.

Do not globally apply V2 Tailwind/CSS in a way that breaks or homogenizes isolated demo designs.

Audit shared styles carefully.

---

# 26. CLEANUP

After V2 pages are migrated:

- identify unused legacy components,
- identify dead Tailwind tokens,
- identify unused V1 CSS utilities,
- remove them safely,
- remove abandoned imports,
- keep the codebase understandable.

Do not leave both complete V1 and V2 systems active without a reason.

---

# 27. VALIDATION COMMANDS

Use the repository's actual scripts.

At minimum run:

```bash
npm run typecheck
npm run build
```

If changes affect generated SEO/blog outputs, also run the relevant existing scripts, such as:

```bash
npm run sitemap:build
npm run blog:build
```

Do not invent a lint/test command that does not exist.

If the repo gains tests during your work, run them too.

---

# 28. VISUAL QA

If browser automation or screenshot capability is available, capture/review at least:

- homepage 390
- homepage 768
- homepage 1440
- Karya 390
- Karya 1440
- case study 390
- case study 1440
- capabilities 390
- capabilities 1440
- contact 390

Check actual production assets, not placeholders.

Inspect:

- overflow,
- image crops,
- line breaks,
- nav,
- divider behavior,
- CTA position,
- text length in ID and EN,
- focus state,
- hover state,
- empty/edge cases.

---

# 29. NO FAKE PROOF

Never fabricate:

- customers,
- paying-client status,
- testimonials,
- logos,
- user counts,
- conversion uplift,
- revenue,
- awards,
- enterprise certifications,
- project outcomes.

Respect the existing project classification and content truth.

---

# 30. DEFINITION OF DONE

The migration is complete only when:

- V2 design tokens are active,
- legacy V1 visual system is no longer driving main-site screens,
- homepage follows V2 narrative,
- real portfolio assets replace design placeholders,
- Karya archive has hierarchy,
- case studies use the V2 system,
- capabilities and industries are V2,
- About/Contact are V2,
- blog shell no longer visibly belongs to V1,
- ID and EN work,
- mobile 390 is intentionally composed,
- tablet 768 is intentionally composed,
- demo routes still work,
- portfolio routes still work,
- SEO behavior still works,
- typecheck passes,
- production build passes,
- no fake proof was introduced,
- no major accessibility regression is present.

---

# FINAL IMPLEMENTATION PRINCIPLE

Do not optimize for “looks similar to the screenshot.”

Optimize for:

> **the approved AppVibe V2 design implemented faithfully as a maintainable, responsive, production-ready product using the real repository data, routes, demos, and portfolio assets.**

The user should be able to continue adding:

- websites,
- landing pages,
- internal systems,
- mobile apps,
- desktop apps,
- SaaS products,
- AI systems,

without redesigning the AppVibe portfolio architecture again.
