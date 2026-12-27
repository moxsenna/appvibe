import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export type WebinarLandingPreviewVariant =
  | "hero"
  | "problem-benefit"
  | "agenda"
  | "speaker-bonus"
  | "registration"
  | "faq-sticky";

type WebinarLandingPreviewProps = {
  variant: WebinarLandingPreviewVariant;
  className?: string;
};

const CAMPAIGN = {
  organizer: "SkillPath Studio",
  event: {
    id: "Dari Bingung Arah Menjadi Lebih Siap Memilih Skill Digital",
    en: "From Career Uncertainty to Choosing the Right Digital Skills",
  },
  date: {
    id: "Sabtu, 21 Jun 2026 · 19.00 WIB",
    en: "Sat, 21 Jun 2026 · 19:00 WIB",
  },
  platform: "Zoom · link via WhatsApp",
  quota: {
    id: "87 slot tersisa",
    en: "87 spots remaining",
  },
};

const PROBLEMS = {
  id: [
    "Terlalu banyak pilihan skill",
    "Info acara tidak lengkap",
    "Takut salah pilih kursus",
  ],
  en: [
    "Too many skill options",
    "Incomplete event details",
    "Fear of picking the wrong course",
  ],
};

const BENEFITS = {
  id: [
    "Peta skill digital pemula",
    "Ide portofolio pertama",
    "Kerangka diskusi keluarga",
  ],
  en: [
    "Beginner digital skill map",
    "First portfolio ideas",
    "Family discussion framework",
  ],
};

const AGENDA = [
  {
    title: { id: "Kenapa Remaja Bingung Arah", en: "Why Teens Feel Uncertain" },
    duration: { id: "15 mnt", en: "15 min" },
  },
  {
    title: {
      id: "Skill Digital untuk Pemula",
      en: "Digital Skills for Beginners",
    },
    duration: { id: "20 mnt", en: "20 min" },
  },
  {
    title: { id: "Portofolio Pertama", en: "Your First Portfolio" },
    duration: { id: "20 mnt", en: "20 min" },
  },
  {
    title: { id: "Orang Tua Mendampingi", en: "How Parents Can Support" },
    duration: { id: "15 mnt", en: "15 min" },
  },
  {
    title: { id: "Roadmap 90 Hari", en: "90-Day Roadmap" },
    duration: { id: "20 mnt", en: "20 min" },
  },
];

const SPEAKERS = [
  { initials: "AP", name: "Alif Pratama", role: "Digital Talent Mentor" },
  { initials: "DK", name: "Dina Kartika, S.Pd.", role: "Learning Coach" },
];

const BONUSES = {
  id: [
    "Checklist Minat Skill",
    "Template Roadmap 30 Hari",
    "Panduan Diskusi Orang Tua",
    "Platform Belajar Terkurasi",
  ],
  en: [
    "Skill Interest Checklist",
    "30-Day Roadmap Template",
    "Parent Discussion Guide",
    "Curated Learning Platforms",
  ],
};

const FORM_FIELDS = [
  { label: { id: "Nama lengkap", en: "Full name" }, required: true },
  { label: { id: "Nomor WhatsApp", en: "WhatsApp number" }, required: true },
  { label: { id: "Email", en: "Email" }, required: false },
  { label: { id: "Domisili kota", en: "City of residence" }, required: false },
  {
    label: { id: "Status / profesi", en: "Status / occupation" },
    required: true,
  },
  {
    label: { id: "Pertanyaan / tujuan", en: "Questions / goals" },
    required: false,
  },
];

const FAQ_ITEMS = {
  id: [
    "Apakah webinar benar-benar gratis?",
    "Apakah ada rekaman untuk semua peserta?",
    "Bagaimana link acara dikirim?",
  ],
  en: [
    "Is the webinar really free?",
    "Will a recording be available for attendees?",
    "How will the event link be sent?",
  ],
};

export function WebinarLandingPreview({
  variant,
  className,
}: WebinarLandingPreviewProps) {
  return (
    <div className={cn("h-full min-h-[220px]", className)}>
      {variant === "hero" && <HeroPreview />}
      {variant === "problem-benefit" && <ProblemBenefitPreview />}
      {variant === "agenda" && <AgendaPreview />}
      {variant === "speaker-bonus" && <SpeakerBonusPreview />}
      {variant === "registration" && <RegistrationPreview />}
      {variant === "faq-sticky" && <FaqStickyPreview />}
    </div>
  );
}

function CampaignNavbar() {
  const { lang } = useLang();
  return (
    <div className="mb-2 flex items-center justify-between border-b border-white/20 pb-1.5">
      <div className="flex items-center gap-1">
        <div className="h-3 w-3 rounded-full bg-violet-300" />
        <span className="text-[7px] font-semibold text-white">
          {CAMPAIGN.organizer}
        </span>
        <span className="rounded bg-white/15 px-1 py-0.5 text-[5px] text-violet-100">
          {lang === "id" ? "contoh" : "sample"}
        </span>
      </div>
      <span className="rounded bg-white/20 px-1.5 py-0.5 text-[5px] font-semibold text-white">
        {lang === "id" ? "Webinar Gratis" : "Free Webinar"}
      </span>
    </div>
  );
}

function HeroPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full min-h-[220px] flex-col bg-gradient-to-br from-[#5B21B6] via-violet-600 to-[#2563EB] p-4 text-white sm:p-5">
      <CampaignNavbar />
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide">
          {lang === "id"
            ? "Webinar Gratis · Online"
            : "Free Webinar · Online"}
        </span>
        <span className="rounded-full bg-cyan-400/25 px-2 py-0.5 text-[9px] font-medium text-cyan-100">
          {pick(CAMPAIGN.date, lang)}
        </span>
      </div>
      <h4 className="text-sm font-bold leading-snug sm:text-base">
        {lang === "id"
          ? "Bantu Remaja Menemukan Arah Skill Digital yang Lebih Siap untuk Langkah Berikutnya"
          : "Help Teens Discover Clearer Digital Skill Paths for Their Next Step"}
      </h4>
      <p className="mt-1.5 line-clamp-2 text-[9px] leading-relaxed text-violet-100 sm:text-[10px]">
        {pick(CAMPAIGN.event, lang)}{" "}
        {lang === "id"
          ? "— untuk orang tua, siswa, dan pemula yang ingin memetakan arah belajar."
          : "— for parents, students, and beginners mapping out their learning path."}
      </p>
      <div className="mt-2 rounded-lg border border-white/15 bg-white/10 px-2 py-1.5">
        <p className="text-[8px] text-violet-100 sm:text-[9px]">
          📅 {pick(CAMPAIGN.date, lang)} · 💻 {CAMPAIGN.platform}
        </p>
      </div>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
        <span className="rounded-lg bg-white px-2.5 py-1 text-[9px] font-semibold text-violet-700 shadow-sm">
          {lang === "id" ? "Daftar Gratis Sekarang" : "Register Free Now"}
        </span>
        <span className="rounded-lg border border-white/30 px-2.5 py-1 text-[9px] font-medium text-white">
          {lang === "id" ? "Tanya via WhatsApp" : "Ask via WhatsApp"}
        </span>
      </div>
      <p className="mt-1.5 text-[8px] text-violet-200">
        {lang === "id"
          ? "Konfirmasi via WhatsApp setelah daftar · "
          : "WhatsApp confirmation after registration · "}
        {pick(CAMPAIGN.quota, lang)}
      </p>
    </div>
  );
}

function ProblemBenefitPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full min-h-[220px] flex-col gap-2.5 bg-slate-50 p-3 sm:p-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-wide text-semantic-danger">
          Problem Awareness
        </p>
        <div className="mt-1.5 grid gap-1 sm:grid-cols-3">
          {PROBLEMS[lang].map((problem) => (
            <div
              key={problem}
              className="rounded-lg border border-red-100 bg-white px-2 py-1.5"
            >
              <div className="mb-0.5 h-1 w-1 rounded-full bg-semantic-danger" />
              <p className="text-[8px] font-medium leading-snug text-brand-navy sm:text-[9px]">
                {problem}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1">
        <p className="text-[9px] font-semibold uppercase tracking-wide text-brand-violet">
          Outcome / Benefit
        </p>
        <div className="mt-1.5 grid gap-1 sm:grid-cols-3">
          {BENEFITS[lang].map((benefit) => (
            <div
              key={benefit}
              className="rounded-lg border border-violet-100 bg-white px-2 py-1.5 shadow-sm"
            >
              <div className="mb-0.5 h-1 w-1 rounded-full bg-brand-violet" />
              <p className="text-[8px] font-medium leading-snug text-brand-navy sm:text-[9px]">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[8px] text-brand-muted">
        {lang === "id"
          ? "+ 3 benefit lain · section Untuk Siapa di bawah hero"
          : "+ 3 more benefits · Who It's For section below hero"}
      </p>
    </div>
  );
}

function AgendaPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full min-h-[220px] flex-col bg-white p-3 sm:p-4">
      <p className="text-[9px] font-semibold uppercase tracking-wide text-brand-blue">
        {lang === "id"
          ? "Agenda · 90 Menit Materi + Q&A"
          : "Agenda · 90 Min Session + Q&A"}
      </p>
      <ul className="mt-2 flex-1 space-y-1">
        {AGENDA.map((item, index) => (
          <li key={item.title.id} className="flex items-start gap-2">
            <div className="flex flex-col items-center">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[7px] font-bold text-white">
                {index + 1}
              </span>
              {index < AGENDA.length - 1 && (
                <div className="mt-0.5 h-2 w-px bg-brand-border" />
              )}
            </div>
            <div className="flex-1 rounded-md border border-brand-border bg-brand-light px-2 py-1">
              <div className="flex items-center justify-between gap-1">
                <p className="text-[8px] font-semibold text-brand-navy sm:text-[9px]">
                  {pick(item.title, lang)}
                </p>
                <span className="shrink-0 rounded bg-brand-blue/10 px-1 py-0.5 text-[7px] font-medium text-brand-blue">
                  {pick(item.duration, lang)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-1 rounded-md border border-dashed border-brand-border bg-slate-50 px-2 py-1">
        <p className="text-[8px] font-medium text-brand-muted">
          {lang === "id"
            ? "+ Q&A 30 menit · tanya jawab terbuka"
            : "+ 30-min Q&A · open discussion"}
        </p>
      </div>
    </div>
  );
}

function SpeakerBonusPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full min-h-[220px] flex-col gap-2 bg-white p-3 sm:p-4">
      <p className="text-[9px] font-semibold uppercase tracking-wide text-brand-navy">
        Speaker / Mentor
      </p>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {SPEAKERS.map((speaker) => (
          <div
            key={speaker.name}
            className="flex items-center gap-2 rounded-lg border border-brand-border bg-brand-light p-2"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-brand-blue text-[8px] font-bold text-white">
              {speaker.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[8px] font-bold text-brand-navy sm:text-[9px]">
                {speaker.name}
              </p>
              <p className="text-[7px] font-medium text-brand-violet">
                {speaker.role}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex-1">
        <p className="text-[9px] font-semibold uppercase tracking-wide text-semantic-success">
          {lang === "id" ? "Bonus Pendaftar" : "Registrant Bonuses"}
        </p>
        <div className="mt-1 flex flex-wrap gap-1">
          {BONUSES[lang].map((bonus) => (
            <span
              key={bonus}
              className="rounded-full border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[7px] font-medium text-emerald-800 sm:text-[8px]"
            >
              {bonus}
            </span>
          ))}
        </div>
      </div>
      <p className="text-[7px] text-brand-muted">
        {lang === "id"
          ? "Materi bonus dikirim setelah webinar · format PDF/Sheet"
          : "Bonus materials sent after the webinar · PDF/Sheet format"}
      </p>
    </div>
  );
}

function RegistrationPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full min-h-[220px] flex-col bg-slate-50 p-3 sm:p-4">
      <p className="text-[9px] font-semibold uppercase tracking-wide text-brand-navy">
        {lang === "id" ? "Form Pendaftaran" : "Registration Form"}
      </p>
      <p className="mt-0.5 text-[8px] text-brand-muted">
        {lang === "id"
          ? "Setelah submit → konfirmasi WhatsApp"
          : "After submit → WhatsApp confirmation"}
      </p>
      <div className="mt-2 flex-1 space-y-1">
        {FORM_FIELDS.map((field) => (
          <div
            key={field.label.id}
            className="flex items-center justify-between rounded-lg border border-brand-border bg-white px-2 py-1.5"
          >
            <p className="text-[8px] text-brand-muted sm:text-[9px]">
              {pick(field.label, lang)}
            </p>
            {field.required && (
              <span className="text-[7px] font-medium text-semantic-danger">*</span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-lg bg-cta-gradient px-2 py-1.5 text-center text-[9px] font-semibold text-white">
        {lang === "id" ? "Kirim Pendaftaran" : "Submit Registration"}
      </div>
      <p className="mt-1 text-[7px] leading-relaxed text-brand-muted">
        {lang === "id"
          ? "Data hanya untuk konfirmasi acara. Tidak dijual ke pihak ketiga."
          : "Data is used solely for event confirmation. Never sold to third parties."}
      </p>
    </div>
  );
}

function FaqStickyPreview() {
  const { lang } = useLang();
  return (
    <div className="relative flex h-full min-h-[220px] flex-col bg-white">
      <div className="flex-1 space-y-1 p-3 pb-12 sm:p-4">
        <p className="text-[9px] font-semibold uppercase tracking-wide text-brand-navy">
          FAQ
        </p>
        {FAQ_ITEMS[lang].map((question, index) => (
          <div
            key={question}
            className="flex items-center justify-between rounded-lg border border-brand-border bg-brand-light px-2 py-1.5"
          >
            <p className="text-[8px] font-medium text-brand-navy sm:text-[9px]">
              {question}
            </p>
            <span className="text-[8px] text-brand-muted">{index === 0 ? "−" : "+"}</span>
          </div>
        ))}
        <p className="pt-1 text-[7px] text-brand-muted">
          {lang === "id" ? "+ 5 pertanyaan lain" : "+ 5 more questions"}
        </p>
        <div className="rounded-md border border-dashed border-brand-border bg-slate-50 px-2 py-1">
          <p className="text-[7px] text-brand-muted">
            {lang === "id"
              ? "Testimoni skenario — detail disesuaikan untuk privasi"
              : "Scenario testimonials — details anonymized for privacy"}
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-brand-border bg-white/95 px-3 py-2 shadow-[0_-4px_12px_rgba(15,23,42,0.08)] backdrop-blur-sm">
        <div>
          <p className="text-[8px] font-semibold text-brand-navy sm:text-[9px]">
            {lang === "id"
              ? "Webinar Gratis · 21 Jun 2026"
              : "Free Webinar · 21 Jun 2026"}
          </p>
          <p className="text-[7px] text-brand-muted">
            {lang === "id"
              ? "Gratis · Konfirmasi via WA"
              : "Free · Confirmed via WA"}
          </p>
        </div>
        <span className="shrink-0 rounded-md bg-cta-gradient px-2.5 py-1 text-[8px] font-semibold text-white sm:text-[9px]">
          {lang === "id" ? "Daftar" : "Register"}
        </span>
      </div>
    </div>
  );
}