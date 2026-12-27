import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export type CompanyProfilePreviewVariant =
  | "hero"
  | "services"
  | "portfolio"
  | "inquiry"
  | "testimonials";

type CompanyProfilePreviewProps = {
  variant: CompanyProfilePreviewVariant;
  className?: string;
};

const SERVICES = [
  {
    name: { id: "Audit Operasional", en: "Operational Audit" },
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: { id: "Penyusunan SOP", en: "SOP Development" },
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: { id: "Optimasi Sales", en: "Sales Optimization" },
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    name: { id: "Digitalisasi Workflow", en: "Workflow Digitalization" },
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: { id: "Pendampingan Manajemen", en: "Management Advisory" },
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: { id: "Dashboard Reporting", en: "Reporting Dashboard" },
    color: "bg-rose-100 text-rose-700",
  },
];

const PROJECTS = [
  {
    title: {
      id: "Digitalisasi inquiry vendor interior",
      en: "Interior vendor inquiry digitalization",
    },
    tag: { id: "Vendor B2B", en: "B2B Vendor" },
  },
  {
    title: {
      id: "SOP customer service klinik",
      en: "Clinic customer service SOP",
    },
    tag: { id: "Klinik", en: "Clinic" },
  },
  {
    title: {
      id: "Dashboard sales distributor",
      en: "Distributor sales dashboard",
    },
    tag: { id: "Distribusi", en: "Distribution" },
  },
  {
    title: {
      id: "Optimasi booking renovasi",
      en: "Renovation booking optimization",
    },
    tag: { id: "Kontraktor", en: "Contractor" },
  },
];

const TESTIMONIALS = [
  {
    id: "Informasi layanan jadi lebih rapi dan calon klien lebih mudah paham.",
    en: "Service information is much clearer and prospective clients understand it easily.",
  },
  {
    id: "Tim sales menjelaskan layanan tanpa mengulang dari awal.",
    en: "The sales team explains services without repeating everything from scratch.",
  },
  {
    id: "Tampilan bisnis jadi jauh lebih profesional.",
    en: "Our business presence looks far more professional.",
  },
  {
    id: "Form inquiry membuat calon klien lebih mudah masuk.",
    en: "The inquiry form makes it much easier for prospective clients to reach out.",
  },
];

export function CompanyProfilePreview({
  variant,
  className,
}: CompanyProfilePreviewProps) {
  return (
    <div className={cn("flex h-full min-h-[180px] flex-col", className)}>
      {variant === "hero" && <HeroPreview />}
      {variant === "services" && <ServicesPreview />}
      {variant === "portfolio" && <PortfolioPreview />}
      {variant === "inquiry" && <InquiryPreview />}
      {variant === "testimonials" && <TestimonialsPreview />}
    </div>
  );
}

function HeroPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-brand-navy via-blue-900 to-violet-900 p-4 text-white">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded bg-brand-cyan/80" />
          <span className="text-[10px] font-semibold tracking-wide">
            Arunika Konsultan
          </span>
        </div>
        <div className="flex gap-2">
          <span className="text-[8px] text-blue-200">
            {lang === "id" ? "Layanan" : "Services"}
          </span>
          <span className="text-[8px] text-blue-200">Portfolio</span>
          <span className="text-[8px] text-blue-200">
            {lang === "id" ? "Kontak" : "Contact"}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-[8px] font-medium uppercase tracking-wider text-brand-cyan">
          {lang === "id"
            ? "Konsultan Operasional & Pengembangan Bisnis"
            : "Operations & Business Development Consulting"}
        </p>
        <h3 className="mt-1 text-xs font-bold leading-tight">
          {lang === "id"
            ? "Membantu bisnis tumbuh lebih rapi, terukur, dan siap berkembang"
            : "Helping businesses grow with structure, clarity, and scalability"}
        </h3>
        <p className="mt-1.5 text-[9px] leading-relaxed text-blue-100/90">
          {lang === "id"
            ? "Untuk UMKM naik kelas, perusahaan lokal, dan vendor B2B"
            : "For scaling SMEs, local enterprises, and B2B vendors"}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {(lang === "id"
            ? ["10+ tahun", "UMKM & B2B", "Terukur"]
            : ["10+ years", "SME & B2B", "Measurable"]
          ).map((badge) => (
            <span
              key={badge}
              className="rounded-full bg-white/10 px-2 py-0.5 text-[7px] text-blue-100"
            >
              {badge}
            </span>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <span className="rounded-md bg-cta-gradient px-2.5 py-1 text-[8px] font-semibold text-white">
            {lang === "id" ? "Konsultasi Gratis" : "Free Consultation"}
          </span>
          <span className="rounded-md border border-white/30 px-2.5 py-1 text-[8px] text-white/90">
            {lang === "id" ? "Lihat Portfolio" : "View Portfolio"}
          </span>
        </div>
      </div>
    </div>
  );
}

function ServicesPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full flex-col bg-brand-light p-3">
      <p className="text-[9px] font-semibold text-brand-navy">
        {lang === "id" ? "Layanan Kami" : "Our Services"}
      </p>
      <p className="text-[7px] text-brand-muted">
        {lang === "id"
          ? "6 layanan jasa profesional"
          : "6 professional services"}
      </p>
      <div className="mt-2 grid flex-1 grid-cols-3 gap-1.5">
        {SERVICES.map((service) => (
          <div
            key={service.name.id}
            className="flex flex-col rounded-lg border border-brand-border bg-white p-1.5 shadow-sm"
          >
            <div className={cn("mb-1 h-3 w-3 rounded", service.color)} />
            <p className="text-[6px] font-semibold leading-tight text-brand-navy">
              {pick(service.name, lang)}
            </p>
            <div className="mt-1 space-y-0.5">
              <div className="h-0.5 w-full rounded bg-slate-100" />
              <div className="h-0.5 w-4/5 rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioPreview() {
  const { lang } = useLang();
  const filters = lang === "id" ? ["Semua", "B2B", "UMKM"] : ["All", "B2B", "SME"];
  return (
    <div className="flex h-full flex-col bg-white p-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold text-brand-navy">
            {lang === "id" ? "Portfolio Proyek" : "Project Portfolio"}
          </p>
          <p className="text-[7px] text-brand-muted">
            {lang === "id" ? "68 proyek contoh" : "68 sample projects"}
          </p>
        </div>
        <div className="flex gap-1">
          {filters.map((filter, i) => (
            <span
              key={filter}
              className={cn(
                "rounded px-1.5 py-0.5 text-[6px]",
                i === 0
                  ? "bg-brand-blue text-white"
                  : "bg-brand-light text-brand-muted",
              )}
            >
              {filter}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-2 gap-1.5">
        {PROJECTS.map((project) => (
          <div
            key={project.title.id}
            className="overflow-hidden rounded-lg border border-brand-border"
          >
            <div className="h-8 bg-gradient-to-br from-slate-100 to-slate-200" />
            <div className="p-1.5">
              <span className="rounded bg-brand-light px-1 py-0.5 text-[5px] font-medium text-brand-blue">
                {pick(project.tag, lang)}
              </span>
              <p className="mt-0.5 text-[6px] font-medium leading-tight text-brand-navy">
                {pick(project.title, lang)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InquiryPreview() {
  const { lang } = useLang();
  const fields =
    lang === "id"
      ? ["Nama lengkap", "Nama bisnis", "Jenis kebutuhan", "Estimasi budget"]
      : ["Full name", "Business name", "Project type", "Estimated budget"];
  return (
    <div className="flex h-full gap-2 bg-brand-light p-3">
      <div className="flex flex-1 flex-col rounded-lg border border-brand-border bg-white p-2">
        <p className="text-[9px] font-semibold text-brand-navy">
          {lang === "id" ? "Form Inquiry" : "Inquiry Form"}
        </p>
        <p className="text-[7px] text-brand-muted">
          {lang === "id"
            ? "Konsultasi kebutuhan bisnis"
            : "Business needs consultation"}
        </p>
        <div className="mt-2 space-y-1.5">
          {fields.map((field) => (
            <div key={field}>
              <p className="text-[6px] text-brand-muted">{field}</p>
              <div className="mt-0.5 h-3 rounded border border-brand-border bg-brand-light" />
            </div>
          ))}
        </div>
        <span className="mt-2 rounded-md bg-cta-gradient py-1 text-center text-[7px] font-semibold text-white">
          {lang === "id" ? "Kirim Inquiry" : "Send Inquiry"}
        </span>
      </div>
      <div className="flex w-16 flex-col justify-center gap-1.5">
        <div className="rounded-lg bg-emerald-500 p-1.5 text-center">
          <p className="text-[6px] font-semibold text-white">WhatsApp</p>
          <p className="text-[5px] text-emerald-100">
            {lang === "id" ? "Chat langsung" : "Direct chat"}
          </p>
        </div>
        <div className="rounded-lg border border-brand-border bg-white p-1.5 text-center">
          <p className="text-[6px] font-semibold text-brand-navy">Email</p>
          <p className="text-[5px] text-brand-muted">info@arunika</p>
        </div>
      </div>
    </div>
  );
}

function TestimonialsPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full flex-col bg-white p-3">
      <p className="text-[9px] font-semibold text-brand-navy">
        {lang === "id" ? "Testimoni Skenario" : "Scenario Testimonials"}
      </p>
      <p className="text-[7px] text-brand-muted">
        {lang === "id"
          ? "Contoh situasi bisnis jasa — bukan klien nyata"
          : "Illustrative service business scenarios — not real clients"}
      </p>
      <div className="mt-2 grid flex-1 grid-cols-2 gap-1.5">
        {TESTIMONIALS.map((quote, i) => (
          <div
            key={quote.id}
            className="rounded-lg border border-brand-border bg-brand-light p-1.5"
          >
            <div className="mb-1 flex items-center gap-1">
              <div className="h-3 w-3 rounded-full bg-gradient-to-br from-brand-blue to-brand-violet" />
              <span className="text-[6px] font-medium text-brand-navy">
                {lang === "id" ? `Skenario ${i + 1}` : `Scenario ${i + 1}`}
              </span>
            </div>
            <p className="text-[6px] italic leading-relaxed text-brand-muted">
              &ldquo;{pick(quote, lang)}&rdquo;
            </p>
          </div>
        ))}
      </div>
      <div className="mt-1.5 rounded border border-dashed border-brand-border bg-brand-light px-2 py-1">
        <p className="text-[6px] text-brand-muted">
          <span className="font-semibold text-brand-navy">FAQ:</span>{" "}
          {lang === "id"
            ? "Berapa lama proyek? Bagaimana proses kerja? Bisa revisi?"
            : "Project timeline? How is the workflow? Are revisions included?"}
        </p>
      </div>
    </div>
  );
}