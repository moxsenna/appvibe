import type { Localized } from "@/i18n/localized";
import { same } from "@/i18n/localized";

/**
 * Compute the next upcoming Saturday at 19:00 WIB (UTC+7), advancing one week
 * if the upcoming Saturday is less than 24 hours away so the countdown stays live.
 */
export function getUpcomingSaturdayTarget(nowMs = Date.now()): Date {
  const wibOffsetMs = 7 * 60 * 60 * 1000;
  const wibNow = new Date(nowMs + wibOffsetMs);
  const currentDay = wibNow.getUTCDay(); // 0=Sun .. 6=Sat
  let daysUntilSat = (6 - currentDay + 7) % 7;

  const candidateUtcMs = Date.UTC(
    wibNow.getUTCFullYear(),
    wibNow.getUTCMonth(),
    wibNow.getUTCDate() + daysUntilSat,
    19 - 7, // 19:00 WIB -> 12:00 UTC
    0,
    0,
    0,
  );

  if (candidateUtcMs - nowMs < 24 * 60 * 60 * 1000) {
    daysUntilSat += 7;
    return new Date(
      Date.UTC(
        wibNow.getUTCFullYear(),
        wibNow.getUTCMonth(),
        wibNow.getUTCDate() + daysUntilSat,
        12,
        0,
        0,
        0,
      ),
    );
  }

  return new Date(candidateUtcMs);
}

export function getUpcomingWebinarDateLabel(
  lang: "id" | "en",
  target: Date = getUpcomingSaturdayTarget(),
): string {
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(target);
}

const eventName: Localized<string> = {
  id: "Masterclass AI & Otomasi Bisnis: SOP, Konten & Pipeline Penjualan",
  en: "Business AI & Automation Masterclass: SOPs, Content & Sales Pipeline",
};

export const campaign = {
  organizer: same("SkillPath Studio"),
  eventTagline: {
    id: "Live Masterclass · Batch 14",
    en: "Live Masterclass · Cohort 14",
  },
  eventName,
  eventShortName: {
    id: "Masterclass AI & Otomasi Bisnis",
    en: "Business AI & Automation Masterclass",
  },
  heroHeadline: {
    id: "Kuasai AI & Otomasi Bisnis dalam 1 Malam",
    en: "Master Business AI & Automation in 1 Night",
  },
  audience: {
    id: "Pemilik bisnis, manajer operasional, tim marketing, dan konsultan yang ingin menerapkan AI secara nyata untuk SOP, konten, dan follow-up pelanggan—tanpa perlu latar belakang coding.",
    en: "Business owners, operations managers, marketing leads, and consultants ready to apply AI practically across SOPs, content, and customer follow-up — zero coding required.",
  },
  audienceShort: {
    id: "Owner Bisnis · Operasional · Marketing · Konsultan",
    en: "Founders · Operations · Marketing · Consultants",
  },
  date: {
    id: getUpcomingWebinarDateLabel("id"),
    en: getUpcomingWebinarDateLabel("en"),
  },
  time: {
    id: "19.00–21.30 WIB",
    en: "7:00–9:30 PM WIB",
  },
  platform: {
    id: "Zoom Live Stage + Rekaman HD",
    en: "Zoom Live Stage + HD Replay",
  },
  quota: 150,
  quotaSimulatedRemaining: 38,
  ctaPrimary: {
    id: "Amankan Kursi",
    en: "Reserve Seat",
  },
  ctaSecondary: {
    id: "Tanya Panitia via WhatsApp",
    en: "Ask Team on WhatsApp",
  },
  valueProposition: {
    id: "Sesi intensif 2,5 jam membedah implementasi AI di UMKM & perusahaan jasa Indonesia — mulai dari prompt SOP, asisten CS, hingga alur riset penawaran.",
    en: "A 2.5-hour live intensive unpacking real AI workflows for service businesses — from SOP drafting and support assistants to sales proposal research.",
  },
  whatsappPrefill: {
    id: `Halo SkillPath Studio, saya sudah mendaftar "Masterclass AI & Otomasi Bisnis".

Nama: {{name}}
Nomor WhatsApp: {{phone}}
Domisili: {{domicile}}
Peran: {{status}}
Topik / Kebutuhan Tim: {{childOptional}}

Mohon konfirmasi detail akses Zoom dan materi kelasnya.`,
    en: `Hello SkillPath Studio, I registered for the "Business AI & Automation Masterclass".

Name: {{name}}
WhatsApp number: {{phone}}
City: {{domicile}}
Role: {{status}}
Team topic / goal: {{childOptional}}

Could you confirm my Zoom access and class materials?`,
  },
};

export type Campaign = typeof campaign;
