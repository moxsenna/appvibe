import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MessageCircle,
  Send,
  Shield,
} from "lucide-react";
import { formFields, whatsappPrefill } from "@/data/contact/form";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  buildWhatsAppUrl,
  getContactConsultationMessage,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";
import type { Lang } from "@/i18n/types";

type FormData = Record<string, string>;
type FormErrors = Partial<Record<string, string>>;

const initialData: FormData = Object.fromEntries(
  formFields.map((f) => [f.name, ""]),
);

const optionLabelByValue = (name: string, value: string, lang: Lang): string => {
  const field = formFields.find((f) => f.name === name);
  const opt = field?.options?.find((o) => o.value === value);
  return opt ? pick(opt.label, lang) : value;
};

function validate(data: FormData, lang: Lang): FormErrors {
  const errors: FormErrors = {};
  for (const field of formFields) {
    if (field.required && !data[field.name]?.trim()) {
      const label = pick(field.label, lang);
      errors[field.name] =
        lang === "id" ? `${label} wajib diisi` : `${label} is required`;
    }
  }
  if (data.contact && data.contact.trim()) {
    const v = data.contact.trim();
    const isPhone = /^[+\d\s\-()]{8,}$/.test(v);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!isPhone && !isEmail) {
      errors.contact =
        lang === "id"
          ? "Format harus nomor WhatsApp atau email"
          : "Must be a valid WhatsApp number or email";
    }
  }
  return errors;
}

function buildPrefilledMessage(data: FormData, lang: Lang): string {
  const needLabel = optionLabelByValue("need", data.need, lang) || "-";
  const budgetLabel = optionLabelByValue("budget", data.budget, lang) || "-";

  if (lang === "id") {
    return whatsappPrefill.id
      .replace("[nama]", data.name || "(nama)")
      .replace("[nama bisnis]", data.business || "(nama bisnis)")
      .replace("[WhatsApp/email]", data.contact || "-")
      .replace(
        "[pilih: Company profile / Landing page / Dashboard / Automation / Kombinasi / Belum yakin]",
        needLabel,
      )
      .replace(
        "[pilih: <10jt / 10-25jt / 25-50jt / >50jt / Belum tahu]",
        budgetLabel,
      )
      .replace("[opsional]", data.message || "(tidak ada)");
  }

  return whatsappPrefill.en
    .replace("[name]", data.name || "(name)")
    .replace("[business]", data.business || "(business name)")
    .replace("[contact]", data.contact || "-")
    .replace("[need]", needLabel)
    .replace("[budget]", budgetLabel)
    .replace("[notes]", data.message || "(none)");
}

const inputCls = (hasError: boolean, isFilled: boolean) =>
  cn(
    "w-full rounded-lg border bg-av-surface px-3.5 py-2.5 text-sm text-av-ink placeholder:text-av-muted transition-all duration-200 focus:outline-none focus:ring-4",
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
      : isFilled
        ? "border-petrol/45 focus:border-petrol focus:ring-mint-rim/45"
        : "border-av-border focus:border-petrol focus:ring-mint-rim/35",
  );

export function ContactForm() {
  const { lang } = useLang();
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});

  const requiredFields = useMemo(
    () => formFields.filter((f) => f.required),
    [],
  );
  const filledRequired = useMemo(
    () =>
      requiredFields.filter((f) => Boolean(data[f.name]?.trim())).length,
    [data, requiredFields],
  );
  const completionPct = Math.round(
    (filledRequired / Math.max(1, requiredFields.length)) * 100,
  );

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
    const whatsappUrl = buildWhatsAppUrl(buildPrefilledMessage(data, lang));
    trackEvent("contact_form_submit", {
      form: "contact_page",
      need: data.need,
      budget: data.budget,
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="form-kontak"
      className="scroll-mt-20 border-t border-av-border bg-editorial-paper"
    >
      <Container className="py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="av-eyebrow text-teal-ink">
              {lang === "id" ? "Form Konsultasi" : "Consultation Form"}
            </p>
            <KineticText
              as="h2"
              className="mt-3 font-onest text-2xl font-bold tracking-tight text-av-ink sm:text-3xl"
            >
              {lang === "id"
                ? "Siapkan pesan WhatsApp dengan konteks lengkap"
                : "Prepare a complete WhatsApp inquiry brief"}
            </KineticText>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-av-text">
              {lang === "id"
                ? "Isi form singkat berikut. Setelah Anda klik kirim, WhatsApp akan terbuka dengan pesan yang sudah terformat otomatis — tinggal review dan kirim ke kami. Tidak ada data yang dikirim ke server."
                : "Fill out this short form. Once you click send, WhatsApp will open with a pre-formatted message — just review and send it to us. No data is sent to any server."}
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 space-y-5 rounded-2xl border border-av-border bg-av-surface p-6 shadow-card sm:p-8"
            >
              <div className="flex flex-col gap-2 border-b border-av-border-soft pb-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold uppercase tracking-[0.12em] text-petrol">
                    {lang === "id" ? "Kelengkapan brief" : "Brief readiness"}
                  </span>
                  <span className="font-mono font-semibold text-teal-ink tabular-nums">
                    {filledRequired} / {requiredFields.length}{" "}
                    {lang === "id" ? "wajib" : "required"}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-editorial-paper">
                  <div
                    className="h-full rounded-full bg-petrol transition-all duration-300"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
              </div>

              {formFields.map((field) => {
                const value = data[field.name] ?? "";
                const isFilled = Boolean(value.trim());
                const hasError = Boolean(errors[field.name]);
                const label = pick(field.label, lang);
                const placeholder = pick(field.placeholder, lang);
                const helper = field.helper ? pick(field.helper, lang) : undefined;

                if (field.type === "select") {
                  return (
                    <div key={field.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <label
                          htmlFor={`contact-${field.name}`}
                          className="block text-sm font-medium text-av-ink"
                        >
                          {label}{" "}
                          {field.required && (
                            <span className="text-red-700">*</span>
                          )}
                        </label>
                        {isFilled && !hasError && (
                          <Check
                            className="h-3.5 w-3.5 text-teal-ink"
                            aria-hidden
                          />
                        )}
                      </div>
                      <div className="relative">
                        <select
                          id={`contact-${field.name}`}
                          name={field.name}
                          value={value}
                          onChange={(e) => update(field.name, e.target.value)}
                          className={cn(
                            inputCls(hasError, isFilled),
                            "appearance-none pr-10",
                          )}
                        >
                          <option value="">{placeholder}</option>
                          {field.options?.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {pick(opt.label, lang)}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-av-muted"
                          aria-hidden
                        />
                      </div>
                      {errors[field.name] && (
                        <p className="mt-1 text-xs font-medium text-red-700">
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
                        htmlFor={`contact-${field.name}`}
                        className="mb-1.5 block text-sm font-medium text-av-ink"
                      >
                        {label}
                      </label>
                      <textarea
                        id={`contact-${field.name}`}
                        name={field.name}
                        value={value}
                        onChange={(e) => update(field.name, e.target.value)}
                        placeholder={placeholder}
                        rows={4}
                        className={inputCls(false, isFilled)}
                      />
                      {helper && (
                        <p className="mt-1 text-xs text-av-secondary">
                          {helper}
                        </p>
                      )}
                    </div>
                  );
                }

                return (
                  <div key={field.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor={`contact-${field.name}`}
                        className="block text-sm font-medium text-av-ink"
                      >
                        {label}{" "}
                        {field.required && (
                          <span className="text-red-700">*</span>
                        )}
                      </label>
                      {isFilled && !hasError && (
                        <Check
                          className="h-3.5 w-3.5 text-teal-ink"
                          aria-hidden
                        />
                      )}
                    </div>
                    <input
                      id={`contact-${field.name}`}
                      name={field.name}
                      type={field.type === "tel" ? "text" : field.type}
                      value={value}
                      onChange={(e) => update(field.name, e.target.value)}
                      placeholder={placeholder}
                      className={inputCls(hasError, isFilled)}
                    />
                    {helper && !errors[field.name] && (
                      <p className="mt-1 text-xs text-av-secondary">
                        {helper}
                      </p>
                    )}
                    {errors[field.name] && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-col gap-4 border-t border-av-border-soft pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="inline-flex items-center gap-1.5 text-xs text-av-secondary">
                  <Shield className="h-3.5 w-3.5 text-teal-ink" aria-hidden />{" "}
                  {lang === "id"
                    ? "Data hanya digunakan untuk follow-up konsultasi."
                    : "Your details are only used to follow up on this consultation."}
                </p>
                <MagneticButton>
                  <Button type="submit" surface="light" size="lg" data-cursor="cta">
                    <Send className="h-4 w-4" aria-hidden />{" "}
                    {lang === "id"
                      ? "Kirim via WhatsApp"
                      : "Send via WhatsApp"}
                  </Button>
                </MagneticButton>
              </div>
            </form>
          </div>

          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
        </div>
      </Container>
    </section>
  );
}

function ContactInfo() {
  const { lang } = useLang();
  const whatsappUrl = buildWhatsAppUrl(getContactConsultationMessage(lang));
  return (
    <div
      data-surface="obsidian"
      className="relative overflow-hidden rounded-2xl border border-mint-rim/20 bg-obsidian p-6 text-[#F6F7F8] shadow-[0_24px_64px_-28px_rgba(13,17,22,0.75)] sm:p-8 lg:sticky lg:top-24"
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-65"
      />
      <div className="relative z-10">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-glow">
          {lang === "id" ? "Kontak Langsung" : "Direct Channels"}
        </p>
        <h2 className="mt-3 font-onest text-xl font-bold tracking-tight text-[#F6F7F8]">
          {lang === "id"
            ? "Lebih suka langsung chat?"
            : "Prefer starting a chat directly?"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#CBD5DC]">
          {lang === "id"
            ? "Jika Anda lebih nyaman menghubungi via WhatsApp atau email langsung, berikut adalah channel resmi AppVibe Studio."
            : "If you prefer reaching out via WhatsApp or email directly, here are the official AppVibe Studio channels."}
        </p>

        <div className="mt-6 space-y-3">
          <InfoRow
            icon={MessageCircle}
            title="WhatsApp"
            body="+62 851-7959-5302"
            href={whatsappUrl}
            onClick={() =>
              trackEvent("cta_whatsapp_click", {
                location: "contact_info_card",
              })
            }
          />
          <InfoRow
            icon={Mail}
            title="Email"
            body="bima@appvibe.web.id"
            href="mailto:bima@appvibe.web.id"
          />
          <InfoRow
            icon={Clock}
            title={lang === "id" ? "Jam Operasional" : "Working Hours"}
            body={
              lang === "id"
                ? "Senin–Sabtu, 09.00–18.00 WIB"
                : "Mon–Sat, 09.00–18.00 WIB"
            }
          />
        </div>

        <div className="mt-7 border-t border-mint-rim/15 pt-6">
          <p className="text-sm text-[#CBD5DC]">
            {lang === "id"
              ? "Langsung chat tanpa mengisi form:"
              : "Skip the form and chat directly:"}
          </p>
          <MagneticButton className="mt-3 w-full">
            <Button
              href={whatsappUrl}
              surface="dark"
              size="md"
              data-cursor="cta"
              className="w-full border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
              onClick={() =>
                trackEvent("cta_whatsapp_click", {
                  location: "contact_info_button",
                })
              }
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {lang === "id" ? "Chat Sekarang" : "Chat Now"}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  title,
  body,
  href,
  onClick,
}: {
  icon: typeof MessageCircle;
  title: string;
  body: string;
  href?: string;
  onClick?: () => void;
}) {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-mint-rim/20 bg-petrol-deep text-mint-glow">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A8B3]">
          {title}
        </p>
        <p className="mt-0.5 truncate text-sm font-semibold text-[#F6F7F8]">
          {body}
        </p>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={onClick}
        data-cursor="cta"
        className="flex items-center gap-3.5 rounded-xl border border-mint-rim/20 bg-petrol-deep/75 p-3.5 transition-colors hover:border-mint-glow/50 hover:bg-petrol"
      >
        {content}
      </a>
    );
  }
  return (
    <div className="flex items-center gap-3.5 rounded-xl border border-mint-rim/20 bg-petrol-deep/55 p-3.5">
      {content}
    </div>
  );
}
