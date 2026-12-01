import {
  Suspense,
  lazy,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { IndustriesPreview } from "@/components/home/IndustriesPreview";
import { StudioTrust } from "@/components/home/StudioTrust";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { TextScramble } from "@/components/motion/TextScramble";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { FAQSection } from "@/components/sections/FAQSection";
import { Container } from "@/components/ui/Container";
import {
  homeCapabilities,
  homeCapabilitiesHeader,
  homeDeepDiveNote,
  homeProcessHeader,
  homeWorlds,
} from "@/data/home";
import { portfolioItems } from "@/data/portfolio";
import { processSteps } from "@/data/process";
import { services } from "@/data/services";
import { pick, type Localized } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import {
  ScrollTrigger,
  ensureMotionPlugins,
  gsap,
  useMotionCapabilities,
} from "@/lib/motion";
import { getPortfolioBySlug } from "@/lib/portfolio";
import { routes } from "@/lib/routes";
import { playUiClick, playUiHover } from "@/lib/sound";
import "@/styles/studio-chapters.css";

const ProjectShaderPlane = lazy(
  () => import("@/components/webgl/ProjectShaderPlane"),
);

type WorkPlate = {
  slug: string;
  name: string;
  detail: Localized<string>;
};

const clientPlate: WorkPlate = {
  slug: "digicubes-sr12",
  name: "Digicubes × SR12 KHALIFA",
  detail: {
    id: "Portal produksi non-MLM di sr12inkubatorbisnis.com: Dual Auth Email & WA, 4 peran RBAC, grosir Step-Down 5 tier, /perkembangan & /jaringan, SR12 University LMS, serta worker Baileys WA & Telegram — penyelesaian order offline tanpa payment gateway/POS/ERP.",
    en: "Live non-MLM production portal at sr12inkubatorbisnis.com: Dual Email & WA auth, 4 RBAC roles, 5-tier Step-Down wholesale, /perkembangan & /jaringan, SR12 University LMS, and Baileys WA & Telegram workers — offline order settlement without payment gateways or POS/ERP.",
  },
};

const studioPlates: WorkPlate[] = [
  {
    slug: "company-profile",
    name: "Pratama Karya Konsultan",
    detail: {
      id: "Jelajahi layanan konsultan operasional, lihat contoh proyek, lalu hitung estimasi cakupan kerja.",
      en: "Explore an operations consultancy’s services, browse sample projects, then estimate the scope of an engagement.",
    },
  },
  {
    slug: "klinik",
    name: "NaturaCare Clinic",
    detail: {
      id: "Bandingkan perawatan dan tarif, pilih tenaga ahli, lalu coba alur booking kunjungan.",
      en: "Compare treatments and fees, choose a practitioner, then try booking a visit.",
    },
  },
  {
    slug: "webinar-landing",
    name: "SkillPath Studio",
    detail: {
      id: "Lihat kurikulum, bandingkan pilihan tiket, lalu coba alur pendaftaran webinar.",
      en: "Review the curriculum, compare ticket options, then try the webinar registration flow.",
    },
  },
  {
    slug: "properti",
    name: "GrahaNusa Properti & Karya",
    detail: {
      id: "Saring listing, bandingkan spesifikasi unit, lalu simulasikan cicilan KPR.",
      en: "Filter listings, compare unit specifications, then estimate monthly mortgage payments.",
    },
  },
  {
    slug: "nusantara-roastery-erp",
    name: "Nusantara Roastery ERP",
    detail: {
      id: "8 Bill of Materials, alur batch QC, margin order B2B/B2C, dan rekap PPh Final UMKM 0,5% siap cetak PDF.",
      en: "8 Bills of Materials, QC batch workflows, B2B/B2C order margins, and automated 0.5% PPh Final reporting with PDF export.",
    },
  },
  {
    slug: "suryabeku-erp",
    name: "SuryaBeku Enterprise ERP",
    detail: {
      id: "Sistem ERP penuh 8 divisi: 7 multi-level BOM pendingin surya, QC sel LiFePO4, telemetri IoT cold-chain, payroll BPJS/PPh 21 TER, dan rekap PPh Final 0,5% / PKP.",
      en: "Full 8-division ERP system: 7 solar cold-chain multi-level BOMs, LiFePO4 QC, IoT telemetry alerts, BPJS/PPh 21 TER payroll, and PPh Final 0.5% / PKP tax reporting.",
    },
  },
];

const SR12_WORKFLOW_STEPS: readonly {
  step: string;
  tab: Localized<string>;
  caption: Localized<string>;
  highlights: Localized<readonly string[]>;
  image: string;
}[] = [
  {
    step: "01",
    tab: { id: "01 Funnel & Dual Auth", en: "01 Funnel & Dual Auth" },
    caption: {
      id: "Funnel mobile-first (3 video BOS, 8 slide FMCG, skema 5 tier), Dual Auth Email + challenge WA inbound (LOGIN/CONFIRM) + Turnstile, cookie referral HMAC-SHA256, dan 3 status akun (pending_akad, active, suspended).",
      en: "Mobile-first funnel (3 BOS videos, 8 FMCG slides, 5-tier scheme), Dual Email + inbound WA challenge auth (LOGIN/CONFIRM) + Turnstile, HMAC-SHA256 referral cookie, and 3 account statuses (pending_akad, active, suspended).",
    },
    highlights: {
      id: [
        "Dual Auth Email & WA",
        "Cloudflare Turnstile",
        "Cookie Referral HMAC-SHA256",
        "3 Status Akun",
      ],
      en: [
        "Dual Email & WA Auth",
        "Cloudflare Turnstile",
        "HMAC-SHA256 Referral Cookie",
        "3 Account Statuses",
      ],
    },
    image: "/images/demo/digicubes-sr12-1.webp",
  },
  {
    step: "02",
    tab: { id: "02 Grosir & Jaringan", en: "02 Wholesale & Network" },
    caption: {
      id: "Katalog +151 produk BPOM/Halal dengan algoritma Step-Down RO 5 jenjang (15%–50%), checkout snapshot ORD-*, pelacakan order offline 5 tahap, simulator laba kotor /perkembangan, dan pelacakan /jaringan non-MLM.",
      en: "+151 BPOM/Halal SKUs with 5-tier Step-Down RO pricing (15%–50%), snapshot ORD-* checkout, 5-step offline order tracking, /perkembangan gross-profit simulator, and non-MLM /jaringan tracking.",
    },
    highlights: {
      id: [
        "5 Tier Step-Down RO",
        "Checkout Snapshot ORD-*",
        "/perkembangan Simulator",
        "/jaringan Non-MLM",
      ],
      en: [
        "5-Tier Step-Down RO",
        "Snapshot ORD-* Checkout",
        "/perkembangan Simulator",
        "Non-MLM /jaringan",
      ],
    },
    image: "/images/demo/digicubes-sr12-2.webp",
  },
  {
    step: "03",
    tab: { id: "03 LMS & Kit Privat", en: "03 LMS & Private Kits" },
    caption: {
      id: "SR12 University LMS (4 format: YouTube, Zoom + passcode, PDF privat, Markdown), guard PDF /api/files/private/[id], /konten adaptif, /agenda WIB, /mailbox dengan read receipt, /dukungan (label Rancangan), & kartu /profil.",
      en: "SR12 University LMS (4 formats: YouTube, Zoom + passcode, private PDF, Markdown), /api/files/private/[id] PDF guard, adaptive /konten, WIB /agenda, /mailbox read receipts, /dukungan, & /profil digital card.",
    },
    highlights: {
      id: [
        "LMS 4 Format + Progres",
        "PDF Privat /api/files/private",
        "Konten, Agenda & Mailbox",
        "Kartu Digital & Link WA",
      ],
      en: [
        "4-Format LMS + Progress",
        "Private PDF Guard",
        "Content, Agenda & Mailbox",
        "Digital Card & WA Link",
      ],
    },
    image: "/images/demo/digicubes-sr12-3.webp",
  },
  {
    step: "04",
    tab: { id: "04 RBAC & Bot Worker", en: "04 RBAC & Bot Workers" },
    caption: {
      id: "4 peran RBAC (Admin, Leader scoped tim, CS least-privilege, Member), KTP/KK terenkripsi AES-256-GCM + log audit PII, CSV bulk importer Zoom 2024–2026, serta worker Baileys WA & callback inline Telegram.",
      en: "4 RBAC roles (Admin, team-scoped Leader, least-privilege CS, Member), AES-256-GCM KTP/KK + PII audit logs, 2024–2026 Zoom CSV bulk importer, plus Baileys WA & Telegram inline callback workers.",
    },
    highlights: {
      id: [
        "4 Peran RBAC + Audit PII",
        "KTP/KK AES-256-GCM",
        "CSV Bulk Importer LMS",
        "Baileys WA & Telegram Bot",
      ],
      en: [
        "4 RBAC Roles + PII Audit",
        "AES-256-GCM KTP/KK",
        "LMS CSV Bulk Importer",
        "Baileys WA & Telegram Bots",
      ],
    },
    image: "/images/demo/digicubes-sr12-4.webp",
  },
];

type TopologyNodeId = "traffic" | "webapp" | "wa-api" | "crm-erp" | "owner";

type CapabilityBlueprint = {
  serviceId: "company-profile" | "landing-page" | "dashboard" | "automation";
  impact: Localized<string>;
  nodes: Localized<readonly [string, string, string]>;
  activeNodes: readonly TopologyNodeId[];
  activeEdges: readonly string[];
};

const CAPABILITY_BLUEPRINTS: Record<string, CapabilityBlueprint> = {
  "01": {
    serviceId: "company-profile",
    impact: {
      id: "Satu link resmi yang membuat layanan, bukti kerja, dan jalur kontak langsung dipercaya.",
      en: "One official link that makes services, proof of work, and contact channels immediately credible.",
    },
    nodes: {
      id: ["Profil & Positioning", "Katalog Layanan & Bukti", "Inquiry WhatsApp Terarah"],
      en: ["Brand Positioning", "Services & Case Proof", "Qualified WA Inquiry"],
    },
    activeNodes: ["traffic", "webapp", "wa-api"],
    activeEdges: ["traffic-webapp", "webapp-wa"],
  },
  "02": {
    serviceId: "landing-page",
    impact: {
      id: "Traffic iklan & promo terarah ke satu halaman fokus konversi tanpa distraksi menu.",
      en: "Paid ads and promo traffic flow into a single conversion page without navigation leaks.",
    },
    nodes: {
      id: ["Traffic Iklan / Bio", "Penawaran & Validasi", "Lead / Registrasi Langsung"],
      en: ["Ads / Bio Traffic", "Focused Value Flow", "Direct Lead Capture"],
    },
    activeNodes: ["traffic", "webapp", "wa-api", "owner"],
    activeEdges: ["traffic-webapp", "webapp-wa", "wa-owner"],
  },
  "03": {
    serviceId: "dashboard",
    impact: {
      id: "Pelanggan bisa booking, cek jadwal, atau mengakses portal sendiri tanpa chat berulang.",
      en: "Customers can book, check schedules, or access self-service portals without repetitive chats.",
    },
    nodes: {
      id: ["Akses Pelanggan", "Status & Riwayat Mandiri", "Sinkronisasi Admin"],
      en: ["Customer Access", "Self-Service Portal", "Admin Sync"],
    },
    activeNodes: ["webapp", "wa-api", "crm-erp"],
    activeEdges: ["webapp-wa", "webapp-crm", "wa-crm"],
  },
  "04": {
    serviceId: "dashboard",
    impact: {
      id: "Mulai dari MVP yang bersih, lalu tumbuh bertahap menjadi produk digital yang solid.",
      en: "Start with a clean MVP and iterate cleanly into a reliable digital product.",
    },
    nodes: {
      id: ["Auth & Multi-Role", "Core Product Logic", "Iterasi Terukur"],
      en: ["Auth & Roles", "Core Product Logic", "Staged Iteration"],
    },
    activeNodes: ["traffic", "webapp", "wa-api", "crm-erp", "owner"],
    activeEdges: ["traffic-webapp", "webapp-wa", "webapp-crm", "crm-owner"],
  },
  "05": {
    serviceId: "dashboard",
    impact: {
      id: "Approval, stok, dan operasional tim tercatat rapi menggantikan spreadsheet terpencar.",
      en: "Approvals, stock, and daily team execution tracked cleanly without scattered spreadsheets.",
    },
    nodes: {
      id: ["Input Operasional", "Validasi & Approval", "Audit Log & Status"],
      en: ["Ops Input", "Approval Rules", "Audit Trail & Status"],
    },
    activeNodes: ["webapp", "crm-erp", "owner"],
    activeEdges: ["webapp-crm", "crm-owner"],
  },
  "06": {
    serviceId: "dashboard",
    impact: {
      id: "Setiap lead terpantau dari masuk sampai deal — tidak ada prospek yang tercecer.",
      en: "Every lead stays visible from intake to deal — zero prospects slipping through chats.",
    },
    nodes: {
      id: ["Lead Intake", "Pipeline & Follow-Up", "Tracking Konversi"],
      en: ["Lead Intake", "Pipeline & Follow-Up", "Conversion Metrics"],
    },
    activeNodes: ["traffic", "wa-api", "crm-erp", "owner"],
    activeEdges: ["traffic-wa", "wa-crm", "crm-owner"],
  },
  "07": {
    serviceId: "dashboard",
    impact: {
      id: "Ringkasan margin, HPP, omzet, atau kewajiban bulanan tersedia dalam satu dashboard owner.",
      en: "Margins, COGS, revenue, and monthly obligations summarized in one owner dashboard.",
    },
    nodes: {
      id: ["Data Transaksi", "Agregasi Otomatis", "Laporan Siap Keputusan"],
      en: ["Transaction Logs", "Automated Rollup", "Owner-Ready Reports"],
    },
    activeNodes: ["wa-api", "crm-erp", "owner"],
    activeEdges: ["wa-crm", "crm-owner", "wa-owner"],
  },
  "08": {
    serviceId: "automation",
    impact: {
      id: "Website tersambung otomatis ke WhatsApp, Google Sheets, payment gateway, dan notifikasi.",
      en: "Your website connects automatically to WhatsApp, Google Sheets, payments, and alerts.",
    },
    nodes: {
      id: ["Trigger Form / Order", "Webhook & Worker", "WhatsApp / Payment / Sheet"],
      en: ["Form / Order Trigger", "Webhook & Worker", "WhatsApp / Payment / Sheet"],
    },
    activeNodes: ["webapp", "wa-api", "crm-erp", "owner"],
    activeEdges: ["webapp-wa", "wa-crm", "wa-owner", "crm-owner"],
  },
};

const TOPOLOGY_NODES: readonly {
  id: TopologyNodeId;
  label: string;
  x: number;
  y: number;
  w: number;
}[] = [
  { id: "traffic", label: "Traffic", x: 18, y: 26, w: 88 },
  { id: "webapp", label: "Web / App", x: 159, y: 26, w: 94 },
  { id: "wa-api", label: "WhatsApp / API", x: 294, y: 26, w: 112 },
  { id: "crm-erp", label: "CRM / ERP", x: 102, y: 122, w: 100 },
  { id: "owner", label: "Owner View", x: 274, y: 122, w: 108 },
];

const TOPOLOGY_EDGES: readonly {
  id: string;
  d: string;
  dur: string;
}[] = [
  { id: "traffic-webapp", d: "M 106 42 L 159 42", dur: "1.4s" },
  { id: "webapp-wa", d: "M 253 42 L 294 42", dur: "1.4s" },
  { id: "traffic-wa", d: "M 62 58 L 62 84 L 336 84 L 336 58", dur: "2.1s" },
  { id: "webapp-crm", d: "M 206 58 L 206 96 L 152 96 L 152 122", dur: "1.7s" },
  { id: "wa-crm", d: "M 350 58 L 350 96 L 172 96 L 172 122", dur: "1.9s" },
  { id: "wa-owner", d: "M 366 58 L 366 122", dur: "1.5s" },
  { id: "crm-owner", d: "M 202 138 L 274 138", dur: "1.4s" },
];

const TICKER_ITEMS: Localized<readonly string[]> = {
  id: [
    "WEBSITE CUSTOM",
    "ERP OPERASIONAL",
    "PIPELINE CRM",
    "BOOKING INTERAKTIF",
    "OTOMASI WHATSAPP",
    "3D MOTION CRAFT",
  ],
  en: [
    "CUSTOM WEBSITES",
    "OPERATIONAL ERP",
    "CRM PIPELINES",
    "INTERACTIVE BOOKING",
    "WHATSAPP AUTOMATION",
    "3D MOTION CRAFT",
  ],
};

function SystemTopologyDiagram({
  activeNodes,
  activeEdges,
  canAnimate,
  isId,
}: {
  activeNodes: readonly TopologyNodeId[];
  activeEdges: readonly string[];
  canAnimate: boolean;
  isId: boolean;
}) {
  return (
    <div className="mt-5 rounded-[2px] border border-mint-rim/22 bg-[#0D1116] p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
        <span className="inline-flex items-center gap-1.5 text-mint-rim">
          <Layers size={12} aria-hidden="true" />
          {isId ? "TOPOLOGI SISTEM LIVE" : "LIVE SYSTEM TOPOLOGY"}
        </span>
        <span className="text-[#94A8B3]">
          {activeNodes.length}/5 {isId ? "NODE AKTIF" : "ACTIVE NODES"}
        </span>
      </div>

      <svg
        viewBox="0 0 420 176"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={
          isId
            ? "Diagram alur sistem: Traffic menuju Web / App, WhatsApp / API, CRM / ERP, dan Owner View"
            : "System topology diagram connecting Traffic, Web / App, WhatsApp / API, CRM / ERP, and Owner View"
        }
      >
        <defs>
          <pattern
            id="topology-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(127, 179, 188, 0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="420" height="176" fill="url(#topology-grid)" />

        {TOPOLOGY_EDGES.map((edge) => {
          const isActive = activeEdges.includes(edge.id);
          return (
            <g key={edge.id}>
              <path
                d={edge.d}
                fill="none"
                stroke={
                  isActive
                    ? "rgba(127, 179, 188, 0.36)"
                    : "rgba(127, 179, 188, 0.14)"
                }
                strokeWidth={isActive ? 1.5 : 1}
              />
              {isActive && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke="#93C4CD"
                  strokeWidth="1.5"
                  className={canAnimate ? "topology-edge--active" : undefined}
                />
              )}
              {isActive && canAnimate && (
                <circle r="2.75" fill="#B8DDE4">
                  <animateMotion
                    dur={edge.dur}
                    repeatCount="indefinite"
                    path={edge.d}
                  />
                </circle>
              )}
            </g>
          );
        })}

        {TOPOLOGY_NODES.map((node) => {
          const isActive = activeNodes.includes(node.id);
          return (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={32}
                rx={2}
                fill={isActive ? "#1F3F47" : "#131A22"}
                stroke={
                  isActive
                    ? "#93C4CD"
                    : "rgba(127, 179, 188, 0.24)"
                }
                strokeWidth={isActive ? 1.25 : 1}
              />
              <circle
                cx={node.x + 11}
                cy={node.y + 16}
                r={2.5}
                fill={isActive ? "#93C4CD" : "#7F97A3"}
              />
              <text
                x={node.x + 20}
                y={node.y + 19.5}
                fill={isActive ? "#F6F7F8" : "#94A8B3"}
                fontSize="9.5"
                fontWeight={isActive ? "600" : "500"}
                fontFamily="IBM Plex Mono, ui-monospace, monospace"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function CapabilityTicker() {
  const { lang } = useLang();
  const { reducedMotion } = useMotionCapabilities();
  const trackRef = useRef<HTMLDivElement>(null);
  const speedControlRef = useRef<{ hoverScale: number }>({ hoverScale: 1 });
  const items = pick(TICKER_ITEMS, lang);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion) return;

    ensureMotionPlugins();
    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 30,
        ease: "none",
        repeat: -1,
      });

      const skewTo = gsap.quickTo(track, "skewX", {
        duration: 0.35,
        ease: "power2.out",
      });

      let currentScale = 1;
      const updateLoop = () => {
        const raw = document.documentElement.style.getPropertyValue("--scroll-velocity");
        const velocity = Number.parseFloat(raw || "0") || 0;
        const velocityBoost = Math.min(2.2, Math.abs(velocity) * 0.14);
        const targetScale = speedControlRef.current.hoverScale * (1 + velocityBoost);
        currentScale += (targetScale - currentScale) * 0.12;
        tween.timeScale(currentScale);
        skewTo(Math.max(-2.2, Math.min(2.2, velocity * -0.18)));
      };

      gsap.ticker.add(updateLoop);
      return () => {
        gsap.ticker.remove(updateLoop);
      };
    }, trackRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, lang]);

  const setSlowMode = (slow: boolean) => {
    speedControlRef.current.hoverScale = slow ? 0.16 : 1;
  };

  if (reducedMotion) {
    return (
      <div
        className="studio-ticker studio-ticker--reduced"
        aria-label={lang === "id" ? "Kapabilitas utama" : "Core capabilities"}
      >
        <div className="studio-ticker__track">
          {items.map((label) => (
            <span key={label} className="studio-ticker__item">
              <span className="studio-ticker__diamond" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="studio-ticker"
      onMouseEnter={() => setSlowMode(true)}
      onMouseLeave={() => setSlowMode(false)}
      onFocus={() => setSlowMode(true)}
      onBlur={() => setSlowMode(false)}
      aria-label={lang === "id" ? "Kapabilitas utama" : "Core capabilities"}
    >
      <div ref={trackRef} className="studio-ticker__track">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            className="studio-ticker__group"
            aria-hidden={dupIndex === 1}
          >
            {items.map((label) => (
              <span key={`${dupIndex}-${label}`} className="studio-ticker__item">
                <span className="studio-ticker__diamond" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientSpotlight() {
  const { lang, dict } = useLang();
  const isId = lang === "id";
  const [activeTab, setActiveTab] = useState(0);
  const [visualHovered, setVisualHovered] = useState(false);
  const client = getPortfolioBySlug(clientPlate.slug);

  if (!client) return null;

  const activeWorkflow = SR12_WORKFLOW_STEPS[activeTab] ?? SR12_WORKFLOW_STEPS[0];

  return (
    <section
      data-surface="obsidian"
      className="studio-spotlight bg-arch-grid"
      aria-labelledby="studio-spotlight-heading"
    >
      <Container>
        <div className="mb-8 flex flex-col gap-4 border-b border-mint-rim/18 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-rim">
              <TextScramble text={pick(homeDeepDiveNote.eyebrow, lang)} trigger="inview" />
            </p>
            <h2
              id="studio-spotlight-heading"
              className="mt-2 py-0.5 font-onest text-[clamp(2rem,4.2vw,3.8rem)] font-bold leading-[1.09] tracking-[-0.035em] text-[#F6F7F8]"
            >
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {isId
                  ? "Platform produksi nyata — bukan sekadar mockup."
                  : "Live production platform — beyond static mockups."}
              </KineticText>
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-[2px] border border-mint-rim/35 bg-[#0D1116]/90 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-mint-glow">
            <span
              className="h-2 w-2 rotate-45 bg-mint-glow shadow-[0_0_10px_#93C4CD] animate-pulse motion-reduce:animate-none"
              aria-hidden="true"
            />
            {isId ? "PROYEK KLIEN PRODUKSI" : "PRODUCTION CLIENT PROJECT"}
          </div>
        </div>

        <article
          className="studio-spotlight__stage"
          aria-labelledby="studio-spotlight-title"
        >
          <span className="arch-bracket arch-bracket--tl text-mint-rim/70" aria-hidden="true" />
          <span className="arch-bracket arch-bracket--tr text-mint-rim/70" aria-hidden="true" />
          <span className="arch-bracket arch-bracket--bl text-mint-rim/70" aria-hidden="true" />
          <span className="arch-bracket arch-bracket--br text-mint-rim/70" aria-hidden="true" />

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div
                onPointerEnter={() => setVisualHovered(true)}
                onPointerLeave={() => setVisualHovered(false)}
                className="overflow-hidden rounded-[2px] border border-mint-rim/28 bg-[#0D1116]"
              >
                <div className="flex items-center justify-between border-b border-mint-rim/18 bg-[#0D1116] px-4 py-2.5 font-mono text-[11px] text-[#94A8B3]">
                  <TextScramble
                    text="sr12inkubatorbisnis.com // LIVE"
                    trigger="inview"
                  />
                  <span className="text-mint-glow tabular-nums">
                    {activeWorkflow.step} / 0{SR12_WORKFLOW_STEPS.length}
                  </span>
                </div>

                <ParallaxFrame intensity={5} scale={1.06} className="aspect-[16/10] w-full">
                  <Suspense
                    fallback={
                      <img
                        src={activeWorkflow.image}
                        alt={
                          isId
                            ? `Tangkapan layar ${pick(activeWorkflow.tab, lang)} portal Digicubes × SR12`
                            : `Screenshot of ${pick(activeWorkflow.tab, lang)} in Digicubes × SR12 portal`
                        }
                        width={1600}
                        height={1000}
                        className="h-full w-full object-cover object-top"
                      />
                    }
                  >
                    <ProjectShaderPlane
                      imageSrc={activeWorkflow.image}
                      title={
                        isId
                          ? `Simulasi ${pick(activeWorkflow.tab, lang)} — Digicubes × SR12`
                          : `${pick(activeWorkflow.tab, lang)} simulation — Digicubes × SR12`
                      }
                      isHovered={visualHovered}
                      accentColor="#93C4CD"
                      distortionScale={1.08}
                      className="h-full w-full"
                    />
                  </Suspense>
                </ParallaxFrame>
              </div>

              <div
                className="studio-spotlight__tabs mt-3"
                role="tablist"
                aria-label={isId ? "Alur portal SR12" : "SR12 portal workflows"}
              >
                {SR12_WORKFLOW_STEPS.map((wf, idx) => (
                  <button
                    key={wf.step}
                    id={`sr12-tab-${wf.step}`}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === idx}
                    aria-controls="sr12-workflow-note"
                    className="studio-spotlight__tab"
                    onMouseEnter={() => playUiHover()}
                    onClick={() => {
                      playUiClick();
                      setActiveTab(idx);
                    }}
                  >
                    {pick(wf.tab, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mint-rim">
                  <TextScramble
                    text={`${pick(client.categoryLabel, lang)} // NEXT.JS 15 + DRIZZLE + NEON`}
                    trigger="inview"
                  />
                </p>

                <h3
                  id="studio-spotlight-title"
                  className="mt-2 font-onest text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
                >
                  {clientPlate.name}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-[#CBD5DC]">
                  {pick(clientPlate.detail, lang)}
                </p>

                <div
                  id="sr12-workflow-note"
                  role="tabpanel"
                  aria-labelledby={`sr12-tab-${activeWorkflow.step}`}
                  aria-live="polite"
                  className="mt-5 rounded-[2px] border border-mint-rim/26 bg-[#0D1116]/90 p-4"
                >
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-mint-glow">
                    <span className="h-1.5 w-1.5 rotate-45 bg-mint-glow" aria-hidden="true" />
                    {pick(activeWorkflow.tab, lang)}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5DC]">
                    {pick(activeWorkflow.caption, lang)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {pick(activeWorkflow.highlights, lang).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-[2px] border border-mint-rim/22 bg-[#131A22] px-2 py-0.5 font-mono text-[10px] text-[#E3F3F6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 border-y border-mint-rim/18 sm:grid-cols-2">
                  {(isId
                    ? [
                        "Dual Auth: Email + WA challenge",
                        "4 RBAC (Admin, Leader, CS, Member)",
                        "Step-Down RO 5 tier (15%–50%)",
                        "Referral HMAC & /jaringan non-MLM",
                        "Simulator /perkembangan & offline WA",
                        "SR12 University + CSV & PDF privat",
                        "Baileys WA & callback Telegram",
                        "KTP/KK AES-256-GCM & audit PII",
                      ]
                    : [
                        "Dual Auth: Email + WA challenge",
                        "4 RBAC (Admin, Leader, CS, Member)",
                        "5-tier Step-Down RO (15%–50%)",
                        "HMAC referral & non-MLM /jaringan",
                        "/perkembangan simulator & offline WA",
                        "SR12 University + CSV & private PDF",
                        "Baileys WA & Telegram callbacks",
                        "AES-256-GCM KTP/KK & PII audit",
                      ]
                  ).map((metric, idx) => (
                    <li
                      key={metric}
                      className={cn(
                        "flex items-start gap-2 py-2.5 font-mono text-[11px] leading-snug text-[#CBD5DC]",
                        idx % 2 === 0 ? "sm:pr-3" : "sm:border-l sm:border-mint-rim/16 sm:pl-3",
                        idx > 0 && "border-t border-mint-rim/16",
                        idx < 2 && "sm:border-t-0",
                      )}
                    >
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-rim" aria-hidden="true" />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <MagneticButton strength={0.26}>
                  <Link
                    to={routes.demoDetail(lang, client.slug)}
                    data-cursor="demo"
                    onClick={() => {
                      playUiClick();
                      trackEvent("demo_open", {
                        location: "home_client_spotlight",
                        slug: client.slug,
                      });
                    }}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-[2px] bg-mint-glow px-5 py-2.5 text-sm font-bold text-[#0D1116] transition-colors hover:bg-white"
                  >
                    {isId ? "Buka Simulasi" : "Open Simulation"}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </MagneticButton>

                <Link
                  to={routes.portfolioDetail(lang, client.slug)}
                  data-cursor="view"
                  onClick={() => playUiClick()}
                  className="inline-flex min-h-[44px] items-center gap-2 border-b border-mint-rim/45 pb-0.5 text-sm font-semibold text-[#F6F7F8] transition-colors hover:border-mint-glow hover:text-mint-glow"
                >
                  {isId ? "Baca Studi Kasus" : dict.common.cta.viewCaseStudy}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}

function SelectedWork() {
  const { lang, dict } = useLang();
  const { canAnimate } = useMotionCapabilities();
  const { scrollTo } = useSmoothScroll();
  const isId = lang === "id";

  const [activeIndex, setActiveIndex] = useState(0);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const platesWithItems = useMemo(
    () =>
      studioPlates
        .map((plate) => {
          const item = getPortfolioBySlug(plate.slug);
          return item ? { plate, item } : null;
        })
        .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    [],
  );

  useLayoutEffect(() => {
    const pinEl = pinSectionRef.current;
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !viewportEl || !trackEl || !canAnimate) {
      setActiveIndex(0);
      return;
    }

    ensureMotionPlugins();

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const slotEls = Array.from(
            trackEl.querySelectorAll<HTMLElement>("[data-gallery-slot]"),
          );
          const cardEls = Array.from(
            trackEl.querySelectorAll<HTMLElement>("[data-gallery-card]"),
          );
          const watermarkEls = Array.from(
            trackEl.querySelectorAll<HTMLElement>("[data-gallery-watermark]"),
          );
          const parallaxEls = Array.from(
            trackEl.querySelectorAll<HTMLElement>("[data-gallery-parallax]"),
          );

          let distance = 0;
          let viewportW = 1;
          let slotMetrics: { left: number; width: number }[] = [];

          const measureMetrics = () => {
            viewportW = Math.max(1, viewportEl.clientWidth);
            distance = Math.max(0, trackEl.scrollWidth - viewportW);
            slotMetrics = slotEls.map((slot) => ({
              left: slot.offsetLeft,
              width: slot.offsetWidth,
            }));
          };

          const applySpatialDepth = (progress: number) => {
            const trackX = -progress * distance;
            const centerX = viewportW * 0.5;
            const span = Math.max(1, viewportW * 0.62);

            let closestIdx = 0;
            let smallestDist = Number.POSITIVE_INFINITY;

            for (let i = 0; i < cardEls.length; i++) {
              const metric = slotMetrics[i];
              if (!metric) continue;

              const slotCenter = metric.left + metric.width * 0.5 + trackX;
              const rawOffset = slotCenter - centerX;
              const norm = Math.max(-1.25, Math.min(1.25, rawOffset / span));
              const absNorm = Math.min(1.15, Math.abs(norm));

              if (Math.abs(rawOffset) < smallestDist) {
                smallestDist = Math.abs(rawOffset);
                closestIdx = i;
              }

              const clampedNorm = Math.max(-1, Math.min(1, norm));
              const rotY = -clampedNorm * 7.5;
              const scale = 1 - absNorm * 0.085;
              const opacity = 1 - Math.min(0.28, absNorm * 0.24);
              const watermarkX = -norm * 54;
              const imgParallaxX = norm * 4.5;

              const card = cardEls[i];
              if (card) {
                card.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
                card.style.opacity = opacity.toFixed(3);
              }

              const watermark = watermarkEls[i];
              if (watermark) {
                watermark.style.transform = `translate3d(${watermarkX.toFixed(1)}px, 0, 0)`;
              }

              const parallax = parallaxEls[i];
              if (parallax) {
                parallax.style.transform = `translate3d(${imgParallaxX.toFixed(2)}%, 0, 0)`;
              }
            }

            setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
          };

          measureMetrics();
          applySpatialDepth(0);

          const onRefresh = () => {
            measureMetrics();
          };
          ScrollTrigger.addEventListener("refresh", onRefresh);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinEl,
              start: "top 72px",
              end: () => `+=${Math.max(680, distance)}`,
              pin: true,
              pinSpacing: true,
              scrub: 1,
              invalidateOnRefresh: true,
              onRefreshInit: measureMetrics,
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
                }
                applySpatialDepth(self.progress);
              },
            },
          });

          scrollTriggerRef.current = tl.scrollTrigger ?? null;

          tl.to(
            trackEl,
            {
              x: () => -Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth),
              ease: "none",
            },
            0,
          );

          return () => {
            scrollTriggerRef.current = null;
            ScrollTrigger.removeEventListener("refresh", onRefresh);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = "scaleX(0)";
            }
            for (const card of cardEls) {
              card.style.transform = "";
              card.style.opacity = "";
            }
            for (const wm of watermarkEls) {
              wm.style.transform = "";
            }
            for (const p of parallaxEls) {
              p.style.transform = "";
            }
          };
        },
      );
    }, pinSectionRef);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, [canAnimate, lang, platesWithItems.length]);

  const activePlate = platesWithItems[activeIndex] ?? platesWithItems[0];

  const jumpToPlate = (idx: number) => {
    playUiClick();
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    const st = scrollTriggerRef.current;
    const slotEls = trackEl
      ? Array.from(trackEl.querySelectorAll<HTMLElement>("[data-gallery-slot]"))
      : [];
    const targetSlot = slotEls[idx];
    if (!targetSlot) return;

    if (st && viewportEl && trackEl) {
      const viewportW = Math.max(1, viewportEl.clientWidth);
      const distance = Math.max(0, trackEl.scrollWidth - viewportW);
      let progress = 0;
      if (distance > 0) {
        const ideal =
          (targetSlot.offsetLeft + targetSlot.offsetWidth * 0.5 - viewportW * 0.5) /
          distance;
        progress = Math.max(0, Math.min(1, ideal));
      }
      const targetY = st.start + (st.end - st.start) * progress;
      scrollTo(targetY, { duration: 0.75 });
      return;
    }

    targetSlot.scrollIntoView({ behavior: "smooth", block: "nearest" });
    setActiveIndex(idx);
  };

  return (
    <section
      id="karya"
      data-surface="obsidian"
      className="studio-gallery scroll-mt-20"
      aria-labelledby="studio-work-title"
    >
      <Container>
        <div className="mb-8 flex flex-col gap-4 border-b border-mint-rim/18 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-rim">
              <TextScramble
                text={
                  isId
                    ? "STUDIO SHOWCASE // DATA CONTOH"
                    : "STUDIO SHOWCASE // SAMPLE DATA"
                }
                trigger="inview"
              />
            </p>
            <h2
              id="studio-work-title"
              className="mt-2 py-0.5 font-onest text-[clamp(2.2rem,4.8vw,4.5rem)] font-bold leading-[1.09] tracking-[-0.038em] text-[#F6F7F8]"
            >
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {isId ? "Lihat cara kerjanya." : "See how it works."}
              </KineticText>
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-relaxed text-[#CBD5DC] sm:text-base">
            {isId
              ? "Enam demo studio interaktif dengan data contoh untuk melihat alur, desain, dan struktur sebelum mulai membangun."
              : "Six interactive studio demos built with sample data so you can explore flows, design, and structure before committing."}
          </p>
        </div>
      </Container>

      <div ref={pinSectionRef} className="py-1">
        <Container>
          <div className="mb-3 hidden items-center justify-between gap-4 border-y border-mint-rim/18 py-3 lg:flex">
            <div className="flex min-w-0 items-center gap-3 font-mono text-xs tabular-nums">
              <span className="font-semibold text-mint-glow">
                0{activeIndex + 1}
              </span>
              <span className="text-[#7F97A3]">/</span>
              <span className="text-[#94A8B3]">0{platesWithItems.length}</span>
              {activePlate && (
                <span className="ml-3 truncate border-l border-mint-rim/20 pl-3 text-[#F6F7F8]">
                  {activePlate.plate.name}
                  <span className="ml-2.5 text-[10px] uppercase tracking-[0.12em] text-mint-rim">
                    // {pick(activePlate.item.categoryLabel, lang)}
                  </span>
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <div
                className="relative z-10 flex items-center gap-1.5"
                role="group"
                aria-label={isId ? "Pilih proyek studio" : "Select studio project"}
              >
                {platesWithItems.map(({ plate, item }, idx) => {
                  const idxLabel = `0${idx + 1}`;
                  const isSelected = activeIndex === idx;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      data-gallery-pill={idx}
                      aria-pressed={isSelected}
                      aria-label={`${idxLabel} — ${plate.name}`}
                      title={plate.name}
                      onMouseEnter={() => playUiHover()}
                      onClick={() => jumpToPlate(idx)}
                      className={cn(
                        "inline-flex min-h-[34px] min-w-[38px] items-center justify-center rounded-[2px] border px-2 font-mono text-[11px] tabular-nums tracking-[0.08em] transition-colors",
                        isSelected
                          ? "border-mint-glow bg-mint-glow font-bold text-[#0D1116] shadow-[0_0_12px_rgba(147,196,205,0.3)]"
                          : "border-mint-rim/28 bg-[#131A22] text-[#CBD5DC] hover:border-mint-rim hover:text-white",
                      )}
                    >
                      {idxLabel}
                    </button>
                  );
                })}
              </div>

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A8B3] xl:inline">
                {isId ? "GULIR / PILIH" : "SCROLL OR JUMP"}
              </span>
              <div className="relative h-[2px] w-40 overflow-hidden bg-mint-rim/18 xl:w-52">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-gradient-to-r from-mint-rim via-mint-glow to-mint-rim shadow-[0_0_12px_rgba(147,196,205,0.65)]"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </div>
          </div>

          <div ref={viewportRef} className="studio-gallery__viewport">
            <div ref={trackRef} className="studio-gallery__track">
              {platesWithItems.map(({ plate, item }, idx) => {
                const titleId = `studio-project-${item.slug}`;
                const idxLabel = `0${idx + 1}`;
                return (
                  <div
                    key={item.slug}
                    data-gallery-slot
                    className="studio-gallery__plate-slot"
                  >
                    <span
                      data-gallery-watermark
                      aria-hidden="true"
                      className="studio-gallery__watermark"
                    >
                      {idxLabel}
                    </span>

                    <article
                      data-gallery-card
                      className="studio-gallery__card"
                      aria-labelledby={titleId}
                      onMouseEnter={() => playUiHover()}
                    >
                      <span className="arch-bracket arch-bracket--tl text-mint-rim/65" aria-hidden="true" />
                      <span className="arch-bracket arch-bracket--tr text-mint-rim/65" aria-hidden="true" />
                      <span className="arch-bracket arch-bracket--bl text-mint-rim/65" aria-hidden="true" />
                      <span className="arch-bracket arch-bracket--br text-mint-rim/65" aria-hidden="true" />

                      <Link
                        to={routes.demoDetail(lang, item.slug)}
                        tabIndex={-1}
                        aria-hidden="true"
                        data-cursor="demo"
                        onClick={() => {
                          playUiClick();
                          trackEvent("demo_open", {
                            location: "home_selected_gallery_media",
                            slug: item.slug,
                          });
                        }}
                        className="studio-gallery__media block"
                      >
                        <div data-gallery-parallax className="studio-gallery__parallax">
                          <img
                            src={item.thumbnail}
                            alt=""
                            width={1600}
                            height={1000}
                            loading="lazy"
                            decoding="async"
                            className="studio-gallery__img"
                          />
                        </div>
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                            <span className="text-mint-glow tabular-nums">
                              {idxLabel} · {pick(item.categoryLabel, lang)}
                            </span>
                            <span className="rounded-[2px] border border-mint-rim/25 bg-[#0D1116]/90 px-2.5 py-0.5 text-[10px] text-[#CBD5DC]">
                              {isId ? "Demo Studio" : "Studio Demo"}
                            </span>
                          </div>

                          <h3
                            id={titleId}
                            className="mt-3 font-onest text-xl font-bold tracking-tight text-white sm:text-2xl"
                          >
                            {plate.name}
                          </h3>

                          <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#CBD5DC]">
                            {pick(plate.detail, lang)}
                          </p>
                        </div>

                        <div className="studio-gallery__actions mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-mint-rim/18 pt-4">
                          <Link
                            to={routes.demoDetail(lang, item.slug)}
                            aria-describedby={titleId}
                            data-cursor="demo"
                            onClick={() => {
                              playUiClick();
                              trackEvent("demo_open", {
                                location: "home_selected_gallery",
                                slug: item.slug,
                              });
                            }}
                            className="relative z-[6] inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-mint-rim/35 bg-[#131A22] px-4 py-2 text-sm font-semibold text-mint-glow transition-colors hover:border-mint-glow hover:bg-mint-glow hover:text-[#0D1116]"
                          >
                            {dict.common.cta.openDemo}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>

                          <Link
                            to={routes.portfolioDetail(lang, item.slug)}
                            aria-describedby={titleId}
                            data-cursor="view"
                            onClick={() => playUiClick()}
                            className="relative z-[6] inline-flex min-h-[44px] items-center gap-1.5 border-b border-mint-rim/35 pb-0.5 text-sm font-medium text-[#CBD5DC] transition-colors hover:border-mint-glow hover:text-mint-glow"
                          >
                            {dict.common.cta.viewCaseStudy}
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-mint-rim/18 pt-6">
          <p className="font-mono text-xs text-[#94A8B3]">
            {isId
              ? `Total ${portfolioItems.length} proyek & simulasi interaktif tersedia di etalase lengkap.`
              : `${portfolioItems.length} interactive builds & case studies available in the full archive.`}
          </p>

          <Link
            to={routes.portfolio(lang)}
            data-cursor="view"
            onClick={() => {
              playUiClick();
              trackEvent("portfolio_view", { location: "home_featured_all" });
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-mint-rim/35 bg-[#131A22] px-5 py-2.5 text-sm font-semibold text-mint-glow transition-colors hover:border-mint-glow hover:bg-mint-glow hover:text-[#0D1116]"
          >
            {isId
              ? `Lihat semua ${portfolioItems.length} proyek`
              : `See all ${portfolioItems.length} projects`}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

function StudioCapabilities() {
  const { lang } = useLang();
  const { canAnimate } = useMotionCapabilities();
  const isId = lang === "id";
  const [worldIdx, setWorldIdx] = useState(0);
  const [capIdx, setCapIdx] = useState(0);

  const activeGroup = homeCapabilities[worldIdx] ?? homeCapabilities[0];
  const activeWorld = homeWorlds[worldIdx] ?? homeWorlds[0];
  const activeCap = activeGroup.items[capIdx] ?? activeGroup.items[0];
  const blueprint =
    CAPABILITY_BLUEPRINTS[activeCap.index] ?? CAPABILITY_BLUEPRINTS["01"];
  const mappedService = services.find((s) => s.id === blueprint.serviceId);

  const handleWorldSwitch = (nextWorld: number) => {
    if (nextWorld !== worldIdx) {
      playUiClick();
    }
    setWorldIdx(nextWorld);
    setCapIdx(0);
  };

  const handleCapabilitySelect = (idx: number, withClickSound = false) => {
    if (withClickSound) {
      playUiClick();
    } else if (idx !== capIdx) {
      playUiHover();
    }
    setCapIdx(idx);
  };

  return (
    <section
      id="kapabilitas"
      className="studio-capabilities bg-arch-grid-light scroll-mt-28"
      aria-labelledby="studio-capabilities-title"
    >
      <Container>
        <div className="flex flex-col gap-6 border-b border-[#1F3F47]/14 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-teal-ink">
              <TextScramble text={pick(homeCapabilitiesHeader.eyebrow, lang)} trigger="inview" />
            </p>
            <h2
              id="studio-capabilities-title"
              className="mt-2 py-1 font-onest text-[clamp(2.2rem,4.5vw,4.15rem)] font-bold leading-[1.09] tracking-[-0.036em] text-[#12161B]"
            >
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {isId ? "Yang bisa kami bangun." : "What we can build."}
              </KineticText>
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#3A3F45]">
              {pick(homeCapabilitiesHeader.title, lang)}{" "}
              {pick(homeCapabilitiesHeader.desc, lang)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={isId ? "Pilih fokus sistem" : "Choose system focus"}
            className="flex flex-wrap gap-2"
          >
            {homeWorlds.map((world, idx) => (
              <button
                key={world.index}
                type="button"
                role="tab"
                aria-selected={worldIdx === idx}
                aria-controls="capability-architecture-panel"
                className="studio-capabilities__world-btn"
                onMouseEnter={() => playUiHover()}
                onClick={() => handleWorldSwitch(idx)}
              >
                <span
                  className={cn(
                    "mr-2 font-mono text-xs",
                    worldIdx === idx ? "text-[#93C4CD]" : "text-[#2F5F68]",
                  )}
                >
                  {world.index}
                </span>
                {pick(world.title, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-5 rounded-[2px] border border-[#1F3F47]/18 bg-white px-4 py-3.5 text-sm leading-relaxed text-[#3A3F45]">
              <strong className="mr-2 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#2F5F68]">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#2F5F68]" aria-hidden="true" />
                {pick(activeGroup.group, lang)}:
              </strong>
              {pick(activeWorld.body, lang)}
            </div>

            <div className="bg-white/80">
              {activeGroup.items.map((cap, idx) => {
                const isActive = idx === capIdx;
                return (
                  <div
                    key={cap.index}
                    data-active={isActive}
                    className="studio-capabilities__row"
                    onMouseEnter={() => handleCapabilitySelect(idx)}
                  >
                    <button
                      type="button"
                      onClick={() => handleCapabilitySelect(idx, true)}
                      onFocus={() => handleCapabilitySelect(idx)}
                      aria-expanded={isActive}
                      aria-controls="capability-architecture-panel"
                      className="flex w-full items-start justify-between gap-4 px-5 py-[18px] text-left"
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={cn(
                            "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] font-mono text-xs font-semibold tabular-nums transition-colors",
                            isActive
                              ? "bg-[#1F3F47] text-[#F6F7F8]"
                              : "border border-[#1F3F47]/20 bg-white text-[#2F5F68]",
                          )}
                        >
                          {cap.index}
                        </span>
                        <div>
                          <span className="block font-onest text-base font-bold text-[#12161B]">
                            {pick(cap.name, lang)}
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-[#3A3F45]">
                            {pick(cap.desc, lang)}
                          </span>
                        </div>
                      </div>

                      <ArrowRight
                        className={cn(
                          "mt-1 h-4 w-4 shrink-0 transition-transform",
                          isActive
                            ? "translate-x-1 text-[#12161B]"
                            : "text-[#4B5057]",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <aside
            id="capability-architecture-panel"
            data-surface="obsidian"
            role="tabpanel"
            aria-live="polite"
            className="lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="relative rounded-[2px] border border-[#7FB3BC]/28 bg-[#131A22] p-6 text-[#F6F7F8] shadow-[0_28px_72px_-30px_rgba(13,17,22,0.75)] sm:p-7">
              <span className="arch-bracket arch-bracket--tl text-mint-rim/70" aria-hidden="true" />
              <span className="arch-bracket arch-bracket--tr text-mint-rim/70" aria-hidden="true" />
              <span className="arch-bracket arch-bracket--bl text-mint-rim/70" aria-hidden="true" />
              <span className="arch-bracket arch-bracket--br text-mint-rim/70" aria-hidden="true" />

              <div className="flex items-center justify-between gap-3 border-b border-mint-rim/18 pb-4 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="inline-flex items-center gap-2 text-mint-glow">
                  <Cpu size={14} aria-hidden="true" />
                  <TextScramble
                    text={`[ARCH // MODULE ${activeCap.index}]`}
                    trigger="mount"
                    duration={340}
                  />
                </span>
                <span className="text-[#94A8B3]">
                  {pick(activeGroup.group, lang)}
                </span>
              </div>

              <h3 className="mt-5 font-onest text-2xl font-bold leading-snug text-white">
                {pick(activeCap.name, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5DC]">
                {pick(blueprint.impact, lang)}
              </p>

              <SystemTopologyDiagram
                activeNodes={blueprint.activeNodes}
                activeEdges={blueprint.activeEdges}
                canAnimate={canAnimate}
                isId={isId}
              />

              <div className="mt-4 grid grid-cols-3 border border-mint-rim/18 bg-[#0D1116]">
                {pick(blueprint.nodes, lang).map((node, nodeIdx) => (
                  <div
                    key={node}
                    className={cn(
                      "px-2.5 py-2.5 text-center",
                      nodeIdx > 0 && "border-l border-mint-rim/16",
                    )}
                  >
                    <span className="block font-mono text-[10px] text-mint-rim">
                      0{nodeIdx + 1}
                    </span>
                    <span className="mt-1 block text-[11px] font-medium leading-tight text-[#E3F3F6]">
                      {node}
                    </span>
                  </div>
                ))}
              </div>

              {mappedService && (
                <div className="mt-5 border-t border-mint-rim/18 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A8B3]">
                    {isId ? "DELIVERABLE UTAMA" : "KEY DELIVERABLES"}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {pick(mappedService.deliverables, lang).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5DC]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-rim"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 border-t border-mint-rim/18 pt-5">
                <Link
                  to={`${routes.services(lang)}#${activeCap.anchor}`}
                  data-cursor="view"
                  onClick={() => playUiClick()}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-mint-glow px-4 py-2.5 text-sm font-bold text-[#0D1116] transition-colors hover:bg-white"
                >
                  {isId
                    ? "Pelajari Detail Layanan"
                    : "Explore Service Scope"}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

const GAUGE_RADIUS = 48;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;

function StudioProcess() {
  const { lang } = useLang();
  const { canAnimate } = useMotionCapabilities();
  const isId = lang === "id";
  const [activeStep, setActiveStep] = useState(0);

  const listRef = useRef<HTMLOListElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const listEl = listRef.current;
    if (!listEl || !canAnimate) {
      setActiveStep(0);
      return;
    }

    ensureMotionPlugins();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: listEl,
        start: "top 68%",
        end: "bottom 52%",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = Math.max(0, Math.min(1, self.progress));
          if (arcRef.current) {
            const offset = GAUGE_CIRCUMFERENCE * (1 - Math.max(1 / 6, progress));
            arcRef.current.style.strokeDashoffset = String(offset);
          }
          if (railFillRef.current) {
            railFillRef.current.style.transform = `scaleY(${Math.max(0.08, progress).toFixed(4)})`;
          }
          const idx = Math.min(
            processSteps.length - 1,
            Math.max(0, Math.floor(progress * (processSteps.length - 0.01))),
          );
          setActiveStep((prev) => (prev === idx ? prev : idx));
        },
      });
    }, listRef);

    return () => {
      ctx.revert();
    };
  }, [canAnimate, lang]);

  const currentStep = processSteps[activeStep] ?? processSteps[0];

  return (
    <section
      id="proses"
      className="studio-process scroll-mt-28"
      aria-labelledby="studio-process-title"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <header className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-teal-ink">
              <TextScramble text={pick(homeProcessHeader.eyebrow, lang)} trigger="inview" />
            </p>
            <h2
              id="studio-process-title"
              className="mt-2 py-0.5 font-onest text-[clamp(2.2rem,4.3vw,3.9rem)] font-bold leading-[1.09] tracking-[-0.036em] text-[#12161B]"
            >
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {isId ? "Dari diskusi sampai rilis." : "From first call to launch."}
              </KineticText>
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#3A3F45]">
              {pick(homeProcessHeader.desc, lang)}
            </p>

            <div className="relative mt-8 flex items-center gap-5 rounded-[2px] border border-[#1F3F47]/18 bg-[#F6F7F8] p-5">
              <span className="arch-bracket arch-bracket--tl text-[#2F5F68]/60" aria-hidden="true" />
              <span className="arch-bracket arch-bracket--br text-[#2F5F68]/60" aria-hidden="true" />

              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  className="h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r={GAUGE_RADIUS}
                    fill="none"
                    stroke="rgba(31, 63, 71, 0.14)"
                    strokeWidth="5"
                  />
                  <circle
                    ref={arcRef}
                    cx="60"
                    cy="60"
                    r={GAUGE_RADIUS}
                    fill="none"
                    stroke="#2F5F68"
                    strokeWidth="5"
                    strokeLinecap="butt"
                    strokeDasharray={GAUGE_CIRCUMFERENCE}
                    strokeDashoffset={
                      canAnimate
                        ? GAUGE_CIRCUMFERENCE * (1 - 1 / processSteps.length)
                        : 0
                    }
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center font-mono tabular-nums">
                  <span className="font-onest text-xl font-bold text-[#12161B]">
                    0{activeStep + 1}
                  </span>
                  <span className="text-[10px] text-[#3A3F45]">
                    / 0{processSteps.length}
                  </span>
                </div>
              </div>

              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2F5F68]">
                  {isId ? "TAHAP AKTIF" : "ACTIVE STAGE"} // 0{activeStep + 1}
                </span>
                <p className="mt-1 font-onest text-lg font-bold text-[#12161B]">
                  {pick(currentStep.title, lang)}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#3A3F45]">
                  {pick(currentStep.description, lang)}
                </p>
              </div>
            </div>
          </header>

          <div className="relative pl-7 sm:pl-10 lg:col-span-7">
            <div
              className="absolute bottom-2 left-2 top-2 w-[2px] bg-[#1F3F47]/14 sm:left-3"
              aria-hidden="true"
            >
              <div
                ref={railFillRef}
                className="relative h-full w-full origin-top bg-gradient-to-b from-[#1F3F47] via-[#2F5F68] to-[#7FB3BC] shadow-[0_0_12px_rgba(127,179,188,0.55)]"
                style={{ transform: canAnimate ? "scaleY(0.12)" : "scaleY(1)" }}
              />
            </div>

            <ol ref={listRef} role="list">
              {processSteps.map((step, idx) => {
                const isActive = !canAnimate || idx <= activeStep;
                const isCurrent = idx === activeStep;
                return (
                  <li
                    key={step.id}
                    data-active={isCurrent}
                    className="studio-process__row"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[22px] top-7 h-2.5 w-2.5 rotate-45 border transition-all duration-300 sm:-left-[30px]",
                        isCurrent
                          ? "scale-110 border-[#1F3F47] bg-[#7FB3BC] shadow-[0_0_12px_rgba(127,179,188,0.85)]"
                          : isActive
                            ? "border-[#2F5F68] bg-[#2F5F68]"
                            : "border-[#1F3F47]/35 bg-white",
                      )}
                    />

                    <div className="flex items-start gap-5 sm:gap-7">
                      <span
                        className={cn(
                          "mt-0.5 font-mono text-sm font-bold tracking-[0.06em] tabular-nums transition-colors",
                          isCurrent
                            ? "text-[#12161B]"
                            : isActive
                              ? "text-[#2F5F68]"
                              : "text-[#4B5057]",
                        )}
                      >
                        {String(step.step).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-onest text-xl font-bold tracking-tight text-[#12161B]">
                          {pick(step.title, lang)}
                        </h3>
                        <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-[#3A3F45] sm:text-[15px]">
                          {pick(step.description, lang)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function StudioChapters() {
  return (
    <div className="studio-chapters">
      <CapabilityTicker />
      <ClientSpotlight />
      <SelectedWork />
      <StudioCapabilities />
      <StudioProcess />
      <IndustriesPreview />
      <StudioTrust />
      <FAQSection />
      <ConsultationCTA location="home_final" />
    </div>
  );
}
