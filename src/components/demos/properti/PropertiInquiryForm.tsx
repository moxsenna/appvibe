import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Send,
  Shield,
} from "lucide-react";
import { formFields, formMessages } from "@/data/demos/properti/form";
import { whatsappPrefill } from "@/data/demos/properti/whatsapp";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

type FormData = Record<string, string>;
type FormErrors = Partial<Record<string, string>>;

const initialData: FormData = Object.fromEntries(
  formFields.map((f) => [f.name, ""]),
);

function validate(data: FormData, lang: Lang): FormErrors {
  const errors: FormErrors = {};
  for (const field of formFields) {
    if (field.required && !data[field.name]?.trim()) {
      errors[field.name] = `${field.label[lang]} ${formMessages.required[lang]}`;
    }
  }
  if (data.phone && !/^[+\d\s\-()]{8,}$/.test(data.phone.trim())) {
    errors.phone = formMessages.phoneInvalid[lang];
  }
  if (data.email && data.email.trim()) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = formMessages.emailInvalid[lang];
    }
  }
  return errors;
}

function optionLabelByValue(name: string, value: string, lang: Lang): string {
  const field = formFields.find((f) => f.name === name);
  const opt = field?.options?.find((o) => o.value === value);
  return opt?.label[lang] ?? value;
}

const NEED_PLACEHOLDER =
  "[pilih: Hunian / Investasi / Komersial / Renovasi / Interior / Konsultasi]";
const VISIT_PLACEHOLDER =
  "[pilih: Minggu ini / Minggu depan / 2 minggu / Belum pasti]";

const sectionCopy: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    bullet1Title: string;
    bullet1Body: string;
    bullet2Title: string;
    bullet2Body: string;
    bullet3Title: string;
    bullet3Body: string;
    privacy: string;
    submit: string;
    successTitle: string;
    successBody: string;
    summary: string;
    continueWa: string;
    another: string;
  }
> = {
  id: {
    title: "Jadwalkan kunjungan dan konsultasi awal",
    subtitle:
      "Isi form singkat 7 field — tim GrahaNusa akan menghubungi Anda dalam 1×24 jam kerja dengan konfirmasi slot dan arah menuju lokasi.",
    bullet1Title: "Konsultasi awal gratis",
    bullet1Body:
      "Tidak ada biaya untuk diskusi awal via WhatsApp atau survei lokasi unit yang Anda minati.",
    bullet2Title: "Data hanya untuk follow-up",
    bullet2Body:
      "Informasi Anda hanya digunakan untuk merespons inquiry ini — tidak untuk spam atau share ke pihak ketiga.",
    bullet3Title: "Respons dalam 1×24 jam kerja",
    bullet3Body: "Tim GrahaNusa akan menghubungi via WhatsApp sesuai kontak yang Anda berikan.",
    privacy: "Data hanya untuk follow-up inquiry.",
    submit: "Kirim Permintaan Survei",
    successTitle: "Permintaan survei sudah kami terima",
    successBody:
      "Untuk respons lebih cepat, langsung lanjutkan ke WhatsApp — tim GrahaNusa akan balas dalam 1×24 jam kerja.",
    summary: "Ringkasan permintaan",
    continueWa: "Lanjut ke WhatsApp",
    another: "Kirim permintaan lain",
  },
  en: {
    title: "Schedule a visit and initial consultation",
    subtitle:
      "Complete a short seven-field form — the GrahaNusa team will contact you within one business day with a confirmed slot and directions.",
    bullet1Title: "Free initial consultation",
    bullet1Body:
      "No charge for an initial WhatsApp discussion or a site visit for units you are considering.",
    bullet2Title: "Data used only for follow-up",
    bullet2Body:
      "Your information is used only to respond to this inquiry — not for spam or sharing with third parties.",
    bullet3Title: "Response within one business day",
    bullet3Body: "The GrahaNusa team will reach out on WhatsApp using the contact you provide.",
    privacy: "Data is used only for inquiry follow-up.",
    submit: "Submit visit request",
    successTitle: "We have received your visit request",
    successBody:
      "For a faster response, continue on WhatsApp — the GrahaNusa team will reply within one business day.",
    summary: "Request summary",
    continueWa: "Continue on WhatsApp",
    another: "Submit another request",
  },
};

export function PropertiInquiryForm({
  preselectedUnit,
}: {
  preselectedUnit?: string;
}) {
  const { lang } = useLang();
  const copy = sectionCopy[lang];
  const [data, setData] = useState<FormData>(() => ({
    ...initialData,
    ...(preselectedUnit ? { unit: preselectedUnit } : {}),
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!preselectedUnit) return;
    const mapped =
      preselectedUnit === "renovasi-rumah-cendana"
        ? "renovasi-cendana"
        : preselectedUnit;
    setData((prev) => ({ ...prev, unit: mapped }));
  }, [preselectedUnit]);

  const update = (key: string, value: string) => {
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
      form: "properti_survey_inquiry",
      source: "demo",
    });
    setSubmitted(true);
  };

  const whatsappSummaryUrl = buildWhatsAppUrl(
    whatsappPrefill[lang]
      .replace("[nama]", data.name || (lang === "id" ? "(nama)" : "(name)"))
      .replace("[pilih listing]", optionLabelByValue("unit", data.unit, lang) || "-")
      .replace(NEED_PLACEHOLDER, optionLabelByValue("need", data.need, lang) || "-")
      .replace(VISIT_PLACEHOLDER, optionLabelByValue("visit", data.visit, lang) || "-")
      .replace("[opsional]", data.notes?.trim() || "-"),
  );

  return (
    <section
      id="survei"
      className="border-t border-[#E5E0D5] bg-[#F5F2EC] py-16 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              style={serifHeadingStyle}
              className="text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl"
            >
              {copy.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
              {copy.subtitle}
            </p>
            <div className="mt-7 divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
              <Bullet title={copy.bullet1Title} body={copy.bullet1Body} />
              <Bullet title={copy.bullet2Title} body={copy.bullet2Body} />
              <Bullet title={copy.bullet3Title} body={copy.bullet3Body} />
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <SuccessState
                data={data}
                lang={lang}
                copy={copy}
                onReset={() => {
                  setData(initialData);
                  setSubmitted(false);
                }}
                whatsappUrl={whatsappSummaryUrl}
              />
            ) : (
              <div className="border border-[#E5E0D5] bg-white p-6 sm:p-8">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {formFields.map((field) => {
                    const fieldId = `properti-inquiry-${field.name}`;
                    if (field.type === "select") {
                      return (
                        <div key={field.name}>
                          <label
                            htmlFor={fieldId}
                            className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
                          >
                            {field.label[lang]}{" "}
                            {field.required && <span className="text-[#7C2D12]">*</span>}
                          </label>
                          <select
                            id={fieldId}
                            value={data[field.name] ?? ""}
                            onChange={(e) => update(field.name, e.target.value)}
                            aria-invalid={!!errors[field.name]}
                            className={cn(
                              "w-full border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] focus:bg-white focus:outline-none",
                              errors[field.name]
                                ? "border-[#B91C1C] focus:border-[#B91C1C]"
                                : "border-[#E5E0D5] focus:border-[#7C2D12]",
                            )}
                          >
                            <option value="">{field.placeholder[lang]}</option>
                            {field.options?.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label[lang]}
                              </option>
                            ))}
                          </select>
                          {errors[field.name] && (
                            <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                              {errors[field.name]}
                            </p>
                          )}
                        </div>
                      );
                    }
                    if (field.type === "textarea") {
                      return (
                        <div key={field.name}>
                          <label
                            htmlFor={fieldId}
                            className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
                          >
                            {field.label[lang]}
                          </label>
                          <textarea
                            id={fieldId}
                            value={data[field.name] ?? ""}
                            onChange={(e) => update(field.name, e.target.value)}
                            placeholder={field.placeholder[lang]}
                            rows={4}
                            className="w-full border border-[#E5E0D5] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#57534E] focus:border-[#7C2D12] focus:bg-white focus:outline-none"
                          />
                          {field.helper && (
                            <p className="mt-1 text-xs text-[#57534E]">
                              {field.helper[lang]}
                            </p>
                          )}
                        </div>
                      );
                    }
                    return (
                      <div key={field.name}>
                        <label
                          htmlFor={fieldId}
                          className="mb-1.5 block text-xs font-semibold text-[#1C1917]"
                        >
                          {field.label[lang]}{" "}
                          {field.required && <span className="text-[#7C2D12]">*</span>}
                        </label>
                        <input
                          id={fieldId}
                          type={field.type}
                          value={data[field.name] ?? ""}
                          onChange={(e) => update(field.name, e.target.value)}
                          placeholder={field.placeholder[lang]}
                          aria-invalid={!!errors[field.name]}
                          className={cn(
                            "w-full border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#57534E] focus:bg-white focus:outline-none",
                            errors[field.name]
                              ? "border-[#B91C1C] focus:border-[#B91C1C]"
                              : "border-[#E5E0D5] focus:border-[#7C2D12]",
                          )}
                        />
                        {field.helper && !errors[field.name] && (
                          <p className="mt-1 text-xs text-[#57534E]">
                            {field.helper[lang]}
                          </p>
                        )}
                        {errors[field.name] && (
                          <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                            {errors[field.name]}
                          </p>
                        )}
                      </div>
                    );
                  })}
                  <div className="flex flex-col gap-3 border-t border-[#E5E0D5] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#57534E]">
                      <Shield className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
                      {copy.privacy}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1C1917]"
                    >
                      <Send className="h-4 w-4" aria-hidden />
                      {copy.submit}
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

function Bullet({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex items-start gap-3 py-4">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#854D0E]" aria-hidden />
      <div>
        <p className="text-sm font-semibold text-[#1C1917]">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{body}</p>
      </div>
    </div>
  );
}

function SuccessState({
  data,
  lang,
  copy,
  onReset,
  whatsappUrl,
}: {
  data: FormData;
  lang: Lang;
  copy: (typeof sectionCopy)[Lang];
  onReset: () => void;
  whatsappUrl: string;
}) {
  const labelByName: Record<string, string> = Object.fromEntries(
    formFields.map((f) => [f.name, f.label[lang]]),
  );
  return (
    <div className="border border-[#E5E0D5] bg-white p-6 sm:p-8">
      <div className="flex flex-col items-start">
        <span className="flex h-12 w-12 items-center justify-center bg-[#1C1917] text-[#F5F2EC]">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </span>
        <h3
          style={serifHeadingStyle}
          className="mt-4 text-3xl font-normal text-[#1C1917]"
        >
          {copy.successTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
          {copy.successBody}
        </p>
      </div>
      <div className="mt-6 border border-[#E5E0D5] bg-[#FAF8F4] p-5">
        <p className="text-xs font-semibold text-[#1C1917]">{copy.summary}</p>
        <dl className="mt-3 divide-y divide-[#E5E0D5] text-sm">
          {Object.entries(data)
            .filter(([, v]) => v?.trim())
            .map(([k, v]) => (
              <div
                key={k}
                className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:gap-3"
              >
                <dt className="text-xs font-medium text-[#57534E] sm:w-40 sm:shrink-0">
                  {labelByName[k] ?? k}
                </dt>
                <dd className="text-sm font-medium text-[#1C1917]">
                  {k === "unit" || k === "need" || k === "visit"
                    ? optionLabelByValue(k, v, lang)
                    : v}
                </dd>
              </div>
            ))}
        </dl>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1C1917]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          {copy.continueWa}
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#1C1917] bg-white px-6 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F5F2EC]"
        >
          {copy.another}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
