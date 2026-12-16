import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { ServicesPage } from "@/pages/ServicesPage";
import { PortfolioPage } from "@/pages/PortfolioPage";
import { DemoIndexPage } from "@/pages/DemoIndexPage";
import { IndustriesPage } from "@/pages/IndustriesPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { PortfolioDetailPage } from "@/pages/PortfolioDetailPage";
import { BlogIndexPage } from "@/pages/BlogIndexPage";
import { BlogPostPage } from "@/pages/BlogPostPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { TermsPage } from "@/pages/TermsPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { RouteLoader } from "@/components/ui/RouteLoader";
import { LangProvider } from "@/i18n/LangProvider";

const UsesPage = lazy(() =>
  import("@/pages/UsesPage").then((m) => ({ default: m.UsesPage })),
);

const StaticDemoPage = lazy(() =>
  import("@/pages/StaticDemoPage").then((m) => ({ default: m.StaticDemoPage })),
);

const CompanyProfileDemoPage = lazy(() =>
  import("@/pages/demos/CompanyProfileDemoPage").then((m) => ({
    default: m.CompanyProfileDemoPage,
  })),
);
const WebinarLandingDemoPage = lazy(() =>
  import("@/pages/demos/WebinarLandingDemoPage").then((m) => ({
    default: m.WebinarLandingDemoPage,
  })),
);
const KlinikDemoPage = lazy(() =>
  import("@/pages/demos/KlinikDemoPage").then((m) => ({
    default: m.KlinikDemoPage,
  })),
);
const PropertiDemoPage = lazy(() =>
  import("@/pages/demos/PropertiDemoPage").then((m) => ({
    default: m.PropertiDemoPage,
  })),
);
const UmkmErpDemoPage = lazy(() =>
  import("@/pages/demos/UmkmErpDemoPage").then((m) => ({
    default: m.UmkmErpDemoPage,
  })),
);
const SuryaBekuErpDemoPage = lazy(() =>
  import("@/pages/demos/SuryaBekuErpDemoPage").then((m) => ({
    default: m.SuryaBekuErpDemoPage,
  })),
);
const ProgramUmkmPage = lazy(() =>
  import("@/pages/ProgramUmkmPage").then((m) => ({
    default: m.ProgramUmkmPage,
  })),
);

const withSuspense = (
  LazyComp: React.LazyExoticComponent<React.ComponentType>,
) => (
  <Suspense fallback={<RouteLoader />}>
    <LazyComp />
  </Suspense>
);

const idChildren: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: "layanan", element: <ServicesPage /> },
  { path: "portfolio/:slug", element: <PortfolioDetailPage /> },
  { path: "portfolio", element: <PortfolioPage /> },
  { path: "demo", element: <DemoIndexPage /> },
  { path: "demo/company-profile", element: withSuspense(CompanyProfileDemoPage) },
  { path: "demo/webinar-landing", element: withSuspense(WebinarLandingDemoPage) },
  { path: "demo/klinik", element: withSuspense(KlinikDemoPage) },
  { path: "demo/properti", element: withSuspense(PropertiDemoPage) },
  { path: "demo/nusantara-roastery-erp", element: withSuspense(UmkmErpDemoPage) },
  { path: "demo/suryabeku-erp", element: withSuspense(SuryaBekuErpDemoPage) },
  { path: "demo/:slug", element: withSuspense(StaticDemoPage) },
  { path: "industri", element: <IndustriesPage /> },
  { path: "tentang", element: <AboutPage /> },
  { path: "kontak", element: <ContactPage /> },
  { path: "blog/:slug", element: <BlogPostPage /> },
  { path: "blog", element: <BlogIndexPage /> },
  { path: "program-umkm", element: withSuspense(ProgramUmkmPage) },
  { path: "uses", element: withSuspense(UsesPage) },
  { path: "privacy", element: <PrivacyPage /> },
  { path: "terms", element: <TermsPage /> },
];

const enChildren: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: "services", element: <ServicesPage /> },
  { path: "portfolio/:slug", element: <PortfolioDetailPage /> },
  { path: "portfolio", element: <PortfolioPage /> },
  { path: "demos", element: <DemoIndexPage /> },
  { path: "demos/company-profile", element: withSuspense(CompanyProfileDemoPage) },
  { path: "demos/webinar-landing", element: withSuspense(WebinarLandingDemoPage) },
  { path: "demos/klinik", element: withSuspense(KlinikDemoPage) },
  { path: "demos/properti", element: withSuspense(PropertiDemoPage) },
  { path: "demos/nusantara-roastery-erp", element: withSuspense(UmkmErpDemoPage) },
  { path: "demos/suryabeku-erp", element: withSuspense(SuryaBekuErpDemoPage) },
  { path: "demos/:slug", element: withSuspense(StaticDemoPage) },
  { path: "industries", element: <IndustriesPage /> },
  { path: "about", element: <AboutPage /> },
  { path: "contact", element: <ContactPage /> },
  { path: "blog/:slug", element: <BlogPostPage /> },
  { path: "blog", element: <BlogIndexPage /> },
  { path: "umkm-program", element: withSuspense(ProgramUmkmPage) },
  { path: "uses", element: withSuspense(UsesPage) },
  { path: "privacy", element: <PrivacyPage /> },
  { path: "terms", element: <TermsPage /> },
];

export const router = createBrowserRouter([
  {
    element: <LangProvider lang="id" />,
    children: idChildren,
  },
  {
    path: "/en",
    element: <LangProvider lang="en" />,
    children: enChildren,
  },
  { path: "*", element: <NotFoundPage /> },
]);