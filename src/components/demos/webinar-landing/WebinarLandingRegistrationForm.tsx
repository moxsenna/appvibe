import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Shield,
  User,
} from "lucide-react";
import { campaign } from "@/data/demos/webinar-landing/campaign";
import { formFields } from "@/data/demos/webinar-landing/form";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";

type FormData = Record<string, string>;
type FormErrors = Partial<Record<string, string>>;

function validate(data: FormData, lang: Lang): FormErrors {
  const errors: FormErrors = {};
  const errCopy = webinarLandingCopy.registration.errors;
  const requiredSuffix = webinarLandingCopy.registration.requiredSuffix[lang];

  for (const field of formFields) {
    if (field.required && !data[field.name]?.trim()) {
      errors[field.name] = `${field.label[lang]} ${requiredSuffix}`;
    }
  }
  if (data.phone && !/^[+\d\s\-()]{8,}$/.test(data.phone.trim())) {
    errors.phone = errCopy.phoneInvalid[lang];
  }
  if (data.email && data.email.trim()) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = errCopy.emailInvalid[lang];
    }
  }
  return errors;
}

const iconFor = (name: string) => {
  switch (name) {
    case "name":
      return User;
    case "phone":
      return Phone;
    case "email":
      return Mail;
    case "domicile":
      return MapPin;
    case "status":
      return Shield;
    default:
      return Send;
  }
};

function fillWhatsappTemplate(
  template: string,
  vars: Record<string, string>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? "");
}

function buildWhatsappPrefill(data: FormData, lang: Lang): string {
  const ph = webinarLandingCopy.registration.whatsappPlaceholders;
  const statusLabel =
    formFields
      .find((f) => f.name === "status")
      ?.options?.find((o) => o.value === data.status)?.label[lang] ??
    ph.status[lang];

  const template = campaign.whatsappPrefill[lang];
  return fillWhatsappTemplate(template, {
    name: data.name?.trim() || ph.name[lang],
    phone: data.phone?.trim() || ph.phone[lang],
    domicile: data.domicile?.trim() || ph.domicile[lang],
    status: statusLabel,
    childOptional: data.childOptional?.trim() || ph.childOptional[lang],
  });
}

export function WebinarLandingRegistrationForm() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.registration;

  const initialData: FormData = useMemo(
    () => Object.fromEntries(formFields.map((f) => [f.name, ""])),
    [],
  );

  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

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
      form: "webinar_registration",
      source: "demo",
    });
    setSubmitted(true);
  };

  const whatsappPrefill = buildWhatsAppUrl(buildWhatsappPrefill(data, lang));

  return (
    <section
      id="daftar-langsung"
      className="border-b border-[#27272A] bg-[#09090B] py-16 sm:py-20"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl text-balance">
              {copy.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {copy.subtitle[lang]}
            </p>

            <div className="mt-8 space-y-4">
              <BulletItem
                icon={CheckCircle2}
                title={copy.bulletFreeTitle[lang]}
                body={copy.bulletFreeBody[lang]}
              />
              <BulletItem
                icon={Shield}
                title={copy.bulletDataTitle[lang]}
                body={copy.bulletDataBody[lang]}
              />
              <BulletItem
                icon={MessageCircle}
                title={copy.bulletRecordingTitle[lang]}
                body={copy.bulletRecordingBody[lang]}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <SuccessState
                data={data}
                lang={lang}
                onReset={() => {
                  setData(initialData);
                  setSubmitted(false);
                }}
                whatsappUrl={whatsappPrefill}
              />
            ) : (
              <div className="border border-[#27272A] bg-[#121216] p-6 sm:p-8">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {formFields.map((field) => {
                    const Icon = iconFor(field.name);
                    const fieldId = `webinar-reg-${field.name}`;
                    if (field.type === "select") {
                      return (
                        <div key={field.name}>
                          <label
                            htmlFor={fieldId}
                            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#FAFAFA]"
                          >
                            <Icon
                              className="h-3.5 w-3.5 text-[#BEF264]"
                              aria-hidden
                            />
                            {field.label[lang]}
                            {field.required && (
                              <span className="text-[#BEF264]">*</span>
                            )}
                          </label>
                          <select
                            id={fieldId}
                            value={data[field.name] ?? ""}
                            onChange={(e) => update(field.name, e.target.value)}
                            aria-invalid={!!errors[field.name]}
                            className={cn(
                              "w-full border bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] focus:outline-none",
                              errors[field.name]
                                ? "border-red-500"
                                : "border-[#27272A] focus:border-[#BEF264]",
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
                            <p className="mt-1 text-xs font-medium text-red-300">
                              {errors[field.name]}
                            </p>
                          )}
                        </div>
                      );
                    }
                    return (
                      <div key={field.name}>
                        <label
                          htmlFor={fieldId}
                          className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#FAFAFA]"
                        >
                          <Icon
                            className="h-3.5 w-3.5 text-[#BEF264]"
                            aria-hidden
                          />
                          {field.label[lang]}
                          {field.required && (
                            <span className="text-[#BEF264]">*</span>
                          )}
                        </label>
                        <input
                          id={fieldId}
                          type={field.type}
                          value={data[field.name] ?? ""}
                          onChange={(e) => update(field.name, e.target.value)}
                          placeholder={field.placeholder[lang]}
                          aria-invalid={!!errors[field.name]}
                          className={cn(
                            "w-full border bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none",
                            errors[field.name]
                              ? "border-red-500"
                              : "border-[#27272A] focus:border-[#BEF264]",
                          )}
                        />
                        {field.helper && !errors[field.name] && (
                          <p className="mt-1 text-xs text-[#A1A1AA]">
                            {field.helper[lang]}
                          </p>
                        )}
                        {errors[field.name] && (
                          <p className="mt-1 text-xs font-medium text-red-300">
                            {errors[field.name]}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                      <Shield className="h-3.5 w-3.5 text-[#BEF264]" aria-hidden />
                      {copy.privacyNote[lang]}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#BEF264] px-5 py-2.5 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#D9F99D]"
                    >
                      <Send className="h-4 w-4" aria-hidden />
                      {copy.submitCta[lang]}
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

function BulletItem({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof CheckCircle2;
  title: string;
  body: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#27272A] bg-[#121216] text-[#BEF264]">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div>
        <p className="text-sm font-semibold text-[#FAFAFA]">{title}</p>
        <p className="mt-0.5 text-xs text-[#A1A1AA]">{body}</p>
      </div>
    </div>
  );
}

function SuccessState({
  data,
  lang,
  onReset,
  whatsappUrl,
}: {
  data: FormData;
  lang: Lang;
  onReset: () => void;
  whatsappUrl: string;
}) {
  const copy = webinarLandingCopy.registration;
  const labelByName: Record<string, string> = Object.fromEntries(
    formFields.map((f) => [f.name, f.label[lang]]),
  );

  const displayStatus =
    data.status &&
    formFields
      .find((f) => f.name === "status")
      ?.options?.find((o) => o.value === data.status)?.label[lang];

  return (
    <div className="border border-[#BEF264] bg-[#121216] p-6 sm:p-8">
      <div className="flex flex-col items-start">
        <span className="flex h-11 w-11 items-center justify-center bg-[#BEF264] text-[#09090B]">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </span>
        <h3 className="sp-display mt-4 text-xl font-bold text-[#FAFAFA] sm:text-2xl">
          {copy.successTitle[lang]}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
          {copy.successBody[lang]}
        </p>
      </div>

      <div className="mt-6 border border-[#27272A] bg-[#09090B] p-4">
        <p className="text-xs font-semibold text-[#BEF264]">
          {copy.summaryEyebrow[lang]}
        </p>
        <dl className="mt-3 space-y-2 text-sm">
          {Object.entries(data)
            .filter(([, v]) => v?.trim())
            .map(([k, v]) => (
              <div
                key={k}
                className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3"
              >
                <dt className="text-xs text-[#A1A1AA] sm:w-40 sm:shrink-0">
                  {labelByName[k] ?? k}
                </dt>
                <dd className="text-sm font-medium text-[#FAFAFA]">
                  {k === "status" && displayStatus ? displayStatus : v}
                </dd>
              </div>
            ))}
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#BEF264] px-5 py-2.5 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#D9F99D]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          {copy.confirmWhatsapp[lang]}
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#27272A] bg-[#09090B] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#FAFAFA]"
        >
          {copy.registerAnother[lang]}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
