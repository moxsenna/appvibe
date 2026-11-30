# Gates: AppVibe Studio redesign

OWNS: src/components/home/HomeHero.tsx, src/components/home/StudioInstrument.tsx, src/components/home/StudioTrust.tsx, src/styles/studio-hero.css, src/pages/HomePage.tsx, src/components/home/StudioChapters.tsx, src/styles/studio-chapters.css, src/components/layout/PageShell.tsx, src/data/home.ts, src/components/about/AboutFounder.tsx, public/fonts/onest-*, DESIGN.md, .impeccable/**

Scope: Bilingual homepage redesign, updated founder narrative, existing routes/tracking/demos preserved.

- [x] G1: Desktop and mobile renders put a working project and clear consultation in the opening, with readable pacing through the close.
  EVIDENCE: Impeccable first-viewport in D:\Coding\AppVibe v2, exit 0 at 390x844 and 1440x900; headline and primary CTA fully visible. Final viewport captures in .impeccable/review/final.

- [x] G2: Project switcher, scroll motion, language, navigation and WhatsApp target work; reduced motion remains static.
  EVIDENCE: Chromium verify-home.cjs exit 0, APPVIBE_BROWSER_OK: 320/390/768/1024/1440 in ID and EN. Tested keyboard, loaded images, scroll transform, tilt/reset, reduced motion, local demo navigation. No external send.

- [x] G3: Production compile and build complete.
  CHECK: npm run build && node -e "process.stdout.write('APPVIBE_BUILD_OK')"
  EXPECT: APPVIBE_BUILD_OK
  EVIDENCE: Direct PowerShell execution, cwd D:\Coding\AppVibe v2, npm.cmd run typecheck and npm.cmd run build both exit 0, marker APPVIBE_BUILD_OK matched, job pwsh-f1b05e28d2594672. No persistent gate-check approval created.

- [x] G4: Existing showcase and client demo contracts are preserved; final visual language is documented.
  EVIDENCE: Chromium found project assets and demo iframe; direct local portfolio paths (ID/EN) and Digicubes standalone returned 200. Existing demo files not edited. DESIGN.md and .impeccable/design.json validated by documenter. Toolkit binary lacks finish command; independent read-only review and recapture used instead.
