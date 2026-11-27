# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary users: Indonesian & English-speaking business owners, clinic/brand founders, and operational teams evaluating AppVibe Studio (`appvibe.web.id`) before commissioning a website, web app, or internal portal.
- Secondary evaluator role: Prospective clients opening each portfolio project and expecting to experience an authentic, fully functional business website rather than a stripped-down agency template.

## Product Purpose

AppVibe Studio is a web and custom software studio founded by Bima Putra Sena. Its portfolio and live showcases exist to prove real product capability—demonstrating how each business niche looks, navigates, informs visitors, and completes real customer tasks (booking, catalog ordering, calculators, dashboards, multi-page navigation) in production quality.

## Positioning

Unlike generic agency portfolios that display static mockups or identical reskinned templates, every AppVibe portfolio entry delivers a standalone, brand-authentic business experience with realistic operational workflows and rich domain data, alongside real production client builds such as `digicubes-sr12`.

## Operating Context

- Bilingual AppVibe showcase (`id` default at `/`, `en` under `/en/`) built with Vite, React, TypeScript, and Tailwind CSS.
- Portfolio entries link to case studies (`/portfolio/:slug`) and live interactive websites (`/demo/:slug` or `/en/demos/:slug`).
- Studio projects use rich, realistic synthetic business data; production client builds (such as `digicubes-sr12`) are preserved intact and clearly distinguished.

## Capabilities and Constraints

- Preserve `digicubes-sr12` (`Kampus Digital — Digicubes Indonesia × Mitra SR12 KHALIFA`) completely intact across data, assets, and `/demo-pages/digicubes-sr12.html`.
- Overhaul all 4 React demos (`company-profile`, `klinik`, `properti`, `webinar-landing`), all 10 static HTML websites (`01`..`10`), and build live interactive websites for the 5 remaining portfolio items (`littlestar`, `lakoku`, `promotor-class`, `zorro-rental`, `fwk-leather`), plus improve the `/portfolio` showcase presentation.
- Every portfolio website must look and operate 100% immersively like an authentic live business website with its own distinct identity, multi-section/multi-view navigation, rich domain dummy data, and working interactive flows—without intrusive mid-page demo banners breaking immersion.
- All image paths must resolve locally (`public/images/...`), with zero broken routes, zero horizontal overflow on desktop/mobile, and passing `npm run typecheck` + `npm run build`.

## Brand Commitments

- Brand: AppVibe Studio (founded by Bima Putra Sena, WhatsApp-first consultation).
- Each individual portfolio website carries its own distinct business brand identity (e.g., Natura Skin Clinic, Nusa Grove Residences, KelasPintar AI, LeadLoop, Banyu Villa, RuangTumbuh Interior, Lunaria Wedding, Satria Print, Kopi Pagi, Mitra Legal, Little Star Child Development Center, Lakoku, PromotorClass, Zorro's Rental Cirebon, FWK Leather Bandung).

## Evidence on Hand

- `src/data/portfolio.ts`: 20 bilingual portfolio items (`id` & `en`).
- `public/images/portfolio/*.webp` (1600×1000) and `public/images/demo/*.webp` (1200×900).
- `public/demo-pages/digicubes-sr12.html`: existing standalone benchmark for a complete, multi-view, domain-authentic business website.

## Product Principles

1. **Authentic business immersion first**: Every portfolio website reads, navigates, and operates like a real business site in production—never like a reskinned agency demo.
2. **Distinct identity per business**: No two portfolio websites share the same visual skeleton, typography pairing, or layout rhythm.
3. **Working workflows with rich data**: Real catalogs, schedules, team rosters, pricing, reviews, calculators, carts, and booking receipts replace static placeholder text.
4. **Honest studio vs client attribution**: Keep AppVibe Studio attribution unobtrusive inside live websites and clearly distinguish Studio Showcase projects from real Client Projects like Digicubes.
