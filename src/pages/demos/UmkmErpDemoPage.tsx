import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Coffee,
  Factory,
  Menu,
  Package,
  Receipt,
  ShieldCheck,
  Warehouse,
  X,
  XCircle,
} from "lucide-react";
import { PortfolioReturnPill } from "@/components/demos/DemoShell";
import { applyPageMeta } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";

type ErpTab = "tax" | "batches" | "bom" | "orders";
type QcStatus = "draft" | "in_progress" | "qc_pending" | "passed" | "rejected";
type TaxRegime = "pp55_final" | "pkp_normal";

type LocalizedText = { id: string; en: string };

interface BatchItem {
  id: string;
  code: string;
  date: string;
  product: LocalizedText;
  sku: string;
  responsible: string;
  roastProfile: LocalizedText;
  qtyPlanned: number;
  qtyActual: number;
  shrinkagePct: number;
  qcStatus: QcStatus;
  qcNotes: LocalizedText;
}

interface SkuItem {
  sku: string;
  name: LocalizedText;
  category: LocalizedText;
  hpp: number;
  price: number;
  shelfLifeDays: number;
  bom: { code: string; name: LocalizedText; qty: LocalizedText }[];
}

const INITIAL_BATCHES: BatchItem[] = [
  {
    id: "batch-1",
    code: "BATCH/2026/0001",
    date: "2026-11-15",
    product: {
      id: "Kopi Sangrai Arabika Arjuno 250g",
      en: "Arjuno Arabica Roasted Coffee 250g",
    },
    sku: "FG-KOP-ARJ250",
    responsible: "Hendra Wijaya (Head Roaster)",
    roastProfile: { id: "Medium Roast", en: "Medium Roast" },
    qtyPlanned: 40,
    qtyActual: 40,
    shrinkagePct: 19.0,
    qcStatus: "passed",
    qcNotes: {
      id: "Medium roast profile konsisten, kadar air green bean 11.2%, aroma floral & citrus lolos uji organoleptik oleh Staf QC (EMP-004).",
      en: "Consistent medium roast profile, 11.2% green bean moisture, floral & citrus aroma passed organoleptic testing by QC Staff (EMP-004).",
    },
  },
  {
    id: "batch-2",
    code: "BATCH/2026/0002",
    date: "2026-11-18",
    product: {
      id: "Artisan Dark Choco Cookies 150g",
      en: "Artisan Dark Choco Cookies 150g",
    },
    sku: "FG-KUE-CHOC150",
    responsible: "Rina Marlina (Artisan Baker)",
    roastProfile: { id: "Non-Kopi / Bakery", en: "Non-Coffee / Bakery" },
    qtyPlanned: 50,
    qtyActual: 48,
    shrinkagePct: 4.0,
    qcStatus: "qc_pending",
    qcNotes: {
      id: "Menunggu pengecekan kerenyahan dan bobot bersih 150g per kemasan oleh Dewi Lestari (EMP-004).",
      en: "Awaiting crispness check and 150g net weight verification per pack by Dewi Lestari (EMP-004).",
    },
  },
  {
    id: "batch-3",
    code: "BATCH/2026/0003",
    date: "2026-11-20",
    product: {
      id: "Kopi House Blend Nusantara 1kg (B2B)",
      en: "Nusantara House Blend Coffee 1kg (B2B)",
    },
    sku: "FG-KOP-HSB1000",
    responsible: "Hendra Wijaya (Head Roaster)",
    roastProfile: { id: "Medium-Dark", en: "Medium-Dark" },
    qtyPlanned: 25,
    qtyActual: 0,
    shrinkagePct: 18.8,
    qcStatus: "in_progress",
    qcNotes: {
      id: "Proses sangrai House Blend 60/40 untuk pesanan B2B Kafe.",
      en: "Roasting 60/40 House Blend for B2B Cafe order.",
    },
  },
];

const SKU_CATALOG: SkuItem[] = [
  {
    sku: "FG-KOP-ARJ250",
    name: {
      id: "Kopi Sangrai Arabika Arjuno 250g",
      en: "Arjuno Arabica Roasted Coffee 250g",
    },
    category: { id: "Produk Jadi", en: "Finished Goods" },
    hpp: 43000,
    price: 75000,
    shelfLifeDays: 90,
    bom: [
      {
        code: "RM-GB-ARB",
        name: { id: "Biji Kopi Mentah Arabika Arjuno", en: "Arjuno Arabica Green Beans" },
        qty: { id: "0,31 kg", en: "0.31 kg" },
      },
      {
        code: "RM-KMS-K250",
        name: { id: "Kemasan Standing Pouch Valve 250g", en: "250g Valve Standing Pouch" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
      {
        code: "RM-LBL-STK",
        name: { id: "Stiker Label Produk & Tanggal Sangrai", en: "Product & Roast Date Label Sticker" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
    ],
  },
  {
    sku: "FG-KOP-ARJ1000",
    name: {
      id: "Kopi Sangrai Arabika Arjuno 1kg (B2B)",
      en: "Arjuno Arabica Roasted Coffee 1kg (B2B)",
    },
    category: { id: "Produk Jadi", en: "Finished Goods" },
    hpp: 160000,
    price: 260000,
    shelfLifeDays: 90,
    bom: [
      {
        code: "RM-GB-ARB",
        name: { id: "Biji Kopi Mentah Arabika Arjuno", en: "Arjuno Arabica Green Beans" },
        qty: { id: "1,25 kg", en: "1.25 kg" },
      },
      {
        code: "RM-KMS-K1000",
        name: { id: "Kemasan Gusset Bag Valve 1kg", en: "1kg Valve Gusset Bag" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
      {
        code: "RM-LBL-STK",
        name: { id: "Stiker Label Produk & Tanggal Sangrai", en: "Product & Roast Date Label Sticker" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
    ],
  },
  {
    sku: "FG-KOP-HSB250",
    name: {
      id: "Kopi House Blend Nusantara 250g",
      en: "Nusantara House Blend Coffee 250g",
    },
    category: { id: "Produk Jadi", en: "Finished Goods" },
    hpp: 34000,
    price: 60000,
    shelfLifeDays: 90,
    bom: [
      {
        code: "RM-GB-ARB",
        name: { id: "Arabika Arjuno (60%)", en: "Arjuno Arabica (60%)" },
        qty: { id: "0,19 kg", en: "0.19 kg" },
      },
      {
        code: "RM-GB-RBS",
        name: { id: "Robusta Dampit (40%)", en: "Dampit Robusta (40%)" },
        qty: { id: "0,12 kg", en: "0.12 kg" },
      },
      {
        code: "RM-KMS-K250",
        name: { id: "Kemasan Standing Pouch Valve 250g", en: "250g Valve Standing Pouch" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
      {
        code: "RM-LBL-STK",
        name: { id: "Stiker Label Produk", en: "Product Label Sticker" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
    ],
  },
  {
    sku: "FG-KOP-HSB1000",
    name: {
      id: "Kopi House Blend Nusantara 1kg (B2B)",
      en: "Nusantara House Blend Coffee 1kg (B2B)",
    },
    category: { id: "Produk Jadi", en: "Finished Goods" },
    hpp: 125000,
    price: 210000,
    shelfLifeDays: 90,
    bom: [
      {
        code: "RM-GB-ARB",
        name: { id: "Arabika Arjuno (60%)", en: "Arjuno Arabica (60%)" },
        qty: { id: "0,75 kg", en: "0.75 kg" },
      },
      {
        code: "RM-GB-RBS",
        name: { id: "Robusta Dampit (40%)", en: "Dampit Robusta (40%)" },
        qty: { id: "0,50 kg", en: "0.50 kg" },
      },
      {
        code: "RM-KMS-K1000",
        name: { id: "Kemasan Gusset Bag Valve 1kg", en: "1kg Valve Gusset Bag" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
      {
        code: "RM-LBL-STK",
        name: { id: "Stiker Label Produk", en: "Product Label Sticker" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
    ],
  },
  {
    sku: "FG-KOP-IJN250",
    name: {
      id: "Kopi Sangrai Arabika Ijen Single Origin 250g",
      en: "Ijen Single Origin Arabica Roasted Coffee 250g",
    },
    category: { id: "Produk Jadi", en: "Finished Goods" },
    hpp: 47000,
    price: 82000,
    shelfLifeDays: 90,
    bom: [
      {
        code: "RM-GB-IJN",
        name: { id: "Biji Kopi Mentah Arabika Ijen", en: "Ijen Arabica Green Beans" },
        qty: { id: "0,31 kg", en: "0.31 kg" },
      },
      {
        code: "RM-KMS-K250",
        name: { id: "Kemasan Standing Pouch Valve 250g", en: "250g Valve Standing Pouch" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
      {
        code: "RM-LBL-STK",
        name: { id: "Stiker Label Produk", en: "Product Label Sticker" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
    ],
  },
  {
    sku: "FG-KUE-CHOC150",
    name: {
      id: "Artisan Dark Choco Cookies 150g",
      en: "Artisan Dark Choco Cookies 150g",
    },
    category: { id: "Produk Jadi", en: "Finished Goods" },
    hpp: 22000,
    price: 42000,
    shelfLifeDays: 60,
    bom: [
      {
        code: "RM-TPG-TRG",
        name: { id: "Tepung Terigu Protein Sedang", en: "All-Purpose Wheat Flour" },
        qty: { id: "0,08 kg", en: "0.08 kg" },
      },
      {
        code: "RM-MNT-BRS",
        name: { id: "Mentega Tawar Artisan", en: "Artisan Unsalted Butter" },
        qty: { id: "0,05 kg", en: "0.05 kg" },
      },
      {
        code: "RM-CKL-DRK",
        name: { id: "Cokelat Hitam Couverture 70%", en: "70% Dark Couverture Chocolate" },
        qty: { id: "0,04 kg", en: "0.04 kg" },
      },
      {
        code: "RM-GLA-ARN",
        name: { id: "Gula Aren Semut Organik", en: "Organic Palm Sugar" },
        qty: { id: "0,03 kg", en: "0.03 kg" },
      },
      {
        code: "RM-SSU-UHT",
        name: { id: "Susu Cair Full Cream", en: "Full Cream Liquid Milk" },
        qty: { id: "0,02 L", en: "0.02 L" },
      },
      {
        code: "RM-KMS-BOX",
        name: { id: "Kotak Kemasan Kue Artisan", en: "Artisan Cookie Box" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
    ],
  },
  {
    sku: "FG-KUE-AREN150",
    name: {
      id: "Artisan Palm Sugar Butter Cookies 150g",
      en: "Artisan Palm Sugar Butter Cookies 150g",
    },
    category: { id: "Produk Jadi", en: "Finished Goods" },
    hpp: 19000,
    price: 38000,
    shelfLifeDays: 60,
    bom: [
      {
        code: "RM-TPG-TRG",
        name: { id: "Tepung Terigu Protein Sedang", en: "All-Purpose Wheat Flour" },
        qty: { id: "0,09 kg", en: "0.09 kg" },
      },
      {
        code: "RM-MNT-BRS",
        name: { id: "Mentega Tawar Artisan", en: "Artisan Unsalted Butter" },
        qty: { id: "0,06 kg", en: "0.06 kg" },
      },
      {
        code: "RM-GLA-ARN",
        name: { id: "Gula Aren Semut Organik", en: "Organic Palm Sugar" },
        qty: { id: "0,05 kg", en: "0.05 kg" },
      },
      {
        code: "RM-SSU-UHT",
        name: { id: "Susu Cair Full Cream", en: "Full Cream Liquid Milk" },
        qty: { id: "0,02 L", en: "0.02 L" },
      },
      {
        code: "RM-KMS-BOX",
        name: { id: "Kotak Kemasan Kue Artisan", en: "Artisan Cookie Box" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
    ],
  },
  {
    sku: "FG-BND-HAMP",
    name: {
      id: "Paket Hampers Kopi & Cookies Nusantara",
      en: "Nusantara Coffee & Cookies Hampers",
    },
    category: { id: "Paket/Hampers", en: "Bundle / Hampers" },
    hpp: 69000,
    price: 125000,
    shelfLifeDays: 60,
    bom: [
      {
        code: "FG-KOP-ARJ250",
        name: { id: "Kopi Sangrai Arabika Arjuno 250g", en: "Arjuno Arabica Roasted Coffee 250g" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
      {
        code: "FG-KUE-CHOC150",
        name: { id: "Artisan Dark Choco Cookies 150g", en: "Artisan Dark Choco Cookies 150g" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
      {
        code: "RM-KMS-BOX",
        name: { id: "Kotak Kemasan Tambahan/Hampers", en: "Gift / Hampers Packaging Box" },
        qty: { id: "1 pcs", en: "1 pcs" },
      },
    ],
  },
];

const SAMPLE_ORDERS = [
  {
    id: "SO-B2B-01",
    customer: { id: "Kopi Senja Malang", en: "Kopi Senja Malang" },
    channel: { id: "B2B Kafe/Resto", en: "B2B Cafe/Restaurant" },
    date: "2026-11-16",
    terms: { id: "Net 14 Hari", en: "Net 14 Days" },
    lines: {
      id: "10× House Blend 1kg + 5× Arabika Arjuno 1kg",
      en: "10× House Blend 1kg + 5× Arjuno Arabica 1kg",
    },
    revenue: 3400000,
    hpp: 2050000,
  },
  {
    id: "SO-B2C-01",
    customer: { id: "Pelanggan Retail Toko Offline", en: "Offline Store Retail Customers" },
    channel: { id: "B2C Retail/Online", en: "B2C Retail/Online" },
    date: "2026-11-18",
    terms: { id: "Tunai / QRIS", en: "Cash / QRIS" },
    lines: {
      id: "4× Arabika Arjuno 250g + 6× Dark Choco Cookies + 2× Hampers",
      en: "4× Arjuno Arabica 250g + 6× Dark Choco Cookies + 2× Hampers",
    },
    revenue: 802000,
    hpp: 442000,
  },
];

function formatIdr(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function UmkmErpDemoPage() {
  const { lang } = useLang();
  const [activeTab, setActiveTab] = useState<ErpTab>("tax");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [taxRegime, setTaxRegime] = useState<TaxRegime>("pp55_final");
  const [taxPaid, setTaxPaid] = useState(false);
  const [ntpnInput, setNtpnInput] = useState("NTPN-202611-8841");
  const [batches, setBatches] = useState<BatchItem[]>(INITIAL_BATCHES);
  const [selectedSku, setSelectedSku] = useState<string>(SKU_CATALOG[0].sku);
  const [simRevenue, setSimRevenue] = useState<number>(4202000);

  useEffect(() => {
    applyPageMeta(
      {
        id: {
          title: "Demo Sistem UMKM ERP — CV Nusantara Roastery & Artisan Bakery",
          description:
            "Simulasi interaktif sistem ERP manufaktur UMKM (umkm_erp): PPh Final UMKM 0,5% (PP 55/2022), 8 BOM manufaktur, Batch Produksi & QC, serta margin B2B/B2C.",
        },
        en: {
          title: "SMB ERP System Demo — CV Nusantara Roastery & Artisan Bakery",
          description:
            "Interactive simulation of an integrated SMB manufacturing ERP (umkm_erp): Indonesia PPh Final 0.5% (PP 55/2022), 8 manufacturing BOMs, Batch Production & QC, and B2B/B2C margins.",
        },
        paths: {
          id: routes.demoDetail("id", "nusantara-roastery-erp"),
          en: routes.demoDetail("en", "nusantara-roastery-erp"),
        },
      },
      lang,
    );
    trackEvent("demo_open", { slug: "nusantara-roastery-erp", location: "demo_page" });
  }, [lang]);

  const totals = useMemo(() => {
    const baseRevenue = SAMPLE_ORDERS.reduce((sum, o) => sum + o.revenue, 0);
    const totalHpp = SAMPLE_ORDERS.reduce((sum, o) => sum + o.hpp, 0);
    const grossProfit = baseRevenue - totalHpp;
    const grossMarginPct = (grossProfit / baseRevenue) * 100;
    const pphFinal = taxRegime === "pp55_final" ? baseRevenue * 0.005 : 0;
    const ppnEst = taxRegime === "pkp_normal" ? baseRevenue * 0.11 : 0;
    return { baseRevenue, totalHpp, grossProfit, grossMarginPct, pphFinal, ppnEst };
  }, [taxRegime]);

  const activeSkuItem = useMemo(
    () => SKU_CATALOG.find((s) => s.sku === selectedSku) ?? SKU_CATALOG[0],
    [selectedSku],
  );

  const updateBatchStatus = (id: string, nextStatus: QcStatus) => {
    setBatches((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const nextActual =
          nextStatus === "passed" && b.qtyActual === 0 ? b.qtyPlanned : b.qtyActual;
        return { ...b, qcStatus: nextStatus, qtyActual: nextActual };
      }),
    );
  };

  const whatsappUrl = buildWhatsAppUrl(
    lang === "id"
      ? "Halo AppVibe, saya baru melihat demo Sistem UMKM ERP (CV Nusantara Roastery) dan ingin diskusi sistem ERP untuk bisnis kami."
      : "Hi AppVibe, I just explored the SMB ERP System demo (CV Nusantara Roastery) and would like to discuss an ERP system for our business.",
  );

  const tabs: { id: ErpTab; label: { id: string; en: string }; icon: typeof Receipt }[] = [
    {
      id: "tax",
      label: { id: "Pajak & Omzet (0,5%)", en: "Tax & Revenue (0.5%)" },
      icon: Receipt,
    },
    {
      id: "batches",
      label: { id: "Batch Produksi & QC", en: "Production & QC Batches" },
      icon: ClipboardCheck,
    },
    {
      id: "bom",
      label: { id: "8 SKU & BOM HPP", en: "8 SKUs & BOM Costing" },
      icon: Factory,
    },
    {
      id: "orders",
      label: { id: "Order B2B/B2C & Margin", en: "B2B/B2C Orders & Margin" },
      icon: Calculator,
    },
  ];

  const qcBadge = (status: QcStatus) => {
    switch (status) {
      case "passed":
        return "bg-emerald-950/70 text-emerald-300 border-emerald-700/60";
      case "qc_pending":
        return "bg-amber-950/70 text-amber-300 border-amber-700/60";
      case "in_progress":
        return "bg-sky-950/70 text-sky-300 border-sky-700/60";
      case "rejected":
        return "bg-rose-950/70 text-rose-300 border-rose-700/60";
      default:
        return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  const qcLabel = (status: QcStatus) => {
    const map: Record<QcStatus, { id: string; en: string }> = {
      draft: { id: "Draft", en: "Draft" },
      in_progress: { id: "Proses Produksi", en: "In Production" },
      qc_pending: { id: "Menunggu QC", en: "QC Pending" },
      passed: { id: "Lolos QC", en: "Passed QC" },
      rejected: { id: "Karantina / Ditolak", en: "Quarantined" },
    };
    return map[status][lang];
  };

  const activeTabMeta = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  const handleSelectTab = (tabId: ErpTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between p-4 pb-20">
      <div>
        {/* Brand / Company Badge */}
        <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-600/20 text-amber-400 ring-1 ring-amber-500/40">
              <Coffee className="h-5 w-5" aria-hidden />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                  {lang === "id" ? "UMKM ERP" : "SMB ERP"}
                </span>
                <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                  umkm_erp
                </span>
              </div>
              <p className="mt-0.5 truncate text-sm font-semibold text-white">
                CV Nusantara Roastery
              </p>
              <p className="truncate text-[11px] text-slate-400">
                Artisan Bakery · Malang
              </p>
            </div>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={lang === "id" ? "Tutup menu" : "Close menu"}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <div className="mt-5">
          <p className="px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            {lang === "id" ? "Modul UMKM ERP" : "SMB ERP Modules"}
          </p>
          <nav className="mt-2 space-y-1" aria-label={lang === "id" ? "Modul UMKM ERP" : "SMB ERP Modules"}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors",
                    isActive
                      ? "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/40"
                      : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />
                  <span className="truncate">{tab.label[lang]}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Quick Summary / Legalitas Status Card */}
      <div className="mt-6 space-y-3">
        <div className="rounded-lg border border-slate-800 bg-[#12141A] p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {lang === "id" ? "Status Pajak" : "Tax Regime"}
            </span>
            <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
              {taxRegime === "pp55_final" ? "PP 55/2022 · 0.5%" : "PKP · PPN 11%"}
            </span>
          </div>
          <dl className="mt-2.5 space-y-1.5 font-mono text-[11px] text-slate-400">
            <div className="flex justify-between gap-2">
              <dt>NIB</dt>
              <dd className="text-slate-200">1248000918273</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>NPWP</dt>
              <dd className="text-slate-200">91.482.731.8-652</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>QC Passed</dt>
              <dd className="text-emerald-400">
                {batches.filter((b) => b.qcStatus === "passed").length}/{batches.length} Batch
              </dd>
            </div>
          </dl>
          <div className="mt-3 flex items-center gap-1.5 border-t border-slate-800 pt-2.5 text-[11px] text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{lang === "id" ? "Halal MUI & P-IRT Aktif" : "Halal MUI & P-IRT Active"}</span>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[40px] w-full items-center justify-center rounded-md bg-amber-500 px-3 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
        >
          {lang === "id" ? "Konsultasi Sistem ERP" : "Discuss ERP System"}
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#12141A] text-slate-100 lg:flex">
      {/* Desktop Persistent Left Sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0 lg:border-r lg:border-slate-800 lg:bg-[#181B23]">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {renderSidebarContent(false)}
        </div>
      </aside>

      {/* Mobile & Tablet Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto border-r border-slate-800 bg-[#181B23] shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col pb-24">
        {/* Mobile & Tablet Top Header Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-800 bg-[#181B23]/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={lang === "id" ? "Buka menu modul" : "Open module menu"}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                {lang === "id" ? "UMKM ERP" : "SMB ERP"} · {activeTabMeta.label[lang]}
              </p>
              <h1 className="truncate text-sm font-semibold text-white">
                CV Nusantara Roastery &amp; Artisan Bakery
              </h1>
            </div>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-md bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
          >
            {lang === "id" ? "Konsultasi" : "Consult"}
          </a>
        </header>

        {/* Desktop Top Context Bar */}
        <header className="hidden items-center justify-between gap-4 border-b border-slate-800 bg-[#181B23]/60 px-6 py-4 lg:flex">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              {lang === "id" ? "UMKM ERP" : "SMB ERP"} · umkm_erp · {activeTabMeta.label[lang]}
            </p>
            <h1 className="mt-0.5 truncate text-lg font-semibold text-white">
              CV Nusantara Roastery &amp; Artisan Bakery
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-xs text-slate-400">
            <span>{lang === "id" ? "12 Bahan Baku" : "12 Raw Materials"}</span>
            <span>·</span>
            <span>{lang === "id" ? "8 SKU & BOM" : "8 SKUs & BOMs"}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
              PP 55/2022 Ready
            </span>
          </div>
        </header>

        {/* Main Dashboard Workspace */}
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
          {/* Top Context Strip */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-lg border border-slate-800 bg-[#181B23] p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {lang === "id" ? "Omzet Bruto (2026-11)" : "Gross Revenue (2026-11)"}
            </p>
            <p className="mt-2 text-2xl font-bold text-white">
              {formatIdr(totals.baseRevenue)}
            </p>
            <p className="mt-1 text-xs text-emerald-400">
              {lang === "id" ? "B2B Kafe + B2C Retail" : "B2B Cafe + B2C Retail"}
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#181B23] p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {lang === "id" ? "Total HPP (8 BOM)" : "Total COGS (8 BOMs)"}
            </p>
            <p className="mt-2 text-2xl font-bold text-white">
              {formatIdr(totals.totalHpp)}
            </p>
            <p className="mt-1 text-xs text-amber-300/90">
              {lang === "id" ? "Susut sangrai kopi ~19%" : "Coffee roasting shrinkage ~19%"}
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#181B23] p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {lang === "id" ? "Laba Kotor & Margin" : "Gross Profit & Margin"}
            </p>
            <p className="mt-2 text-2xl font-bold text-emerald-400">
              {formatIdr(totals.grossProfit)}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Margin {totals.grossMarginPct.toFixed(1)}%
            </p>
          </div>

          <div className="rounded-lg border border-amber-600/50 bg-amber-950/20 p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
              {taxRegime === "pp55_final"
                ? lang === "id"
                  ? "PPh Final UMKM (0,5%)"
                  : "MSME Final Tax (0.5%)"
                : lang === "id"
                  ? "Simulasi PKP Normal (PPN 11%)"
                  : "Normal PKP Simulation (11% VAT)"}
            </p>
            <p className="mt-2 text-2xl font-bold text-amber-200">
              {taxRegime === "pp55_final"
                ? formatIdr(totals.pphFinal)
                : formatIdr(totals.ppnEst)}
            </p>
            <p className="mt-1 text-xs text-amber-300/80">
              {taxRegime === "pp55_final"
                ? lang === "id"
                  ? "PP 55/2022 · Non-PKP"
                  : "PP 55/2022 Compliant · Non-PKP"
                : lang === "id"
                  ? "PPh Final = Rp 0 (Mode PKP)"
                  : "PPh Final = IDR 0 (PKP Mode)"}
            </p>
          </div>
        </div>

        {/* Tab 1: Tax Summary & Simulator */}
        {activeTab === "tax" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="rounded-lg border border-slate-800 bg-[#181B23] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {lang === "id"
                      ? "Rekapitulasi Pajak Bulanan (umkm.tax.summary)"
                      : "Monthly Tax Summary (umkm.tax.summary)"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {lang === "id"
                      ? "Periode 2026-11 (01 Nov – 30 Nov 2026) · Terhubung otomatis ke Sales Order terkonfirmasi"
                      : "Period 2026-11 (01 Nov – 30 Nov 2026) · Auto-aggregated from confirmed Sales Orders"}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
                    taxPaid
                      ? "border-emerald-700/60 bg-emerald-950/70 text-emerald-300"
                      : "border-amber-700/60 bg-amber-950/70 text-amber-300",
                  )}
                >
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                  {taxPaid
                    ? lang === "id"
                      ? "Sudah Lapor & Bayar"
                      : "Reported & Paid"
                    : lang === "id"
                      ? "Terkonfirmasi"
                      : "Confirmed"}
                </span>
              </div>

              {/* Regime Switch */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-800 bg-[#12141A] p-4">
                <div>
                  <p className="text-sm font-medium text-white">
                    {lang === "id" ? "Rezim Pajak Perusahaan (res.company)" : "Company Tax Regime (res.company)"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {lang === "id"
                      ? "Uji perpindahan antara PPh Final 0,5% (omzet < Rp 4,8M/thn) dan PKP Normal."
                      : "Toggle between PPh Final 0.5% (revenue < IDR 4.8B/yr) and Normal PKP."}
                  </p>
                </div>
                <div className="inline-flex rounded-md border border-slate-700 bg-slate-900 p-1">
                  <button
                    type="button"
                    onClick={() => setTaxRegime("pp55_final")}
                    className={cn(
                      "rounded px-3 py-1.5 text-xs font-medium transition-colors",
                      taxRegime === "pp55_final"
                        ? "bg-amber-500 text-slate-950"
                        : "text-slate-300 hover:text-white",
                    )}
                  >
                    {lang === "id" ? "PP 55/2022 (0,5%)" : "PP 55/2022 (0.5%)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaxRegime("pkp_normal")}
                    className={cn(
                      "rounded px-3 py-1.5 text-xs font-medium transition-colors",
                      taxRegime === "pkp_normal"
                        ? "bg-amber-500 text-slate-950"
                        : "text-slate-300 hover:text-white",
                    )}
                  >
                    {lang === "id" ? "PKP Normal (11%)" : "Normal PKP (11% VAT)"}
                  </button>
                </div>
              </div>

              {/* NTPN Payment Recording */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs uppercase text-slate-400">
                    {lang === "id" ? "Kode Bukti Setor (NTPN)" : "Tax Payment Code (NTPN)"}
                  </label>
                  <input
                    type="text"
                    value={ntpnInput}
                    onChange={(e) => setNtpnInput(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#12141A] px-3 py-2 font-mono text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => setTaxPaid((v) => !v)}
                    className={cn(
                      "w-full rounded-md px-4 py-2 text-sm font-semibold transition-colors",
                      taxPaid
                        ? "border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                        : "bg-emerald-600 text-white hover:bg-emerald-500",
                    )}
                  >
                    {taxPaid
                      ? lang === "id"
                        ? "Reset Status ke Terkonfirmasi"
                        : "Reset to Confirmed"
                      : lang === "id"
                        ? "Tandai Sudah Bayar & Simpan NTPN"
                        : "Mark Paid & Save NTPN"}
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-3 border-t border-slate-800 pt-5 text-xs text-slate-400 sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <Warehouse className="h-4 w-4 text-amber-400" aria-hidden />
                  <span>
                    {lang === "id"
                      ? "3 Sub-Lokasi: Bahan Baku, Barang Jadi, Karantina QC"
                      : "3 Sub-Locations: Raw Materials, Finished Goods, QC Quarantine"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-amber-400" aria-hidden />
                  <span>
                    {lang === "id"
                      ? "12 Bahan Baku & Kemasan · 8 Produk Jadi"
                      : "12 Raw Materials & Packaging · 8 Finished Goods"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden />
                  <span>
                    {lang === "id"
                      ? "3 Grup RBAC & QWeb PDF Report"
                      : "3 RBAC Groups & QWeb PDF Report"}
                  </span>
                </div>
              </div>
            </section>

            {/* Interactive PPh Final Simulator */}
            <section className="rounded-lg border border-slate-800 bg-[#181B23] p-6 lg:col-span-5">
              <h2 className="text-lg font-semibold text-white">
                {lang === "id"
                  ? "Simulator PPh Final 0,5% Bulanan"
                  : "Monthly 0.5% PPh Final Simulator"}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {lang === "id"
                  ? "Geser simulasi omzet bulanan untuk melihat kewajiban PPh Final UMKM otomatis."
                  : "Adjust monthly revenue to preview automatic UMKM PPh Final calculation."}
              </p>

              <div className="mt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">
                    {lang === "id" ? "Simulasi Omzet Bruto" : "Simulated Gross Revenue"}
                  </span>
                  <span className="font-mono font-semibold text-amber-300">
                    {formatIdr(simRevenue)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000000}
                  max={400000000}
                  step={500000}
                  value={simRevenue}
                  onChange={(e) => setSimRevenue(Number(e.target.value))}
                  className="mt-3 w-full accent-amber-500"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-500">
                  <span>{lang === "id" ? "Rp 1 jt" : "IDR 1M"}</span>
                  <span>{lang === "id" ? "Rp 200 jt" : "IDR 200M"}</span>
                  <span>{lang === "id" ? "Rp 400 jt/bln" : "IDR 400M/mo"}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3 rounded-md border border-slate-800 bg-[#12141A] p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">
                    {lang === "id" ? "Proyeksi Omzet Tahunan" : "Projected Annual Revenue"}
                  </span>
                  <span className="font-mono text-white">{formatIdr(simRevenue * 12)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">
                    {lang === "id"
                      ? "Status Batas UMKM (Rp 4,8 M/thn)"
                      : "MSME Threshold Status (IDR 4.8B/yr)"}
                  </span>
                  <span
                    className={cn(
                      "font-semibold",
                      simRevenue * 12 <= 4800000000 ? "text-emerald-400" : "text-rose-400",
                    )}
                  >
                    {simRevenue * 12 <= 4800000000
                      ? lang === "id"
                        ? "Memenuhi PP 55/2022"
                        : "PP 55/2022 Compliant"
                      : lang === "id"
                        ? "Wajib PKP (> Rp 4,8 M)"
                        : "PKP Required (> IDR 4.8B)"}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-800 pt-3">
                  <span className="font-medium text-amber-300">
                    {lang === "id" ? "PPh Final 0,5% / Bulan" : "MSME Final Tax (0.5% / Mo)"}
                  </span>
                  <span className="font-mono text-lg font-bold text-amber-300">
                    {formatIdr(simRevenue * 0.005)}
                  </span>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Tab 2: Batch Produksi & QC */}
        {activeTab === "batches" && (
          <section className="rounded-lg border border-slate-800 bg-[#181B23] p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {lang === "id"
                    ? "Alur Batch Produksi & Quality Control (umkm.production.batch)"
                    : "Production Batch & Quality Control Flow (umkm.production.batch)"}
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  {lang === "id"
                    ? "Klik tombol aksi pada setiap batch untuk mencoba alur status QC hingga pemisahan stok Karantina."
                    : "Click the action buttons on each batch to test the QC workflow and quarantine routing."}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {batches.map((batch) => (
                <div
                  key={batch.id}
                  className="rounded-lg border border-slate-800 bg-[#12141A] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-amber-300">
                          {batch.code}
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                            qcBadge(batch.qcStatus),
                          )}
                        >
                          {qcLabel(batch.qcStatus)}
                        </span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                          {batch.roastProfile[lang]}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-semibold text-white">
                        {batch.product[lang]}{" "}
                        <span className="font-mono text-xs text-slate-400">({batch.sku})</span>
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {batch.date} · {batch.responsible} · Target: {batch.qtyPlanned} pcs ·{" "}
                        {lang === "id" ? "Aktual" : "Actual"}:{" "}
                        <strong className="text-white">{batch.qtyActual} pcs</strong> ·{" "}
                        {lang === "id" ? "Susut" : "Shrinkage"}: {batch.shrinkagePct}%
                      </p>
                      <p className="mt-2 text-sm text-slate-300">{batch.qcNotes[lang]}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {batch.qcStatus === "in_progress" && (
                        <button
                          type="button"
                          onClick={() => updateBatchStatus(batch.id, "qc_pending")}
                          className="rounded bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
                        >
                          {lang === "id" ? "Ajukan QC" : "Submit for QC"}
                        </button>
                      )}
                      {batch.qcStatus === "qc_pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateBatchStatus(batch.id, "passed")}
                            className="inline-flex items-center gap-1 rounded bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                            {lang === "id" ? "Lolos QC" : "Pass QC"}
                          </button>
                          <button
                            type="button"
                            onClick={() => updateBatchStatus(batch.id, "rejected")}
                            className="inline-flex items-center gap-1 rounded bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                          >
                            <XCircle className="h-3.5 w-3.5" aria-hidden />
                            {lang === "id" ? "Karantina" : "Quarantine"}
                          </button>
                        </>
                      )}
                      {(batch.qcStatus === "passed" || batch.qcStatus === "rejected") && (
                        <button
                          type="button"
                          onClick={() => updateBatchStatus(batch.id, "qc_pending")}
                          className="rounded border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
                        >
                          {lang === "id" ? "Uji Ulang QC" : "Re-test QC"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab 3: 8 SKU & BOM */}
        {activeTab === "bom" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="rounded-lg border border-slate-800 bg-[#181B23] p-6 lg:col-span-7">
              <h2 className="text-lg font-semibold text-white">
                {lang === "id"
                  ? "Katalog 8 Produk Jadi & Margin Kotor"
                  : "8 Finished Goods Catalog & Gross Margin"}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {lang === "id"
                  ? "Klik salah satu SKU untuk memeriksa rincian Bill of Materials (mrp.bom)."
                  : "Click any SKU to inspect its Bill of Materials (mrp.bom) breakdown."}
              </p>

              <div className="mt-4 space-y-2">
                {SKU_CATALOG.map((item) => {
                  const marginPct = ((item.price - item.hpp) / item.price) * 100;
                  const isSelected = item.sku === activeSkuItem.sku;
                  return (
                    <button
                      key={item.sku}
                      type="button"
                      onClick={() => setSelectedSku(item.sku)}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 rounded-md border p-3.5 text-left transition-colors",
                        isSelected
                          ? "border-amber-500/70 bg-amber-950/20"
                          : "border-slate-800 bg-[#12141A] hover:border-slate-700",
                      )}
                    >
                      <div>
                        <p className="font-mono text-xs text-amber-300">{item.sku}</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">{item.name[lang]}</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {lang === "id" ? "HPP" : "COGS"} {formatIdr(item.hpp)} ·{" "}
                          {lang === "id" ? "Jual" : "Price"} {formatIdr(item.price)}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block rounded bg-emerald-950/70 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                          {marginPct.toFixed(1)}%
                        </span>
                        <p className="mt-1 text-[11px] text-slate-400">
                          {item.shelfLifeDays} {lang === "id" ? "hari" : "days"}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-lg border border-slate-800 bg-[#181B23] p-6 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
                mrp.bom · {activeSkuItem.sku}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-white">{activeSkuItem.name[lang]}</h3>
              <p className="mt-1 text-xs text-slate-400">
                {activeSkuItem.category[lang]} ·{" "}
                {lang === "id"
                  ? `Masa simpan ${activeSkuItem.shelfLifeDays} hari (FEFO/FIFO)`
                  : `Shelf life ${activeSkuItem.shelfLifeDays} days (FEFO/FIFO)`}
              </p>

              <div className="mt-5 space-y-2.5">
                {activeSkuItem.bom.map((line) => (
                  <div
                    key={line.code}
                    className="flex items-center justify-between rounded border border-slate-800 bg-[#12141A] px-3.5 py-2.5 text-sm"
                  >
                    <div>
                      <span className="font-mono text-xs text-amber-300">{line.code}</span>
                      <p className="text-slate-200">{line.name[lang]}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-white">
                      {line.qty[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Tab 4: Orders B2B & B2C */}
        {activeTab === "orders" && (
          <section className="rounded-lg border border-slate-800 bg-[#181B23] p-6">
            <h2 className="text-lg font-semibold text-white">
              {lang === "id"
                ? "Analisis Order B2B / B2C, Margin & Estimasi PPh Final"
                : "B2B / B2C Order Analysis, Margin & PPh Final Estimate"}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {lang === "id"
                ? "Setiap Sales Order otomatis menghitung Total HPP, Margin Kotor, dan Estimasi PPh Final 0,5%."
                : "Every Sales Order automatically computes Total COGS, Gross Margin, and 0.5% PPh Final Estimate."}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {SAMPLE_ORDERS.map((order) => {
                const margin = order.revenue - order.hpp;
                const marginPct = (margin / order.revenue) * 100;
                const pph = order.revenue * 0.005;
                return (
                  <div
                    key={order.id}
                    className="rounded-lg border border-slate-800 bg-[#12141A] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-amber-300">{order.id}</span>
                      <span className="rounded bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-200">
                        {order.channel[lang]}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-white">
                      {order.customer[lang]}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {order.date} · {lang === "id" ? "Termin" : "Terms"}: {order.terms[lang]}
                    </p>
                    <p className="mt-3 rounded bg-slate-900/90 px-3 py-2 text-xs text-slate-300">
                      {order.lines[lang]}
                    </p>
                    <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-800 pt-4 text-xs">
                      <div>
                        <dt className="text-slate-400">
                          {lang === "id" ? "Omzet Order" : "Order Revenue"}
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-semibold text-white">
                          {formatIdr(order.revenue)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">
                          {lang === "id" ? "Total HPP" : "Total COGS"}
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm text-slate-200">
                          {formatIdr(order.hpp)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">
                          {lang === "id" ? "Margin Kotor" : "Gross Margin"}
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-semibold text-emerald-400">
                          {formatIdr(margin)} ({marginPct.toFixed(1)}%)
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">
                          {lang === "id" ? "Est. PPh Final 0,5%" : "Est. Final Tax (0.5%)"}
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-semibold text-amber-300">
                          {formatIdr(pph)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                );
              })}
            </div>
          </section>
        )}
        </main>
      </div>

      <PortfolioReturnPill slug="nusantara-roastery-erp" />
    </div>
  );
}
