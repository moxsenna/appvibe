import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  ArrowRight,
  Check,
  MessageCircle,
  Send,
  Shield,
} from "lucide-react";
import { brand } from "@/data/demos/company-profile/brand";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";

type FormData = {
  name: string;
  business: string;
  contact: string;
  need: string;
  budget: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialData: FormData = {
  name: "",
  business: "",
  contact: "",
  need: "",
  budget: "",
  message: "",
};

const ui = {
  id: {
    title: "Ceritakan kondisi dan kebutuhan sistem bisnis Anda",
    subtitle:
      "Lengkapi ringkasan di samping — partner kami merespons dalam 1×24 jam kerja dengan rekomendasi awal serta opsi jadwal diskusi.",
    bullet1Title: "Konsultasi awal tanpa komitmen proyek",
    bullet1Body:
      "Sesi 45 menit untuk memetakan masalah inti Anda — tanpa tekanan kontrak.",
    bullet2Title: "Kerahasiaan data operasional terjaga",
    bullet2Body:
      "Seluruh informasi yang dikirim hanya digunakan untuk menindaklanjuti inquiry ini.",
    bullet3Title: "Respons maksimal 1×24 jam kerja",
    bullet3Body:
      "Tim menghubungi Anda melalui email atau WhatsApp sesuai kontak yang dicantumkan.",
    name: "Nama lengkap",
    namePh: "Contoh: Budi Santoso",
    business: "Nama perusahaan / bisnis",
    businessPh: "Contoh: PT Maju Bersama",
    contact: "Email atau nomor WhatsApp",
    contactHelper: "Undangan rapat dan ringkasan awal dikirim ke kontak ini",
    contactPh: "budi@company.com atau 08xx xxxx xxxx",
    need: "Kebutuhan utama",
    needPh: "Pilih kebutuhan utama",
    budget: "Estimasi alokasi budget",
    budgetPh: "Pilih kisaran budget",
    message: "Konteks tambahan (opsional)",
    messagePh: "Ceritakan singkat kondisi tim dan tantangan operasional utama Anda",
    privacy: "Data hanya digunakan untuk korespondensi konsultasi.",
    submit: "Kirim Permintaan Konsultasi",
    errName: "Nama wajib diisi",
    errBusiness: "Nama bisnis wajib diisi",
    errContact: "Kontak wajib diisi",
    errContactFmt: "Masukkan email valid (mis. budi@company.com) atau nomor WhatsApp",
    errNeed: "Pilih jenis kebutuhan",
    errBudget: "Pilih estimasi budget",
    successTitle: "Permintaan konsultasi telah kami catat",
    successBody:
      "Partner kami akan menghubungi Anda dalam 1×24 jam kerja. Untuk koordinasi jadwal lebih cepat, lanjutkan langsung via WhatsApp.",
    summary: "Ringkasan Pengajuan",
    sumName: "Nama",
    sumBusiness: "Perusahaan",
    sumContact: "Kontak",
    sumNeed: "Kebutuhan",
    sumBudget: "Estimasi Budget",
    sumMessage: "Catatan",
    waCta: "Lanjut ke WhatsApp",
    reset: "Buat pengajuan baru",
    nameFallback: "(nama)",
    businessFallback: "(nama bisnis)",
  },
  en: {
    title: "Share your operational context and advisory needs",
    subtitle:
      "Complete the brief alongside — a Partner replies within one business day with initial recommendations and scheduling options.",
    bullet1Title: "Discovery session with zero obligation",
    bullet1Body:
      "A focused 45-minute call to clarify bottlenecks — no pressure to commit.",
    bullet2Title: "Strict operational confidentiality",
    bullet2Body:
      "Information shared here is used solely to prepare and follow up on this inquiry.",
    bullet3Title: "Reply within one business day",
    bullet3Body:
      "We follow up via email or WhatsApp using the contact you specify.",
    name: "Full name",
    namePh: "e.g. Budi Santoso",
    business: "Company / business name",
    businessPh: "e.g. PT Maju Bersama",
    contact: "Work email or WhatsApp number",
    contactHelper: "Meeting invite and initial notes will be sent here",
    contactPh: "budi@company.com or +62 8xx xxxx xxxx",
    need: "Primary need",
    needPh: "Select primary need",
    budget: "Estimated budget range",
    budgetPh: "Select budget range",
    message: "Additional context (optional)",
    messagePh: "Briefly describe your team structure and main operational bottlenecks",
    privacy: "Data is used strictly for consultation follow-up.",
    submit: "Submit Consultation Request",
    errName: "Name is required",
    errBusiness: "Business name is required",
    errContact: "Contact is required",
    errContactFmt: "Enter a valid email (e.g. budi@company.com) or WhatsApp number",
    errNeed: "Select a need type",
    errBudget: "Select a budget range",
    successTitle: "Your consultation brief has been logged",
    successBody:
      "Our partner desk will contact you within one business day. For immediate scheduling, continue directly on WhatsApp.",
    summary: "Submission Summary",
    sumName: "Name",
    sumBusiness: "Company",
    sumContact: "Contact",
    sumNeed: "Need",
    sumBudget: "Budget",
    sumMessage: "Notes",
    waCta: "Continue on WhatsApp",
    reset: "Submit another request",
    nameFallback: "(name)",
    businessFallback: "(business name)",
  },
} as const;

function validate(data: FormData, lang: Lang): FormErrors {
  const t = ui[lang];
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = t.errName;
  if (!data.business.trim()) errors.business = t.errBusiness;
  const contactVal = data.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
  const digits = contactVal.replace(/\D/g, "");
  const isPhone = /^[+\d\s\-()]{8,}$/.test(contactVal) && digits.length >= 8;
  if (!contactVal) {
    errors.contact = t.errContact;
  } else if (!isEmail && !isPhone) {
    errors.contact = t.errContactFmt;
  }
  if (!data.need) errors.need = t.errNeed;
  if (!data.budget) errors.budget = t.errBudget;
  return errors;
}

export type InquiryPrefill = {
  need?: string;
  budget?: string;
  message?: string;
};

/**
 * Validated Swiss-editorial consultation inquiry form with estimator prefill and WA handoff.
 */
export function CompanyProfileInquiryForm({
  prefill,
}: {
  prefill?: InquiryPrefill | null;
}) {
  const { lang } = useLang();
  const t = ui[lang];
  const needOptions = brand.inquiryNeedOptions[lang];
  const budgetOptions = brand.inquiryBudgetOptions[lang];
  const [data, setData] = useState<FormData>(() => ({
    ...initialData,
    need:
      prefill?.need &&
      needOptions.includes(prefill.need as (typeof needOptions)[number])
        ? prefill.need
        : "",
    budget:
      prefill?.budget &&
      budgetOptions.includes(prefill.budget as (typeof budgetOptions)[number])
        ? prefill.budget
        : "",
    message: prefill?.message ?? "",
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(data, lang);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    trackEvent("contact_form_submit", {
      form: "company_profile_inquiry",
      source: "demo",
    });
    setSubmitted(true);
  };

  const whatsappSummaryUrl = buildWhatsAppUrl(
    brand.whatsappPrefill[lang]
      .replace("[nama]", data.name || t.nameFallback)
      .replace("[nama bisnis]", data.business || t.businessFallback)
      .replace("[need]", data.need || "-")
      .replace("[budget]", data.budget || "-"),
  );

  return (
    <section
      id="inquiry"
      className="section-padding border-b border-[#E2E0D8] bg-white"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl lg:text-[2.125rem] [text-wrap:balance]">
              {t.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
              {t.subtitle}
            </p>

            <dl className="mt-8 divide-y divide-[#E2E0D8] border-y border-[#111315]">
              <BulletItem title={t.bullet1Title} body={t.bullet1Body} />
              <BulletItem title={t.bullet2Title} body={t.bullet2Body} />
              <BulletItem title={t.bullet3Title} body={t.bullet3Body} />
            </dl>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <SuccessState
                data={data}
                labels={t}
                onReset={() => {
                  setData(initialData);
                  setSubmitted(false);
                }}
                whatsappUrl={whatsappSummaryUrl}
              />
            ) : (
              <div className="border border-[#111315] bg-[#FAF9F6] p-6 sm:p-8">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="cp-inquiry-name"
                      label={t.name}
                      error={errors.name}
                    >
                      <input
                        id="cp-inquiry-name"
                        type="text"
                        value={data.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder={t.namePh}
                        aria-invalid={!!errors.name}
                        className={inputClass(!!errors.name)}
                      />
                    </Field>
                    <Field
                      id="cp-inquiry-business"
                      label={t.business}
                      error={errors.business}
                    >
                      <input
                        id="cp-inquiry-business"
                        type="text"
                        value={data.business}
                        onChange={(e) => update("business", e.target.value)}
                        placeholder={t.businessPh}
                        aria-invalid={!!errors.business}
                        className={inputClass(!!errors.business)}
                      />
                    </Field>
                  </div>

                  <Field
                    id="cp-inquiry-contact"
                    label={t.contact}
                    helper={t.contactHelper}
                    error={errors.contact}
                  >
                    <input
                      id="cp-inquiry-contact"
                      type="text"
                      value={data.contact}
                      onChange={(e) => update("contact", e.target.value)}
                      placeholder={t.contactPh}
                      aria-invalid={!!errors.contact}
                      className={inputClass(!!errors.contact)}
                    />
                  </Field>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="cp-inquiry-need"
                      label={t.need}
                      error={errors.need}
                    >
                      <select
                        id="cp-inquiry-need"
                        value={data.need}
                        onChange={(e) => update("need", e.target.value)}
                        aria-invalid={!!errors.need}
                        className={cn(
                          inputClass(!!errors.need),
                          "appearance-none bg-white",
                        )}
                      >
                        <option value="">{t.needPh}</option>
                        {needOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field
                      id="cp-inquiry-budget"
                      label={t.budget}
                      error={errors.budget}
                    >
                      <select
                        id="cp-inquiry-budget"
                        value={data.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        aria-invalid={!!errors.budget}
                        className={cn(
                          inputClass(!!errors.budget),
                          "appearance-none bg-white",
                        )}
                      >
                        <option value="">{t.budgetPh}</option>
                        {budgetOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field id="cp-inquiry-message" label={t.message}>
                    <textarea
                      id="cp-inquiry-message"
                      value={data.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder={t.messagePh}
                      rows={4}
                      className={inputClass(false)}
                    />
                  </Field>

                  <div className="flex flex-col gap-4 border-t border-[#E2E0D8] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#575D66]">
                      <Shield className="h-3.5 w-3.5 text-[#065F46]" aria-hidden />
                      {t.privacy}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[2px] bg-[#065F46] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#044E3A]"
                    >
                      <Send className="h-4 w-4" aria-hidden />
                      {t.submit}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-[2px] border bg-white py-2.5 px-3.5 text-sm text-[#111315] placeholder:text-[#767B84] focus:outline-none focus:ring-1",
    hasError
      ? "border-red-600 focus:border-red-600 focus:ring-red-600"
      : "border-[#D6D3C9] focus:border-[#065F46] focus:ring-[#065F46]",
  );
}

function Field({
  id,
  label,
  helper,
  error,
  children,
}: {
  id: string;
  label: string;
  helper?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold text-[#111315]"
      >
        {label}
      </label>
      {children}
      {helper && !error && (
        <p className="mt-1.5 text-xs text-[#575D66]">{helper}</p>
      )}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-700">{error}</p>
      )}
    </div>
  );
}

function BulletItem({ title, body }: { title: string; body: string }) {
  return (
    <div className="py-4">
      <dt className="flex items-center gap-2 text-sm font-semibold text-[#111315]">
        <Check className="h-4 w-4 shrink-0 text-[#065F46]" aria-hidden />
        {title}
      </dt>
      <dd className="mt-1 pl-6 text-xs leading-relaxed text-[#575D66] sm:text-sm">
        {body}
      </dd>
    </div>
  );
}

function SuccessState({
  data,
  labels,
  onReset,
  whatsappUrl,
}: {
  data: FormData;
  labels: (typeof ui)[Lang];
  onReset: () => void;
  whatsappUrl: string;
}) {
  return (
    <div className="border border-[#065F46] bg-[#FAF9F6] p-6 sm:p-8">
      <div className="flex items-start gap-4 border-b border-[#E2E0D8] pb-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] bg-[#065F46] text-white">
          <Check className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h3 className="font-display text-2xl font-normal text-[#111315]">
            {labels.successTitle}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#2F343A]">
            {labels.successBody}
          </p>
        </div>
      </div>

      <div className="mt-6 border border-[#E2E0D8] bg-white p-5">
        <p className="text-xs font-semibold text-[#065F46]">{labels.summary}</p>
        <dl className="mt-3 divide-y divide-[#E2E0D8] text-sm">
          <SummaryRow label={labels.sumName} value={data.name} />
          <SummaryRow label={labels.sumBusiness} value={data.business} />
          <SummaryRow label={labels.sumContact} value={data.contact} />
          <SummaryRow label={labels.sumNeed} value={data.need} />
          <SummaryRow label={labels.sumBudget} value={data.budget} />
          {data.message && (
            <SummaryRow label={labels.sumMessage} value={data.message} />
          )}
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#044E3A]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          {labels.waCta}
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[#111315] bg-white px-5 py-2.5 text-sm font-semibold text-[#111315] transition-colors hover:bg-[#F5F4F0]"
        >
          {labels.reset}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-4">
      <dt className="text-xs font-medium text-[#575D66] sm:w-32 sm:shrink-0">
        {label}
      </dt>
      <dd className="whitespace-pre-line text-sm text-[#111315]">{value}</dd>
    </div>
  );
}
