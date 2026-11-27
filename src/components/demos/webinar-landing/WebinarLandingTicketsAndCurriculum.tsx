import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  MessageCircle,
  Ticket,
  Users,
} from "lucide-react";
import { campaign } from "@/data/demos/webinar-landing/campaign";
import {
  masterclassModules,
  ticketTiers,
  type TicketTierId,
} from "@/data/demos/webinar-landing/ticketsAndCurriculum";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

export function WebinarCurriculumView({
  onSelectTickets,
}: {
  onSelectTickets: () => void;
}) {
  const { lang } = useLang();
  const t =
    lang === "id"
      ? {
          title: "Kurikulum 6 sesi dengan output kerja di setiap modul",
          subtitle:
            "Bukan teori AI umum—setiap sesi membedah prompt, studi kasus, dan template yang langsung siap dipakai tim Anda.",
          cta: "Amankan Kursi & Template",
        }
      : {
          title: "Six structured modules with a concrete output in every block",
          subtitle:
            "Zero generic AI hype—every session walks through prompts, case studies, and templates ready for your team.",
          cta: "Reserve Seat & Templates",
        };

  return (
    <section className="sp-stage-enter border-b border-[#27272A] bg-[#121216] py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
              {t.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {t.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onSelectTickets}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-[#BEF264] px-5 py-2.5 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#D9F99D]"
          >
            {t.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <div className="mt-10 grid gap-px border border-[#27272A] bg-[#27272A] md:grid-cols-2">
          {masterclassModules.map((mod) => (
            <article
              key={mod.number}
              className="flex flex-col justify-between bg-[#09090B] p-6 transition-colors hover:bg-[#121216]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#27272A] pb-3">
                  <span className="sp-mono text-xs font-medium text-[#BEF264]">
                    {lang === "id" ? `MODUL ${mod.number}` : `MODULE ${mod.number}`}
                  </span>
                  <span className="sp-mono inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                    <Clock className="h-3.5 w-3.5 text-[#BEF264]" aria-hidden />
                    {mod.duration[lang]}
                  </span>
                </div>

                <h3 className="sp-display mt-4 text-lg font-bold leading-snug text-[#FAFAFA]">
                  {mod.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {mod.summary[lang]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {mod.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#27272A] bg-[#121216] px-2.5 py-0.5 text-xs font-medium text-[#FAFAFA]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-5 border border-[#27272A] bg-[#121216] px-3.5 py-2.5 text-xs font-semibold text-[#BEF264]">
                {mod.output[lang]}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WebinarTicketCheckoutView({
  initialTier = "vip",
  selectedTierId: controlledTierId,
  onSelectTier,
}: {
  initialTier?: TicketTierId;
  selectedTierId?: TicketTierId;
  onSelectTier?: (tierId: TicketTierId) => void;
}) {
  const { lang } = useLang();
  const [internalTierId, setInternalTierId] = useState<TicketTierId>(initialTier);
  const selectedTierId = controlledTierId ?? internalTierId;

  useEffect(() => {
    if (controlledTierId === undefined) {
      setInternalTierId(initialTier);
    }
  }, [initialTier, controlledTierId]);

  const handleSelectTier = (tierId: TicketTierId) => {
    if (onSelectTier) {
      onSelectTier(tierId);
    } else {
      setInternalTierId(tierId);
    }
  };

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [domicile, setDomicile] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  const selectedTier =
    ticketTiers.find((t) => t.id === selectedTierId) ?? ticketTiers[1];

  const t =
    lang === "id"
      ? {
          title: "Pilih paket akses & terbitkan E-Ticket instan Anda",
          subtitle:
            "Tersedia tiket Gratis Live, VIP Rekaman & 25 Template Prompt, serta paket Corporate Team untuk 5 kursi.",
          formTitle: "Data Peserta & Penerbitan E-Ticket",
          nameLabel: "Nama Lengkap",
          namePh: "Contoh: Dimas Prakoso",
          waLabel: "Nomor WhatsApp",
          waPh: "0812 xxxx xxxx",
          emailLabel: "Email (untuk link materi & rekaman)",
          emailPh: "dimas@perusahaan.id",
          domicileLabel: "Domisili / Kota",
          domicilePh: "Contoh: Jakarta Selatan",
          companyLabel: "Nama Bisnis / Organisasi (opsional)",
          companyPh: "Contoh: PT Nusantara Digital",
          roleLabel: "Peran / Divisi",
          roleOptions: [
            "Pemilik Bisnis / Founder",
            "Manajer Operasional / HR",
            "Marketing / Sales Lead",
            "Konsultan / Agensi",
            "Profesional / Freelancer",
          ],
          submitFree: "Terbitkan E-Ticket Gratis",
          submitPaid: "Terbitkan E-Ticket & Konfirmasi",
          errMsg:
            "Mohon lengkapi nama, nomor WhatsApp valid (min. 8 digit), email valid, dan domisili kota.",
          receiptStatus: "E-Ticket Diterbitkan",
          receiptTitle: "Kursi Masterclass Anda Terdaftar",
          codeLabel: "Kode Tiket",
          waBtn: "Konfirmasi & Ambil Link Zoom via WhatsApp",
          resetBtn: "Daftarkan Peserta Lain",
        }
      : {
          title: "Select your pass tier & generate your instant E-Ticket",
          subtitle:
            "Choose between Free Live Pass, VIP Replay & 25 Prompt Templates, or a 5-seat Corporate Team bundle.",
          formTitle: "Attendee Details & Instant E-Ticket",
          nameLabel: "Full Name",
          namePh: "e.g. Dimas Prakoso",
          waLabel: "WhatsApp Number",
          waPh: "0812 xxxx xxxx",
          emailLabel: "Email Address (for replay & materials)",
          emailPh: "dimas@company.com",
          domicileLabel: "City / Domicile",
          domicilePh: "e.g. South Jakarta",
          companyLabel: "Business / Organization (optional)",
          companyPh: "e.g. Nusantara Digital Ltd",
          roleLabel: "Role / Department",
          roleOptions: [
            "Business Owner / Founder",
            "Operations / HR Manager",
            "Marketing / Sales Lead",
            "Consultant / Agency",
            "Professional / Freelancer",
          ],
          submitFree: "Issue Free E-Ticket",
          submitPaid: "Issue E-Ticket & Continue",
          errMsg:
            "Please provide your full name, valid WhatsApp number (min. 8 digits), valid email, and city/domicile.",
          receiptStatus: "E-Ticket Issued",
          receiptTitle: "Your Masterclass Seat Is Confirmed",
          codeLabel: "Ticket Code",
          waBtn: "Confirm & Get Zoom Link on WhatsApp",
          resetBtn: "Register Another Attendee",
        };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = whatsapp.replace(/\D/g, "");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || digits.length < 8 || !emailOk || !domicile.trim()) {
      setError(t.errMsg);
      return;
    }
    setError("");
    const code = `SKP-AI-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setTicketCode(code);
    trackEvent("contact_form_submit", {
      form: "webinar_ticket_checkout",
      tier: selectedTier.id,
    });
  };

  const waUrl = buildWhatsAppUrl(
    lang === "id"
      ? `Halo SkillPath Studio, saya telah mendaftar Masterclass AI & Otomasi Bisnis:\n\nKode Tiket: ${ticketCode ?? "-"}\nPaket: ${selectedTier.name.id} (${selectedTier.priceLabel.id})\nNama: ${name}\nWhatsApp: ${whatsapp}\nEmail: ${email}\nDomisili: ${domicile}\nBisnis: ${company || "-"}\nPeran: ${role || "-"}\n\nMohon konfirmasi akses Zoom & materinya.`
      : `Hello SkillPath Studio, I registered for the Business AI & Automation Masterclass:\n\nTicket Code: ${ticketCode ?? "-"}\nTier: ${selectedTier.name.en} (${selectedTier.priceLabel.en})\nName: ${name}\nWhatsApp: ${whatsapp}\nEmail: ${email}\nCity: ${domicile}\nCompany: ${company || "-"}\nRole: ${role || "-"}\n\nPlease confirm my Zoom link and materials.`,
  );

  const inputClass =
    "w-full border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#71717A] transition-colors focus:border-[#BEF264] focus:outline-none";

  return (
    <section
      id="daftar"
      className="sp-stage-enter border-b border-[#27272A] bg-[#09090B] py-16 sm:py-20"
    >
      <Container>
        <div className="max-w-3xl">
          <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
            {t.title}
          </h2>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Tier Selector Matrix */}
        <div className="mt-10 grid gap-px border border-[#27272A] bg-[#27272A] lg:grid-cols-3">
          {ticketTiers.map((tier) => {
            const active = selectedTierId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => handleSelectTier(tier.id)}
                aria-pressed={active}
                className={cn(
                  "flex flex-col justify-between p-6 text-left transition-colors",
                  active
                    ? "bg-[#18181E] ring-1 ring-inset ring-[#BEF264]"
                    : "bg-[#121216] hover:bg-[#18181E]",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="sp-display text-base font-bold text-[#FAFAFA]">
                      {tier.name[lang]}
                    </span>
                    {tier.badge && (
                      <span className="bg-[#BEF264] px-2 py-0.5 text-[11px] font-bold text-[#09090B]">
                        {tier.badge[lang]}
                      </span>
                    )}
                  </div>

                  <p className="sp-display mt-3 text-3xl font-bold text-[#FAFAFA]">
                    {tier.priceLabel[lang]}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {tier.subtitle[lang]}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#27272A] pt-4 text-xs text-[#FAFAFA]">
                    {tier.perks[lang].map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#BEF264]"
                          aria-hidden
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <span
                    className={cn(
                      "inline-flex w-full items-center justify-center gap-1.5 border py-2.5 text-xs font-bold transition-colors",
                      active
                        ? "border-[#BEF264] bg-[#BEF264] text-[#09090B]"
                        : "border-[#27272A] bg-[#09090B] text-[#FAFAFA]",
                    )}
                  >
                    {active && <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden />}
                    {active
                      ? lang === "id"
                        ? "Paket Dipilih"
                        : "Selected Tier"
                      : lang === "id"
                        ? "Pilih Paket Ini"
                        : "Select This Tier"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Form + Sticky Ticket Summary */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {ticketCode ? (
              <div className="border border-[#BEF264] bg-[#121216] p-6 sm:p-8">
                <div className="flex flex-col gap-4 border-b border-[#27272A] pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#BEF264] text-[#09090B]">
                      <Ticket className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <p className="sp-mono text-xs font-medium text-[#BEF264]">
                        {t.receiptStatus}
                      </p>
                      <h3 className="sp-display text-xl font-bold text-[#FAFAFA]">
                        {t.receiptTitle}
                      </h3>
                    </div>
                  </div>
                  <div className="border border-[#27272A] bg-[#09090B] px-4 py-2.5 text-left sm:text-right">
                    <p className="text-[11px] text-[#A1A1AA]">{t.codeLabel}</p>
                    <p className="sp-mono text-base font-bold text-[#BEF264]">
                      {ticketCode}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid gap-4 border border-[#27272A] bg-[#09090B] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#A1A1AA]">
                      {lang === "id" ? "Paket Tiket" : "Ticket Tier"}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#FAFAFA]">
                      {selectedTier.name[lang]} ({selectedTier.priceLabel[lang]})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A1A1AA]">
                      {lang === "id" ? "Jadwal Live" : "Live Schedule"}
                    </dt>
                    <dd className="sp-mono mt-0.5 text-xs font-medium text-[#FAFAFA]">
                      {campaign.date[lang]} · {campaign.time[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A1A1AA]">{t.nameLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#FAFAFA]">{name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A1A1AA]">{t.domicileLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#FAFAFA]">
                      {domicile}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A1A1AA]">{t.waLabel}</dt>
                    <dd className="sp-mono mt-0.5 text-xs font-medium text-[#FAFAFA]">
                      {whatsapp}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A1A1AA]">{t.emailLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#FAFAFA]">{email}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#BEF264] px-5 py-3 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#D9F99D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {t.waBtn}
                  </a>
                  <button
                    type="button"
                    onClick={() => setTicketCode(null)}
                    className="inline-flex min-h-[46px] items-center border border-[#27272A] bg-[#09090B] px-5 py-3 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#FAFAFA]"
                  >
                    {t.resetBtn}
                  </button>
                </div>
              </div>
            ) : (
              <div className="border border-[#27272A] bg-[#121216] p-6 sm:p-8">
                <h3 className="sp-display text-lg font-bold text-[#FAFAFA] sm:text-xl">
                  {t.formTitle}
                </h3>
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4"
                  noValidate
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="skp-name"
                        className="mb-1.5 block text-xs font-semibold text-[#FAFAFA]"
                      >
                        {t.nameLabel} *
                      </label>
                      <input
                        id="skp-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePh}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="skp-wa"
                        className="mb-1.5 block text-xs font-semibold text-[#FAFAFA]"
                      >
                        {t.waLabel} *
                      </label>
                      <input
                        id="skp-wa"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder={t.waPh}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="skp-email"
                        className="mb-1.5 block text-xs font-semibold text-[#FAFAFA]"
                      >
                        {t.emailLabel} *
                      </label>
                      <input
                        id="skp-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPh}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="skp-domicile"
                        className="mb-1.5 block text-xs font-semibold text-[#FAFAFA]"
                      >
                        {t.domicileLabel} *
                      </label>
                      <input
                        id="skp-domicile"
                        type="text"
                        value={domicile}
                        onChange={(e) => setDomicile(e.target.value)}
                        placeholder={t.domicilePh}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="skp-role"
                        className="mb-1.5 block text-xs font-semibold text-[#FAFAFA]"
                      >
                        {t.roleLabel}
                      </label>
                      <select
                        id="skp-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className={inputClass}
                      >
                        <option value="">
                          {lang === "id" ? "Pilih peran Anda" : "Select your role"}
                        </option>
                        {t.roleOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="skp-company"
                        className="mb-1.5 block text-xs font-semibold text-[#FAFAFA]"
                      >
                        {t.companyLabel}
                      </label>
                      <input
                        id="skp-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.companyPh}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-red-500/40 bg-red-950/40 px-3.5 py-2 text-xs font-medium text-red-200"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#BEF264] px-6 py-3 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#D9F99D] sm:w-auto"
                    >
                      {selectedTier.priceIdr === 0 ? t.submitFree : t.submitPaid}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 border border-[#27272A] bg-[#121216] p-6">
              <p className="text-xs font-medium text-[#A1A1AA]">
                {lang === "id" ? "Ringkasan Tiket Dipilih" : "Selected Pass Summary"}
              </p>
              <h4 className="sp-display mt-2 text-xl font-bold text-[#FAFAFA]">
                {selectedTier.name[lang]}
              </h4>
              <p className="sp-display mt-1 text-2xl font-bold text-[#BEF264]">
                {selectedTier.priceLabel[lang]}
              </p>

              <div className="mt-5 space-y-3 border-t border-[#27272A] pt-4 text-xs text-[#A1A1AA]">
                <p className="font-semibold text-[#FAFAFA]">
                  {campaign.eventName[lang]}
                </p>
                <p className="sp-mono">
                  {campaign.date[lang]} · {campaign.time[lang]}
                </p>
                <p className="sp-mono inline-flex items-center gap-1.5 font-medium text-[#BEF264]">
                  <Users className="h-3.5 w-3.5" aria-hidden />
                  {campaign.quotaSimulatedRemaining} / {campaign.quota}{" "}
                  {lang === "id" ? "kursi tersisa" : "seats remaining"}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
