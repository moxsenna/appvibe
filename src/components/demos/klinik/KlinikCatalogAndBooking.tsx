import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CLINIC_EXPERTS,
  CLINIC_SERVICES,
  type ClinicService,
} from "@/data/demos/clinic";
import {
  CLINIC_ARTICLES,
  CLINIC_BANK_NOTES,
  CLINIC_BRANCHES,
  CLINIC_TIME_SLOTS,
  clinicCategoryLabels,
  clinicServicePricing,
  type ClinicArticle,
  type ClinicCategoryKey,
} from "@/data/demos/klinik/extended";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { pick } from "@/i18n/localized";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

export function KlinikTreatmentCatalogView({
  initialCategory = "all",
  onInspectService,
  onBookService,
}: {
  initialCategory?: "all" | ClinicCategoryKey;
  onInspectService: (service: ClinicService) => void;
  onBookService: (serviceId: string) => void;
}) {
  const { lang } = useLang();
  const [category, setCategory] = useState<"all" | ClinicCategoryKey>(
    initialCategory,
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const categories: ("all" | ClinicCategoryKey)[] = [
    "all",
    "skin",
    "dental",
    "maternal",
    "wellness",
  ];

  const filtered = useMemo(() => {
    return CLINIC_SERVICES.filter((s) => {
      const meta = clinicServicePricing[s.id];
      if (category !== "all" && meta?.category !== category) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const text = `${pick(s.name, lang)} ${pick(s.description, lang)}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [category, query, lang]);

  const t =
    lang === "id"
      ? {
          title:
            "Pilih perawatan sesuai kebutuhan & lihat estimasi tarif sebelum datang",
          subtitle:
            "Setiap layanan disertai durasi, indikasi kecocokan, dan estimasi biaya awal. Konfirmasi tindakan dilakukan bersama tenaga ahli saat konsultasi.",
          all: "Semua Layanan",
          searchPh: "Cari perawatan (mis. facial, scaling, konseling)...",
          detail: "Detail",
          book: "Pilih & Booking",
          empty: "Tidak ada treatment yang cocok dengan pencarian Anda.",
        }
      : {
          title:
            "Browse care options and review indicative fees before your visit",
          subtitle:
            "Every treatment lists duration, suitability, and starting fees. Final plans are tailored with your practitioner during consultation.",
          all: "All Treatments",
          searchPh: "Search treatments (e.g. facial, scaling, counseling)...",
          detail: "Details",
          book: "Select & Book",
          empty: "No treatments match your search.",
        };

  return (
    <section className="bg-[#FBF8F3] py-14 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="max-w-3xl">
          <h1
            style={SERIF_STYLE}
            className="text-balance text-[clamp(2rem,3.5vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1F2421]"
          >
            {t.title}
          </h1>
          <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#465049] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#E4DDD2] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = category === cat;
              const label =
                cat === "all" ? t.all : pick(clinicCategoryLabels[cat], lang);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B]",
                    active
                      ? "bg-[#9B2C3B] text-white"
                      : "border border-[#E4DDD2] bg-[#FBF8F3] text-[#465049] hover:border-[#9B2C3B] hover:text-[#9B2C3B]",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B645E]"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPh}
              aria-label={t.searchPh}
              className="w-full rounded-full border border-[#D5CCC0] bg-[#FBF8F3] py-2 pl-10 pr-4 text-sm text-[#1F2421] placeholder:text-[#5B645E] focus:border-[#9B2C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B2C3B]/20"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => {
            const meta = clinicServicePricing[service.id];
            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DDD2] bg-white transition-all hover:border-[#9B2C3B]/55 hover:shadow-[0_18px_40px_-20px_rgba(31,36,33,0.16)]"
              >
                {meta?.image && (
                  <div className="relative h-44 overflow-hidden bg-[#E6EFE9]">
                    <img
                      src={meta.image}
                      alt={pick(service.name, lang)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    {meta && (
                      <span className="rounded-full bg-[#E6EFE9] px-2.5 py-0.5 text-[11px] font-medium text-[#1F2421]">
                        {pick(clinicCategoryLabels[meta.category], lang)}
                      </span>
                    )}
                    {meta && (
                      <span className="text-xs font-semibold tabular-nums text-[#9B2C3B]">
                        {pick(meta.priceLabel, lang)}
                      </span>
                    )}
                  </div>

                  <h2
                    style={SERIF_STYLE}
                    className="mt-3 text-[22px] font-semibold leading-snug text-[#1F2421]"
                  >
                    {pick(service.name, lang)}
                  </h2>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#465049]">
                    {pick(service.description, lang)}
                  </p>

                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#5B645E]">
                    <Clock className="h-3.5 w-3.5 text-[#9B2C3B]" aria-hidden />
                    {pick(service.duration, lang)}
                  </p>

                  <div className="mt-4 flex items-center gap-2 border-t border-[#ECE6DC] pt-4">
                    <button
                      type="button"
                      onClick={() => onBookService(service.id)}
                      className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#9B2C3B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#822330]"
                    >
                      {t.book}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectService(service)}
                      className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-[#D5CCC0] bg-white px-4 py-2 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#9B2C3B] hover:text-[#9B2C3B]"
                    >
                      {t.detail}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-2xl border border-[#E4DDD2] bg-white p-10 text-center">
            <p className="text-sm font-medium text-[#465049]">{t.empty}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export function KlinikBookingFlowView({
  initialServiceId,
  initialDoctorId,
}: {
  initialServiceId?: string;
  initialDoctorId?: string;
}) {
  const { lang } = useLang();
  const [branchId, setBranchId] = useState(CLINIC_BRANCHES[0].id);
  const [serviceId, setServiceId] = useState(
    initialServiceId ?? CLINIC_SERVICES[0].id,
  );
  const [doctorId, setDoctorId] = useState(
    initialDoctorId ?? CLINIC_EXPERTS[0].id,
  );
  const [visitDate, setVisitDate] = useState(() => {
    const d = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 10);
  });
  const [timeSlot, setTimeSlot] = useState<string>(CLINIC_TIME_SLOTS[0]);
  const [patientName, setPatientName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      setServiceId(initialServiceId);
      const rec = clinicServicePricing[initialServiceId]?.recommendedDoctorId;
      if (rec && !initialDoctorId) setDoctorId(rec);
    }
  }, [initialServiceId, initialDoctorId]);

  useEffect(() => {
    if (initialDoctorId) setDoctorId(initialDoctorId);
  }, [initialDoctorId]);

  const selectedService =
    CLINIC_SERVICES.find((s) => s.id === serviceId) ?? CLINIC_SERVICES[0];
  const selectedDoctor =
    CLINIC_EXPERTS.find((d) => d.id === doctorId) ?? CLINIC_EXPERTS[0];
  const selectedBranch =
    CLINIC_BRANCHES.find((b) => b.id === branchId) ?? CLINIC_BRANCHES[0];
  const pricing = clinicServicePricing[selectedService.id];

  const t =
    lang === "id"
      ? {
          title: "Pilih cabang, treatment, dokter & jam kunjungan",
          subtitle:
            "Isi data singkat di bawah untuk mengunci slot jadwal Anda dan menerima kode konfirmasi untuk ditunjukkan di resepsionis.",
          branchLabel: "1. Lokasi Cabang",
          serviceLabel: "2. Pilih Treatment / Konsultasi",
          doctorLabel: "3. Pilih Tenaga Ahli",
          dateLabel: "4. Tanggal & Jam Kunjungan",
          nameLabel: "Nama Lengkap Pasien",
          namePh: "Contoh: Ratna Sari",
          waLabel: "Nomor WhatsApp Aktif",
          waPh: "0812 xxxx xxxx",
          notesLabel: "Keluhan / Pertanyaan Awal (opsional)",
          notesPh: "Contoh: Kulit sensitif, kunjungan pertama",
          submit: "Konfirmasi Slot Booking",
          errReq: "Mohon isi nama lengkap dan nomor WhatsApp yang valid.",
          receiptTitle: "Booking Kunjungan Dikonfirmasi",
          codeLabel: "Kode Antrean",
          waHandoff: "Kirim Kode ke WhatsApp Klinik",
          reset: "Buat Booking Lain",
          priceLabel: "Estimasi Tarif",
          summaryTitle: "Ringkasan Pilihan",
        }
      : {
          title: "Select branch, treatment, practitioner & preferred slot",
          subtitle:
            "Complete the details below to reserve your preferred time slot and generate an appointment confirmation code.",
          branchLabel: "1. Clinic Branch",
          serviceLabel: "2. Select Treatment / Consultation",
          doctorLabel: "3. Preferred Practitioner",
          dateLabel: "4. Date & Time Slot",
          nameLabel: "Patient Full Name",
          namePh: "e.g. Ratna Sari",
          waLabel: "Active WhatsApp Number",
          waPh: "0812 xxxx xxxx",
          notesLabel: "Initial Concern / Notes (optional)",
          notesPh: "e.g. Sensitive skin, first visit",
          submit: "Confirm Appointment Slot",
          errReq: "Please enter your full name and a valid WhatsApp number.",
          receiptTitle: "Appointment Confirmed",
          codeLabel: "Booking Code",
          waHandoff: "Send Code to Clinic WhatsApp",
          reset: "Book Another Visit",
          priceLabel: "Estimated Fee",
          summaryTitle: "Selection Summary",
        };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = whatsapp.replace(/\D/g, "");
    if (!patientName.trim() || digits.length < 8) {
      setError(t.errReq);
      return;
    }
    setError("");
    const code = `NC-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000),
    )}`;
    setBookingCode(code);
    trackEvent("contact_form_submit", {
      form: "klinik_slot_booking",
      service: selectedService.id,
    });
  };

  const waMessage =
    lang === "id"
      ? `Halo NaturaCare Clinic (${selectedBranch.city}), saya sudah booking slot kunjungan:\n\nKode: ${bookingCode ?? "-"}\nNama: ${patientName}\nTreatment: ${pick(selectedService.name, lang)}\nDokter: ${pick(selectedDoctor.name, lang)}\nJadwal: ${visitDate} pukul ${timeSlot}\nCatatan: ${notes || "-"}`
      : `Hello NaturaCare Clinic (${selectedBranch.city}), I booked an appointment slot:\n\nCode: ${bookingCode ?? "-"}\nName: ${patientName}\nTreatment: ${pick(selectedService.name, lang)}\nPractitioner: ${pick(selectedDoctor.name, lang)}\nSchedule: ${visitDate} at ${timeSlot}\nNotes: ${notes || "-"}`;

  return (
    <section
      id="booking-slot"
      className="border-t border-[#E4DDD2] bg-[#FBF8F3] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            style={SERIF_STYLE}
            className="text-balance text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#1F2421]"
          >
            {t.title}
          </h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#465049] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {bookingCode ? (
              <div className="rounded-2xl border border-[#9B2C3B]/35 bg-[#E6EFE9]/70 p-6 sm:p-8">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9B2C3B] text-white">
                      <CheckCircle2 className="h-6 w-6" aria-hidden />
                    </span>
                    <div>
                      <h3
                        style={SERIF_STYLE}
                        className="text-2xl font-semibold text-[#1F2421]"
                      >
                        {t.receiptTitle}
                      </h3>
                      <p className="text-xs text-[#465049]">
                        {pick(selectedBranch.name, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#D8E1DA] bg-white px-4 py-2.5 text-left sm:text-right">
                    <p className="text-[11px] font-medium text-[#5B645E]">
                      {t.codeLabel}
                    </p>
                    <p className="text-base font-bold tabular-nums text-[#9B2C3B]">
                      {bookingCode}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid gap-4 rounded-xl border border-[#D8E1DA] bg-white p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#5B645E]">{t.branchLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#1F2421]">
                      {pick(selectedBranch.name, lang)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B645E]">{t.serviceLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#1F2421]">
                      {pick(selectedService.name, lang)} (
                      <span className="tabular-nums">
                        {pricing ? pick(pricing.priceLabel, lang) : "-"}
                      </span>
                      )
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B645E]">{t.doctorLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#1F2421]">
                      {pick(selectedDoctor.name, lang)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B645E]">{t.dateLabel}</dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-[#1F2421]">
                      {visitDate} · {timeSlot}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#9B2C3B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#822330]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {t.waHandoff}
                  </a>
                  <button
                    type="button"
                    onClick={() => setBookingCode(null)}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#D5CCC0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors hover:border-[#9B2C3B] hover:text-[#9B2C3B]"
                  >
                    {t.reset}
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E4DDD2] bg-white p-6 shadow-[0_18px_45px_-24px_rgba(31,36,33,0.14)] sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <p className="text-sm font-semibold text-[#1F2421]">
                      {t.branchLabel}
                    </p>
                    <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                      {CLINIC_BRANCHES.map((branch) => {
                        const active = branchId === branch.id;
                        return (
                          <button
                            key={branch.id}
                            type="button"
                            onClick={() => setBranchId(branch.id)}
                            className={cn(
                              "rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B]",
                              active
                                ? "border-[#9B2C3B] bg-[#E6EFE9]/75 ring-1 ring-[#9B2C3B]/30"
                                : "border-[#E4DDD2] bg-[#FBF8F3]/60 hover:border-[#9B2C3B]/50",
                            )}
                          >
                            <p className="text-sm font-semibold text-[#1F2421]">
                              {branch.city}
                            </p>
                            <p className="mt-0.5 text-xs text-[#465049]">
                              {branch.address}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="klinik-book-service"
                        className="mb-1.5 block text-sm font-semibold text-[#1F2421]"
                      >
                        {t.serviceLabel}
                      </label>
                      <select
                        id="klinik-book-service"
                        value={serviceId}
                        onChange={(e) => {
                          setServiceId(e.target.value);
                          const rec =
                            clinicServicePricing[e.target.value]
                              ?.recommendedDoctorId;
                          if (rec) setDoctorId(rec);
                        }}
                        className="w-full rounded-xl border border-[#D5CCC0] bg-[#FBF8F3] px-3.5 py-2.5 text-sm text-[#1F2421] focus:border-[#9B2C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B2C3B]/20"
                      >
                        {CLINIC_SERVICES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {pick(s.name, lang)} —{" "}
                            {clinicServicePricing[s.id]
                              ? pick(clinicServicePricing[s.id].priceLabel, lang)
                              : ""}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="klinik-book-doctor"
                        className="mb-1.5 block text-sm font-semibold text-[#1F2421]"
                      >
                        {t.doctorLabel}
                      </label>
                      <select
                        id="klinik-book-doctor"
                        value={doctorId}
                        onChange={(e) => setDoctorId(e.target.value)}
                        className="w-full rounded-xl border border-[#D5CCC0] bg-[#FBF8F3] px-3.5 py-2.5 text-sm text-[#1F2421] focus:border-[#9B2C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B2C3B]/20"
                      >
                        {CLINIC_EXPERTS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {pick(d.name, lang)} ({pick(d.role, lang)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="klinik-book-date"
                      className="block text-sm font-semibold text-[#1F2421]"
                    >
                      {t.dateLabel}
                    </label>
                    <div className="mt-2.5 grid gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <input
                          id="klinik-book-date"
                          type="date"
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          className="w-full rounded-xl border border-[#D5CCC0] bg-[#FBF8F3] px-3.5 py-2 text-sm tabular-nums text-[#1F2421] focus:border-[#9B2C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B2C3B]/20"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5 sm:col-span-7">
                        {CLINIC_TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={cn(
                              "rounded-full border px-3.5 py-2 text-xs font-semibold tabular-nums transition-colors",
                              timeSlot === slot
                                ? "border-[#9B2C3B] bg-[#9B2C3B] text-white"
                                : "border-[#D5CCC0] bg-[#FBF8F3] text-[#1F2421] hover:border-[#9B2C3B]",
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="klinik-book-name"
                        className="mb-1.5 block text-sm font-semibold text-[#1F2421]"
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="klinik-book-name"
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder={t.namePh}
                        className="w-full rounded-xl border border-[#D5CCC0] bg-[#FBF8F3] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#5B645E] focus:border-[#9B2C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B2C3B]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="klinik-book-wa"
                        className="mb-1.5 block text-sm font-semibold text-[#1F2421]"
                      >
                        {t.waLabel}
                      </label>
                      <input
                        id="klinik-book-wa"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder={t.waPh}
                        className="w-full rounded-xl border border-[#D5CCC0] bg-[#FBF8F3] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#5B645E] focus:border-[#9B2C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B2C3B]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="klinik-book-notes"
                      className="mb-1.5 block text-sm font-semibold text-[#1F2421]"
                    >
                      {t.notesLabel}
                    </label>
                    <textarea
                      id="klinik-book-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.notesPh}
                      className="w-full rounded-xl border border-[#D5CCC0] bg-[#FBF8F3] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#5B645E] focus:border-[#9B2C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B2C3B]/20"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#9B2C3B]/30 bg-[#F7EBED] px-3.5 py-2.5 text-xs font-semibold text-[#7F212E]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#9B2C3B] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#822330] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B] focus-visible:ring-offset-2 sm:w-auto"
                  >
                    {t.submit}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </form>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#E4DDD2] bg-[#E6EFE9]/75 p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#5B645E]">
                {t.summaryTitle}
              </p>
              <h3
                style={SERIF_STYLE}
                className="mt-1.5 text-2xl font-semibold leading-snug text-[#1F2421]"
              >
                {pick(selectedService.name, lang)}
              </h3>
              <p className="mt-1.5 text-sm font-semibold tabular-nums text-[#9B2C3B]">
                {t.priceLabel}:{" "}
                {pricing ? pick(pricing.priceLabel, lang) : "-"}
              </p>
              <p className="mt-1 text-xs text-[#465049]">
                {pick(selectedService.duration, lang)}
              </p>

              <div className="mt-5 space-y-3.5 border-t border-[#D2DDD5] pt-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                    aria-hidden
                  />
                  <div>
                    <p className="font-semibold text-[#1F2421]">
                      {selectedBranch.city}
                    </p>
                    <p className="text-xs text-[#465049]">
                      {selectedBranch.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                    aria-hidden
                  />
                  <div>
                    <p className="font-semibold text-[#1F2421]">
                      {pick(selectedDoctor.name, lang)}
                    </p>
                    <p className="text-xs tabular-nums text-[#465049]">
                      {visitDate} · {timeSlot}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 border-t border-[#D2DDD5] pt-4 text-xs text-[#465049]">
                {pick(CLINIC_BANK_NOTES, lang)}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function KlinikArticlesView({
  onBookClick,
}: {
  onBookClick: () => void;
}) {
  const { lang } = useLang();
  const [activeArticle, setActiveArticle] = useState<ClinicArticle | null>(
    null,
  );

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [activeArticle]);

  const t =
    lang === "id"
      ? {
          title:
            "Artikel klinis yang ditulis langsung oleh tim dokter & bidan NaturaCare",
          subtitle:
            "Informasi praktis berbasis bukti tanpa klaim berlebihan untuk membantu Anda mempersiapkan konsultasi.",
          read: "Baca Artikel",
          close: "Tutup",
          book: "Jadwalkan Konsultasi",
        }
      : {
          title:
            "Clinical articles written by NaturaCare physicians & midwives",
          subtitle:
            "Practical, evidence-based guides without exaggerated claims to help you prepare for your visit.",
          read: "Read Article",
          close: "Close",
          book: "Book Consultation",
        };

  return (
    <section className="bg-[#FBF8F3] py-14 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="max-w-3xl">
          <h1
            style={SERIF_STYLE}
            className="text-balance text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1F2421]"
          >
            {t.title}
          </h1>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#465049] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CLINIC_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E4DDD2] bg-white p-6 transition-all hover:border-[#9B2C3B]/55 hover:shadow-[0_18px_40px_-20px_rgba(31,36,33,0.14)] sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B645E]">
                  <span className="rounded-full bg-[#E6EFE9] px-3 py-0.5 font-medium text-[#1F2421]">
                    {pick(article.category, lang)}
                  </span>
                  <span className="tabular-nums">
                    {article.date} · {pick(article.readTime, lang)}
                  </span>
                </div>
                <h2
                  style={SERIF_STYLE}
                  className="mt-4 text-2xl font-semibold leading-snug text-[#1F2421]"
                >
                  {pick(article.title, lang)}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#465049]">
                  {pick(article.excerpt, lang)}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#ECE6DC] pt-4">
                <span className="text-xs font-medium text-[#5B645E]">
                  {article.author}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="text-sm font-semibold text-[#9B2C3B] transition-colors hover:text-[#822330]"
                >
                  {t.read} →
                </button>
              </div>
            </article>
          ))}
        </div>

        {activeArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="klinik-article-title"
          >
            <div
              className="absolute inset-0 bg-[#1F2421]/60 backdrop-blur-sm"
              onClick={() => setActiveArticle(null)}
              aria-hidden
            />
            <div className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E4DDD2] bg-[#FBF8F3] p-6 shadow-2xl sm:p-8">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label={t.close}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DDD2] bg-white text-[#1F2421] hover:bg-[#E6EFE9]"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
              <span className="inline-flex rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#1F2421]">
                {pick(activeArticle.category, lang)}
              </span>
              <h3
                id="klinik-article-title"
                style={SERIF_STYLE}
                className="mt-3 pr-10 text-3xl font-medium leading-tight text-[#1F2421]"
              >
                {pick(activeArticle.title, lang)}
              </h3>
              <p className="mt-2 text-xs text-[#5B645E]">
                {activeArticle.author} · {activeArticle.date} ·{" "}
                {pick(activeArticle.readTime, lang)}
              </p>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#465049] sm:text-base">
                {pick(activeArticle.paragraphs, lang).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[#E4DDD2] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex min-h-[42px] items-center rounded-full border border-[#D5CCC0] bg-white px-5 py-2 text-sm font-semibold text-[#1F2421] hover:border-[#9B2C3B]"
                >
                  {t.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onBookClick();
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#9B2C3B] px-6 py-2 text-sm font-semibold text-white hover:bg-[#822330]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden />
                  {t.book}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
