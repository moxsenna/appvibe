import type { PortfolioItem } from "@/types/portfolio";
import { same } from "@/i18n/localized";
import { usLeadPortfolioItems } from "@/data/portfolio-us-leads";
import { usRedesignPortfolioItems } from "@/data/portfolio-us-redesigns";

export const portfolioItems: PortfolioItem[] = [
  {
    id: "company-profile",
    slug: "company-profile",
    title: {
      id: "Website Company Profile untuk Jasa Profesional",
      en: "Premium Company Profile Website for Professional Services",
    },
    category: "company-profile",
    categoryLabel: same("Company Profile"),
    niche: {
      id: "Konsultan bisnis, kontraktor, agency, vendor B2B, interior designer, legal consultant",
      en: "Business consultants, contractors, agencies, B2B vendors, interior designers, and legal consultants",
    },
    summary: {
      id: "Website company profile yang membantu bisnis jasa tampil lebih kredibel — layanan tertata, portfolio proyek mudah dipahami, dan inquiry lebih terarah. Cocok untuk proposal, bio, iklan, dan kartu nama.",
      en: "A high-converting company profile website designed to elevate service business credibility—featuring structured service offerings, a scannable project portfolio, and highly qualified inquiries. Perfect for proposals, bios, ads, and business cards.",
    },
    businessProblem: {
      id: "Banyak bisnis jasa hanya mengandalkan chat WhatsApp, Instagram, atau proposal PDF. Calon klien sulit memahami layanan sebelum menghubungi, portfolio proyek tidak tersusun, dan inquiry masuk tanpa konteks — membuat tim sales menjelaskan hal yang sama berulang kali.",
      en: "Many professional service providers rely solely on WhatsApp, Instagram, or static PDF proposals. Prospective clients struggle to understand services before reaching out, project portfolios remain unorganized, and inbound inquiries arrive without context—forcing sales teams to repeat the same introductory explanations.",
    },
    solution: {
      id: "Website company profile menyusun positioning bisnis, layanan, portfolio proyek, testimoni skenario, FAQ, dan form inquiry dalam satu halaman profesional yang nyaman dibuka di HP. Calon klien bisa memahami bisnis Anda dulu, baru mengambil langkah berikutnya via form atau WhatsApp.",
      en: "A professional company profile website that brings business positioning, services, project portfolios, illustrative client scenarios, FAQs, and a structured inquiry form into a single, mobile-responsive page. Prospects can digest your capabilities and value proposition before taking a structured next step via the form or direct WhatsApp.",
    },
    businessValue: {
      id: [
        "Bisnis jasa terlihat lebih kredibel saat dibagikan ke calon klien",
        "Layanan tertata sehingga pertanyaan berulang di chat berkurang",
        "Portfolio proyek membantu calon klien membayangkan hasil kerja sama",
        "Inquiry lebih terarah dengan form yang mengumpulkan konteks kebutuhan",
        "Satu link resmi untuk proposal, bio Instagram, iklan, dan kartu nama",
      ],
      en: [
        "Elevates brand credibility immediately when the link is shared with prospective clients",
        "Cuts down on repetitive chat inquiries by presenting organized service offerings upfront",
        "Builds trust by helping prospects easily visualize project outcomes and case references",
        "Drives qualified inquiries through a structured form that captures specific client needs",
        "Provides a single, professional link for proposals, social media bios, campaigns, and cards",
      ],
    },
    features: {
      id: [
        "Hero dengan positioning bisnis, tagline, dan trust badges",
        "Service cards dengan 6 layanan jasa dan ringkasan manfaat",
        "Portfolio grid proyek dengan kategori dan ringkasan hasil",
        "Form inquiry terstruktur (nama, bisnis, kebutuhan, budget)",
        "CTA WhatsApp di hero, layanan, dan bagian kontak",
        "Testimoni skenario bisnis jasa — bukan klaim klien nyata",
        "FAQ niche jasa profesional untuk menjawab keraguan awal",
        "Layout responsif untuk mobile, tablet, dan desktop",
      ],
      en: [
        "Hero section highlighting core positioning, value tagline, and trust badges",
        "Service cards showcasing six key offerings with clear benefit summaries",
        "Filterable project portfolio grid with categories and outcome highlights",
        "Structured client inquiry form capturing name, business details, needs, and budget",
        "Strategic WhatsApp CTA buttons placed in the hero, services, and footer sections",
        "Service-business scenario testimonials—illustrating practical, relatable client use cases",
        "Niche FAQs tailored to professional services to resolve upfront objections",
        "Fully responsive layout optimized for seamless mobile, tablet, and desktop browsing",
      ],
    },
    tags: {
      id: ["Company Profile", "WhatsApp CTA", "Form Inquiry", "Mobile Friendly"],
      en: ["Company Profile", "WhatsApp CTA", "Inquiry Form", "Mobile Friendly"],
    },
    thumbnail: "/images/portfolio/company-profile.webp",
    demoPath: "/demo/company-profile",
    caseStudyPath: "/portfolio/company-profile",
    mockDataHighlights: {
      id: [
        "6 layanan jasa: Audit Operasional, SOP, Sales Process, Digitalisasi Workflow, Pendampingan Manajemen, Dashboard Reporting",
        "68 contoh proyek portfolio dengan kategori (konsultan, kontraktor, agency, vendor B2B) dan ringkasan hasil",
        "4 skenario testimoni bisnis jasa — contoh situasi, bukan klien nyata",
        "5 FAQ niche jasa profesional: durasi proyek, biaya, proses kerja, revisi, dan integrasi WhatsApp",
        "Demo bisnis Arunika Konsultan — konsultan operasional untuk UMKM naik kelas",
      ],
      en: [
        "Six mock services: Operational Audit, SOP, Sales Process, Workflow Digitization, Management Coaching, and Reporting Dashboard",
        "68 sample portfolio projects classified by category (consultant, contractor, agency, B2B vendor) with outcome summaries",
        "Four service-business scenario testimonials—illustrating practical, relatable client use cases",
        "Five professional-services FAQ items covering project duration, fees, process, revisions, and WhatsApp integration",
        "Arunika Konsultan demo brand—an operational consulting firm helping SMBs scale up",
      ],
    },
    userFlow: {
      id: [
        "Buka website dari link proposal, bio, atau kartu nama",
        "Baca hero dan positioning — pahami siapa bisnis ini dan untuk siapa",
        "Pelajari 6 layanan jasa melalui service cards",
        "Jelajahi portfolio proyek sebagai bukti kerja dan referensi",
        "Baca testimoni skenario dan FAQ untuk membangun kepercayaan",
        "Isi form inquiry atau hubungi WhatsApp dengan konteks kebutuhan",
      ],
      en: [
        "Visitor opens the website via a proposal link, bio, advertisement, or business card",
        "Reads the hero section and positioning to quickly grasp what the business does and who it serves",
        "Explores the six service offerings through the interactive service cards",
        "Reviews the project portfolio grid as proof of capability and reference",
        "Reads the scenario testimonials and FAQs to build confidence and address initial doubts",
        "Submits the structured inquiry form or taps the WhatsApp button with pre-filled context",
      ],
    },
    screens: [
      {
        title: {
          id: "Beranda & Positioning",
          en: "Home & Positioning",
        },
        description: {
          id: "Hero Arunika Konsultan dengan tagline, trust badges, dan CTA konsultasi — calon klien langsung paham positioning bisnis dalam 5 detik.",
          en: "Arunika Konsultan hero section featuring the value tagline, trust badges, and a consultation CTA—ensuring prospects grasp the business positioning within 5 seconds.",
        },
      },
      {
        title: {
          id: "Daftar Layanan",
          en: "Services",
        },
        description: {
          id: "Enam service cards menampilkan Audit Operasional, SOP, Sales Process, dan layanan lain — calon klien tidak perlu bertanya ulang soal apa yang ditawarkan.",
          en: "Six interactive cards displaying Operational Audit, SOP, Sales Process, and other services—reducing repetitive questions about offerings.",
        },
      },
      {
        title: {
          id: "Portfolio Proyek",
          en: "Project Portfolio",
        },
        description: {
          id: "Grid 68 proyek contoh dengan kategori dan ringkasan hasil — membantu calon klien membayangkan scope kerja sama yang relevan.",
          en: "A grid of 68 sample projects with categories and outcome summaries—helping prospects visualize a relevant scope of work.",
        },
      },
      {
        title: {
          id: "Form Inquiry & Kontak",
          en: "Inquiry Form & Contact",
        },
        description: {
          id: "Form singkat mengumpulkan nama, bisnis, jenis kebutuhan, dan estimasi budget — inquiry masuk lebih terarah untuk tim sales.",
          en: "A concise form capturing name, business, need type, and budget range—delivering highly qualified leads to the sales team.",
        },
      },
      {
        title: {
          id: "Testimoni & Kepercayaan",
          en: "Testimonials & Trust",
        },
        description: {
          id: "Empat skenario testimoni bisnis jasa dan FAQ niche — membangun kepercayaan tanpa klaim klien palsu atau hasil yang dijamin.",
          en: "Four service-business scenario testimonials and niche FAQs—building trust without fake client reviews or exaggerated claims.",
        },
      },
    ],
  },
  {
    id: "webinar-landing",
    slug: "webinar-landing",
    title: {
      id: "Landing Page Webinar dan Campaign",
      en: "High-Converting Webinar and Campaign Landing Page",
    },
    category: "landing-page",
    categoryLabel: same("Landing Page"),
    niche: {
      id: "Webinar, kelas online, bootcamp, seminar, dan event promosi",
      en: "Webinars, online classes, bootcamps, seminars, and promotional events",
    },
    summary: {
      id: "Landing page konversi untuk SkillPath Studio — webinar gratis orientasi skill digital. Satu halaman fokus: jelaskan manfaat acara, kumpulkan data peserta, lalu arahkan ke WhatsApp untuk konfirmasi dan follow-up admin.",
      en: "A conversion-focused landing page for SkillPath Studio (simulated)—a free digital-skills orientation webinar. Designed with a single focus: highlight event value, collect registrant data, and redirect to WhatsApp for seamless confirmation and follow-up.",
    },
    businessProblem: {
      id: "Promosi webinar sering hanya poster Instagram, caption panjang, dan broadcast WhatsApp. Calon peserta bingung manfaat acara, admin menjawab pertanyaan berulang, data pendaftar tersebar di chat, dan tidak ada URL fokus untuk iklan Meta atau Google.",
      en: "Webinar promotions are often limited to Instagram posters, long captions, and scattered WhatsApp broadcasts. Prospective attendees remain unclear about the event's benefits, admins answer the same questions repeatedly, registrant data is scattered across chats, and there is no dedicated link for Meta or Google Ads.",
    },
    solution: {
      id: "Landing page campaign dengan hero conversion, problem awareness, benefit cards, agenda 5 sesi, profil 2 pembicara, bonus pendaftar, form 6 field, FAQ transparan, sticky CTA mobile, dan alur submit → konfirmasi WhatsApp → admin menerima lead terstruktur.",
      en: "A dedicated campaign landing page featuring a conversion-driven hero section, problem-awareness points, benefit cards, a 5-session agenda, speaker profiles, registrant bonuses, a 6-field form, transparent FAQs, a sticky mobile CTA, and a direct success redirect to WhatsApp.",
    },
    businessValue: {
      id: [
        "Satu link promosi untuk iklan, bio Instagram, dan broadcast komunitas",
        "Data peserta terkumpul lewat form — bukan chat manual yang sulit direkap",
        "CTA pendaftaran jelas dari hero hingga sticky mobile saat scroll",
        "FAQ mengurangi pertanyaan berulang soal gratis, rekaman, dan link acara",
        "Follow-up WhatsApp lebih rapi: konfirmasi, reminder H-1, dan setelah acara",
        "Event terlihat lebih profesional walaupun masih skala komunitas atau UMKM edukasi",
      ],
      en: [
        "Provides a single, focused promotion link for campaigns, social bios, and community broadcasts",
        "Centralizes registration data via a form rather than manual, unorganized chat threads",
        "Maintains clear registration prompts with a sticky CTA bar on mobile screens",
        "Reduces admin load by addressing questions about event recordings, access links, and pricing upfront",
        "Streamlines WhatsApp follow-up workflows for registration confirmations and reminders",
        "Presents events professionally, even for grassroots communities or educational SMBs",
      ],
    },
    features: {
      id: [
        "Hero campaign SkillPath Studio dengan headline benefit dan info jadwal",
        "Section problem awareness — 5 keraguan calon peserta yang umum",
        "6 benefit cards spesifik tanpa klaim berlebihan",
        "Agenda timeline 5 sesi + Q&A dengan durasi per sesi",
        "2 kartu speaker/mentor dengan expertise chips",
        "4 bonus pendaftar (checklist, roadmap, panduan diskusi, sumber belajar)",
        "Form pendaftaran 6 field dengan 3 wajib (nama, WhatsApp, status)",
        "FAQ 8 pertanyaan transparan seputar event dan program lanjutan",
        "Sticky CTA mobile dan tombol Tanya via WhatsApp",
        "Alur sukses submit → redirect WhatsApp konfirmasi",
      ],
      en: [
        "SkillPath Studio campaign hero section with a benefit-driven headline and schedule info",
        "Problem-awareness section highlighting five common doubts of prospective attendees",
        "Six concrete benefit cards presenting event value without exaggerated claims",
        "Structured 5-session agenda timeline with Q&A blocks and session durations",
        "Two speaker profile cards displaying key expertise and professional credentials",
        "Four registrant bonuses including checklists, roadmaps, discussion guides, and learning resources",
        "Six-field registration form with three required fields for clean data collection",
        "Eight transparent FAQs answering questions about the event and follow-on programs",
        "Mobile-optimized sticky CTA bar and a direct WhatsApp inquiry button",
        "Seamless submission workflow redirecting registrants to WhatsApp for quick confirmation",
      ],
    },
    tags: {
      id: ["Landing Page", "Webinar", "Lead Capture", "Campaign", "WhatsApp CTA"],
      en: ["Landing Page", "Webinar Landing", "Lead Capture", "Campaign", "WhatsApp CTA"],
    },
    thumbnail: "/images/portfolio/webinar-landing.webp",
    demoPath: "/demo/webinar-landing",
    caseStudyPath: "/portfolio/webinar-landing",
    mockDataHighlights: {
      id: [
        "Campaign: SkillPath Studio — Webinar Gratis: Dari Bingung Arah Menjadi Lebih Siap Memilih Skill Digital",
        "Jadwal: Sabtu, 21 Juni 2026 · 19.00–21.00 WIB · Zoom (link via WhatsApp)",
        "Kuota 150 peserta · traffic dari Meta Ads, IG bio, WA broadcast, komunitas",
        "5 problem + 6 benefit + agenda 5 sesi (90 menit materi + 30 menit Q&A)",
        "2 speaker: Alif Pratama & Dina Kartika, S.Pd. · 4 bonus PDF/Sheet",
        "Form 6 field: nama, WhatsApp, email, domisili, status/profesi, pertanyaan/tujuan",
        "8 FAQ + 5 pesan follow-up WhatsApp (konfirmasi, reminder, soft-sell opsional)",
        "Alur konversi: visitor → form → WhatsApp → admin lead → reminder → event",
      ],
      en: [
        "Simulated campaign: SkillPath Studio—Free Webinar: From Unclear Direction to Choosing Digital Skills with Confidence",
        "Event details: Saturday, 21 June 2026 · 7:00–9:00 PM WIB · Zoom (link shared via WhatsApp)",
        "Target cap of 150 simulated registrants, driven by Meta Ads, bio links, and WhatsApp broadcasts",
        "Five problem statements, six benefits, and a 5-session agenda (90 min content + 30 min Q&A)",
        "Two simulated speakers: Alif Pratama & Dina Kartika, S.Pd. · Four PDF/Spreadsheet bonuses",
        "Six-field form capturing name, WhatsApp, email, location, professional status, and event goals",
        "Eight niche FAQs and five automated WhatsApp message templates (confirmation, reminders, soft-sell)",
        "Complete conversion funnel: visitor → form submission → WhatsApp redirection → lead logged → reminders",
      ],
    },
    userFlow: {
      id: [
        "Buka landing page dari iklan Meta, bio Instagram, atau link komunitas",
        "Baca hero — paham acara gratis, untuk siapa, dan kapan diadakan",
        "Scroll problem & benefit — resonansi masalah dan nilai yang dibawa pulang",
        "Cek agenda dan profil pembicara untuk membangun kepercayaan",
        "Isi form pendaftaran (nama, WhatsApp, status wajib)",
        "Submit → halaman sukses → diarahkan ke WhatsApp konfirmasi",
        "Admin menerima lead terstruktur untuk reminder H-1 dan follow-up setelah acara",
      ],
      en: [
        "Visitor lands on the page from a Meta ad, Instagram bio, or community broadcast link",
        "Reads the hero section to immediately identify the free event topic, date, and target audience",
        "Scrolls through problems and benefits to resonate with pain points and identify key takeaways",
        "Reviews the agenda and speaker profiles to build credibility and trust",
        "Completes the registration form with required name, WhatsApp, and professional status",
        "Submits the form and is automatically redirected to WhatsApp to send a pre-filled confirmation message",
        "Admin logs the structured lead details to schedule reminders and post-event follow-ups",
      ],
    },
    screens: [
      {
        title: { id: "Hero Campaign", en: "Campaign Hero" },
        description: {
          id: "Badge webinar gratis, headline orientasi skill digital, info Sabtu 21 Juni 2026, dual CTA Daftar Gratis dan Tanya via WhatsApp.",
          en: "Features the free webinar badge, digital-skills orientation headline, event details, and dual registration/WhatsApp CTAs.",
        },
      },
      {
        title: { id: "Problem & Manfaat", en: "Problems & Benefits" },
        description: {
          id: "5 kartu problem calon peserta dan 6 benefit konkret — menjawab keraguan sebelum scroll ke agenda dan form.",
          en: "Five client pain point cards and six concrete event benefits—addressing doubts before prompting registration.",
        },
      },
      {
        title: { id: "Agenda Webinar", en: "Webinar Agenda" },
        description: {
          id: "Timeline 5 sesi berdurasi 15–20 menit plus blok Q&A 30 menit — struktur acara yang mudah discan di mobile.",
          en: "A timeline of five 15–20 minute sessions plus a 30-minute Q&A block—highly scannable on mobile.",
        },
      },
      {
        title: { id: "Speaker & Bonus", en: "Speakers & Bonuses" },
        description: {
          id: "Dua pembicara dengan expertise chips dan 4 bonus pendaftar untuk meningkatkan minat mendaftar.",
          en: "Profiles of two simulated speakers with expertise chips, paired with four bonus offers to drive conversions.",
        },
      },
      {
        title: { id: "Form Pendaftaran", en: "Registration Form" },
        description: {
          id: "Form 6 field dengan validasi dasar, tombol Kirim Pendaftaran, dan microcopy privasi data hanya untuk konfirmasi acara.",
          en: "A clean six-field form with client-side validation, submit button, and data privacy microcopy.",
        },
      },
      {
        title: { id: "FAQ & Sticky CTA", en: "FAQ & Sticky CTA" },
        description: {
          id: "Accordion FAQ 8 pertanyaan umum dan sticky bar mobile Kuota terbatas · Daftar — konversi tetap terlihat saat scroll.",
          en: "An eight-item accordion FAQ block paired with a mobile-optimized sticky bar reading 'Limited seats · Register'.",
        },
      },
    ],
  },
  {
    id: "klinik",
    slug: "klinik",
    title: {
      id: "Website Klinik, Health, dan Beauty",
      en: "Premium Website for Clinics, Health & Beauty Services",
    },
    category: "clinic",
    categoryLabel: { id: "Klinik", en: "Clinic" },
    niche: {
      id: "Klinik kecantikan, dental, bidan, psikolog, wellness center, fisioterapi ringan, dan layanan health & beauty non-emergency",
      en: "Aesthetic clinics, dental practices, midwifery, psychologists, wellness centers, and outpatient health services",
    },
    summary: {
      id: "Website klinik premium yang membantu membangun kepercayaan calon pasien — layanan mudah dipahami, profil tenaga ahli terlihat jelas, jadwal praktik tertata, FAQ menenangkan, dan booking WhatsApp lebih terarah. Demo NaturaCare Clinic untuk klinik kecantikan, dental, bidan, psikolog, atau wellness.",
      en: "A premium clinic website designed to build patient trust—featuring clear services, practitioner profiles, organized schedules, reassuring FAQs, and a direct WhatsApp booking workflow. NaturaCare Clinic demo is ideal for medical and wellness niches.",
    },
    businessProblem: {
      id: "Banyak klinik kecil dan menengah masih mengandalkan Instagram, WhatsApp, poster, dan Google Maps. Calon pasien sering bertanya layanan, harga, jadwal, dan cara booking berulang kali. Profil tenaga ahli tidak terlihat rapi, trust belum kuat karena informasi tersebar, dan admin WhatsApp harus menjelaskan dari awal setiap hari — membuat calon pasien ragu sebelum menghubungi.",
      en: "Many outpatient clinics rely on unorganized social posts, static posters, and basic Maps pins. Patients repeatedly ask about treatments, pricing, schedules, and booking details. Trust is hard to build when information is scattered, and staff spend hours repeating basic details over WhatsApp.",
    },
    solution: {
      id: "Website klinik menyusun hero trust-focused, trust snapshot, 8 layanan dengan detail aman, profil 4 tenaga ahli, jadwal praktik 7 hari, cara booking 4 langkah, 6 FAQ, testimoni skenario berlabel, lokasi & kontak, serta CTA WhatsApp dalam pengalaman hangat dan profesional di mobile. Copy konsultatif tanpa klaim medis berlebihan — calon pasien bisa bertanya dulu sebelum booking.",
      en: "A warm, trust-focused clinic website that brings positioning, service details, doctor profiles, weekly schedules, booking guides, FAQs, and WhatsApp templates into a mobile-first layout. Uses clear disclosures to manage expectations safely.",
    },
    businessValue: {
      id: [
        "Klinik terlihat lebih profesional dan dipercaya saat dibagikan dari Instagram, Google Maps, atau iklan",
        "Layanan tertata sehingga pertanyaan berulang di chat admin berkurang signifikan",
        "Profil tenaga ahli membantu calon pasien merasa lebih tenang sebelum konsultasi",
        "Jadwal praktik transparan sehingga booking lebih terarah dengan template WhatsApp",
        "Satu link resmi untuk bio, kartu nama, dan campaign — dengan disclaimer non-emergency yang jelas",
      ],
      en: [
        "Establishes a highly professional and trustworthy online presence when shared from social media or Maps",
        "Significantly reduces patient inquiries on basic details by structuring service descriptions upfront",
        "Builds patient confidence prior to visits by showcasing detailed practitioner bios and focus areas",
        "Streamlines the booking process with transparent weekly schedules and pre-filled WhatsApp templates",
        "Serves as a unified link for campaigns and bios with clear, professional non-emergency disclaimers",
      ],
    },
    features: {
      id: [
        "Hero split layout dengan appointment card, mini schedule, doctor chips, dan CTA WhatsApp",
        "Trust snapshot 5 kartu — profil ahli, jadwal, FAQ, booking, copy aman",
        "8 service cards: kulit, facial, dental, scaling, bidan, konseling, fisioterapi, wellness",
        "Detail layanan panel dengan cocok untuk siapa, durasi, dan disclaimer konsultasi",
        "4 profil tenaga ahli: dr. Anindita, drg. Raka, Bidan Meisya, Nadia Putri (Psikolog)",
        "Jadwal praktik 7 hari dengan highlight hari ini dan CTA booking per hari",
        "Cara booking 4 langkah + 5 template pesan WhatsApp terstruktur",
        "6 FAQ aman, 4 testimoni skenario, lokasi Bandung + kontak",
      ],
      en: [
        "Split hero layout featuring an appointment card, doctor status chips, and a primary booking CTA",
        "Five trust-builder cards highlighting credentials, schedules, FAQs, and booking instructions",
        "Eight service cards covering skincare, dentistry, counseling, physiotherapy, and wellness",
        "Interactive service detail panel displaying target audience, duration, and consultation disclaimers",
        "Four detailed practitioner profile cards showcasing specific fields of expertise and bios",
        "Seven-day schedule tracker highlighting active shifts for the current day with booking links",
        "Step-by-step booking guide paired with five structured WhatsApp text templates",
        "Six medical-niche FAQs, four scenario testimonials, location details, and disclaimer notes",
      ],
    },
    tags: {
      id: ["Klinik", "Booking CTA", "Layanan", "Mobile Friendly"],
      en: ["Clinic", "Booking CTA", "Service Details", "Mobile Friendly"],
    },
    thumbnail: "/images/portfolio/klinik.webp",
    demoPath: "/demo/klinik",
    caseStudyPath: "/portfolio/klinik",
    mockDataHighlights: {
      id: [
        "Brand dummy NaturaCare Clinic — tagline: Perawatan yang Lebih Tenang, Personal, dan Terarah",
        "8 layanan: Konsultasi Kulit & Skincare, Facial, Dental Check-Up, Scaling, Bidan, Psikolog, Fisioterapi, Wellness",
        "4 tenaga ahli: dr. Anindita Prameswari, drg. Raka Mahendra, Bidan Meisya Rahmani, Nadia Putri M.Psi.",
        "Jadwal 7 hari Senin–Minggu dengan layanan dan tenaga ahli per hari",
        "6 FAQ niche, 4 testimoni skenario berlabel, 5 template WhatsApp booking, alamat Jl. Anggrek Sehat No. 18 Bandung",
      ],
      en: [
        "Klinik NaturaCare — tagline: Guided Care That Feels Calmer and Personal",
        "Eight services: Skin & Skincare Consultation, Facial Therapy, Dental Check-Up, Scaling, Midwifery, Psychology, Physiotherapy, and Wellness",
        "Four practitioner profiles: dr. Anindita Prameswari, drg. Raka Mahendra, Midwife Meisya Rahmani, and Nadia Putri M.Psi.",
        "Seven-day Mon–Sun schedule displaying active services and available practitioners per shift",
        "Six health-niche FAQs, four scenario testimonials, five WhatsApp booking templates, and Bandung dummy address",
      ],
    },
    userFlow: {
      id: [
        "Buka website dari Instagram, Google Maps, WhatsApp, atau iklan",
        "Baca hero NaturaCare Clinic — pahami layanan health, beauty, dental, wellness non-emergency",
        "Baca trust snapshot lalu jelajahi 8 layanan dan detail layanan yang relevan",
        "Lihat profil tenaga ahli untuk membangun kepercayaan sebelum booking",
        "Cek jadwal praktik 7 hari dan baca 6 FAQ untuk menjawab keraguan",
        "Klik CTA WhatsApp dengan template pesan — admin konfirmasi slot dan arahan kunjungan",
      ],
      en: [
        "Patient visits the website via Instagram, Google Maps, WhatsApp, or campaign ads",
        "Reads the NaturaCare Clinic hero to understand the focus on outpatient health, beauty, and wellness",
        "Scans the trust snapshot and reviews services along with their detailed information panels",
        "Examines practitioner profiles to select the appropriate specialist for their consultation",
        "Checks the seven-day schedule and scans the FAQs to address booking or treatment questions",
        "Taps the WhatsApp booking CTA with a pre-filled template, allowing the clinic admin to confirm the slot",
      ],
    },
    screens: [
      {
        title: { id: "Hero Klinik", en: "Clinic Hero" },
        description: {
          id: "Hero NaturaCare Clinic dengan headline trust-focused, CTA WhatsApp, appointment card, mini schedule, doctor chips, dan service tags — calon pasien paham positioning dalam 5 detik.",
          en: "NaturaCare Clinic hero section displaying practitioner chips, a mini schedule, and trust-focused headings to clarify positioning instantly.",
        },
      },
      {
        title: { id: "Layanan Utama", en: "Core Services" },
        description: {
          id: "Grid 8 service cards: Konsultasi Kulit, Facial, Dental Check-Up, Scaling, Bidan, Psikolog, Fisioterapi, Wellness — masing-masing dengan deskripsi aman, durasi, dan CTA.",
          en: "Eight service cards covering beauty, dental, counseling, physiotherapy, and wellness, each with clear descriptions and booking actions.",
        },
      },
      {
        title: { id: "Detail Layanan", en: "Service Detail" },
        description: {
          id: "Panel detail Konsultasi Kulit & Skincare — cocok untuk siapa, estimasi durasi, catatan konsultasi, dan CTA booking tanpa klaim hasil pasti.",
          en: "Detailed view for Skin & Skincare Consultation showing duration, ideal patient profile, and treatment notes without medical overclaims.",
        },
      },
      {
        title: { id: "Profil Tenaga Ahli", en: "Practitioner Profiles" },
        description: {
          id: "Empat profil: dr. Anindita Prameswari, drg. Raka Mahendra, Bidan Meisya Rahmani, Nadia Putri — dengan fokus layanan, jadwal utama, dan bio konsultatif.",
          en: "Four professional profiles featuring specializations, shift schedules, and warm, consultative bio summaries.",
        },
      },
      {
        title: { id: "Jadwal & Booking", en: "Schedule & Booking" },
        description: {
          id: "Jadwal praktik 7 hari dengan highlight hari ini, badge layanan, jam operasional, dan CTA Booking Jadwal via WhatsApp — jadwal dapat berubah, konfirmasi via admin.",
          en: "Seven-day operational calendar highlighting active shifts, service categories, and direct scheduling actions.",
        },
      },
      {
        title: { id: "FAQ & Skenario", en: "FAQs & Testimonials" },
        description: {
          id: "Accordion 6 FAQ aman (konsultasi dulu, jadwal, hasil bervariasi, non-emergency) plus testimoni skenario berlabel — bukan pasien nyata.",
          en: "Six medical-niche FAQs covering results, scheduling, and emergency limits, alongside illustrative scenario reviews.",
        },
      },
      {
        title: { id: "Lokasi & Kontak", en: "Location & Contact" },
        description: {
          id: "Kartu kontak Jl. Anggrek Sehat Bandung, WhatsApp admin, jam operasional, map placeholder, dan CTA final — dengan disclaimer data contoh AppVibe.",
          en: "Interactive contact card with dummy address, operating hours, and booking CTAs, labeled with AppVibe simulation disclaimers.",
        },
      },
    ],
  },
  {
    id: "properti",
    slug: "properti",
    title: {
      id: "Website Properti dan Konstruksi",
      en: "Property and Construction Showcase Website",
    },
    category: "property",
    categoryLabel: { id: "Properti", en: "Property" },
    niche: {
      id: "Developer kecil, agen properti, kontraktor, renovasi rumah, interior, dan konstruksi ringan",
      en: "Boutique developers, real estate agents, home renovation contractors, interior designers, and light construction services",
    },
    summary: {
      id: "Website listing properti dan proyek yang membantu calon pembeli membandingkan unit dengan lebih mudah — spesifikasi jelas, galeri visual meyakinkan, dan inquiry survei lokasi lebih terarah. Cocok untuk share link, iklan, dan follow-up sales.",
      en: "A property and project listing website that enables buyers to browse and compare units easily—featuring clear specifications, visual galleries, and structured site-visit inquiry forms. Ideal for digital ads, brochure links, and sales follow-up.",
    },
    businessProblem: {
      id: "Listing dan proyek properti sering tercecer di chat WhatsApp, PDF, dan folder foto tanpa struktur. Calon pembeli sulit membandingkan unit, spesifikasi tidak konsisten antar proyek, dan tim sales menjawab pertanyaan yang sama berulang — dari harga, luas tanah, hingga status ketersediaan.",
      en: "Property listings and project details often live in scattered WhatsApp chats, unstructured PDFs, and unorganized photo folders. Prospective buyers struggle to compare options, specifications are inconsistent, and sales teams waste time repeating basic details about pricing, dimensions, and availability.",
    },
    solution: {
      id: "Website properti menyusun listing, filter tipe/lokasi/status, halaman detail dengan spesifikasi unit, galeri visual per proyek, dan form inquiry survei lokasi dalam satu link profesional. Calon pembeli bisa mengeksplorasi dulu, baru menghubungi sales dengan konteks unit yang diminati.",
      en: "A professional property website that compiles property listings, interactive category/status filters, detailed specification grids, project galleries, and site-visit forms into a single, mobile-optimized link. Buyers explore properties independently and reach out with high intent.",
    },
    businessValue: {
      id: [
        "Listing dan proyek terlihat lebih profesional saat dibagikan ke calon pembeli",
        "Spesifikasi unit konsisten — pertanyaan berulang di chat berkurang",
        "Galeri visual membantu calon pembeli membayangkan proyek sebelum survei",
        "Inquiry survei lebih terarah dengan data unit dan jadwal kunjungan",
        "Satu link resmi untuk iklan, brosur digital, dan follow-up sales",
      ],
      en: [
        "Presents property listings and construction projects with professional, credible branding",
        "Saves sales time by organizing unit specs, dimensions, and amenities upfront",
        "Improves buyer interest by showcasing structured visual galleries for each project",
        "Reduces drop-offs by directing site-visit requests through a structured scheduling form",
        "Acts as a centralized digital brochure for social bios, ad campaigns, and follow-ups",
      ],
    },
    features: {
      id: [
        "Hero properti dengan positioning, featured listing, dan CTA survei",
        "Listing cards dengan filter tipe, lokasi, dan status ketersediaan",
        "Halaman detail unit dengan spesifikasi lengkap dan kisaran harga",
        "Galeri foto per proyek — hunian, ruko, kavling, renovasi, interior",
        "Form inquiry survei lokasi dengan field unit dan jadwal kunjungan",
        "CTA WhatsApp ke sales di hero, detail unit, dan bagian kontak",
        "FAQ niche properti untuk menjawab keraguan awal calon pembeli",
        "Layout responsif untuk browsing dan share link di HP",
      ],
      en: [
        "Property hero section with clear brand positioning, featured unit card, and site-visit CTA",
        "Filterable property cards categorized by type, location, and availability status",
        "Dedicated unit detail sections showing building specifications, pricing, and nearby amenities",
        "Structured visual galleries displaying home exteriors, interiors, plots, and renovation updates",
        "Seven-field site-visit inquiry form capturing unit choice, contact details, and preferred visit date",
        "Direct WhatsApp buttons connecting buyers to the sales team on hero, detail, and contact sections",
        "Niche FAQs addressing property booking, down payments, and construction services",
        "Mobile-first responsive layout optimized for effortless browsing and link sharing",
      ],
    },
    tags: {
      id: ["Properti", "Listing", "Galeri", "Survei Lokasi"],
      en: ["Property Listing", "Real Estate Grid", "Project Gallery", "Site Visit Booking"],
    },
    thumbnail: "/images/portfolio/properti.webp",
    demoPath: "/demo/properti",
    caseStudyPath: "/portfolio/properti",
    mockDataHighlights: {
      id: [
        "6 listing/proyek: Arunika Residence, Ruko Nusa Avenue, Kavling Bukit Asri, Villa Sagara, Renovasi Rumah Cendana, Interior Apartemen Senopati",
        "4 kategori: rumah siap huni, kavling & lahan, renovasi & bangun rumah, interior & komersial",
        "Filter tipe, lokasi (Jabodetabek & sekitarnya), kisaran harga, dan status (tersedia, pre-order, slot terbatas)",
        "Spesifikasi per unit: luas tanah/bangunan, kamar, kisaran harga, fasilitas sekitar, dan cocok untuk siapa",
        "Galeri visual per proyek — eksterior, interior, area sekitar, before/after renovasi (label contoh)",
        "5 FAQ niche: survei lokasi, harga dapat berubah, konsultasi tanpa komitmen, jasa desain & bangun, penyesuaian spesifikasi",
        "Demo bisnis GrahaNusa Properti & Karya — studio properti + konstruksi untuk hunian, ruko, renovasi, dan interior",
      ],
      en: [
        "Six mock listings: Arunika Residence, Ruko Nusa Avenue, Kavling Bukit Asri, Villa Sagara, Cendana Home Renovation, and Senopati Apartment Interior",
        "Four categories: Move-In Ready Homes, Land & Plots, Home Construction & Renovation, and Commercial & Interior",
        "Active filters for property types, location (Greater Jakarta Area), price range, and status (available, pre-order, limited)",
        "Comprehensive unit specs: land/building size, bedroom count, nearby facilities, and target buyer profiles",
        "Visual galleries showcasing exteriors, interiors, floor plans, and before/after views with mock labels",
        "Five property-niche FAQs covering site visits, price adjustments, design consulting, and specification options",
        "GrahaNusa Properti & Karya demo brand—a construction and property studio for homes, shophouses, and renovations",
      ],
    },
    userFlow: {
      id: [
        "Buka website dari link iklan, brosur, atau chat sales",
        "Baca hero dan featured listing — pahami proyek yang ditawarkan",
        "Filter listing berdasarkan tipe, lokasi, atau status ketersediaan",
        "Buka detail unit dan baca spesifikasi lengkap beserta kisaran harga",
        "Lihat galeri visual untuk membayangkan kondisi proyek sebelum survei",
        "Isi form inquiry survei lokasi atau hubungi WhatsApp dengan konteks unit",
      ],
      en: [
        "Buyer visits the website via digital ads, links in chat, or social media bios",
        "Reads the hero and featured listings to understand the types of property and services offered",
        "Filters the listings by property type, location, price, or availability status",
        "Opens the unit detail page to check building specs, pricing, and nearby facilities",
        "Views the visual gallery to evaluate the property's design and condition",
        "Submits a site-visit inquiry form or contacts the sales agent directly via WhatsApp",
      ],
    },
    screens: [
      {
        title: { id: "Hero & Featured Listing", en: "Hero & Featured Unit" },
        description: {
          id: "Hero GrahaNusa Properti & Karya dengan tagline, trust badges, featured Arunika Residence, dan CTA Jadwalkan Survei — calon pembeli paham jenis proyek dalam beberapa detik.",
          en: "GrahaNusa hero section displaying trust badges, a featured listing for Arunika Residence, and a 'Schedule Visit' CTA.",
        },
      },
      {
        title: { id: "Listing & Filter", en: "Listings & Filters" },
        description: {
          id: "Grid 6 listing dengan filter tipe, lokasi, dan status — setiap card menampilkan kategori, kisaran harga, luas, dan highlight agar perbandingan unit lebih mudah.",
          en: "A grid of six listings with interactive filters, displaying pricing, dimensions, and status badges for easy comparison.",
        },
      },
      {
        title: { id: "Detail & Spesifikasi", en: "Unit Detail & Specs" },
        description: {
          id: "Halaman detail Arunika Residence: kisaran harga, spec grid, fasilitas sekitar, disclaimer harga, dan CTA survei + WhatsApp — informasi konsisten sebelum kunjungan lapangan.",
          en: "Arunika Residence detail page featuring property specifications, price range, nearby amenities, and direct visit booking CTAs.",
        },
      },
      {
        title: { id: "Galeri Visual", en: "Visual Galleries" },
        description: {
          id: "Galeri terstruktur per proyek — fasad, interior, taman, before/after renovasi — dengan label contoh agar ekspektasi calon pembeli tetap realistis.",
          en: "Structured galleries showing exteriors, interiors, and before/after renovations, clearly labeled with simulation markers.",
        },
      },
      {
        title: { id: "Inquiry Survei Lokasi", en: "Site Visit Inquiry" },
        description: {
          id: "Form survei 7 field (nama, WhatsApp, unit pilihan, kebutuhan, jadwal, catatan) plus CTA WhatsApp — inquiry masuk dengan konteks listing untuk follow-up sales.",
          en: "A seven-field site-visit booking form capturing contact details, unit interest, and preferred dates for organized sales follow-up.",
        },
      },
    ],
  },
  {
    id: "natura-skin-clinic",
    slug: "natura-skin-clinic",
    title: {
      id: "Landing Page Klinik Kecantikan & Wellness",
      en: "Beauty Clinic & Wellness Landing Page",
    },
    category: "clinic",
    categoryLabel: { id: "Klinik", en: "Clinic" },
    niche: {
      id: "Klinik kecantikan, dental, wellness center, dan perawatan kulit",
      en: "Beauty clinics, dental practices, wellness centers, and skincare treatments",
    },
    summary: {
      id: "Landing page statis responsif untuk Natura Skin Clinic — brand kecantikan, dental, dan wellness. Split hero layout, 3 layanan unggulan, dan CTA booking yang terarah.",
      en: "A responsive static landing page for Natura Skin Clinic — beauty, dental, and wellness brand. Split hero layout, three highlight services, and targeted booking CTA.",
    },
    businessProblem: {
      id: "Klinik kecantikan kecil dan menengah sering hanya mengandalkan Instagram dan WhatsApp. Calon pasien sulit memahami layanan utama, jadwal tidak jelas, dan booking hanya lewat chat manual.",
      en: "Small to mid-size beauty clinics rely mostly on Instagram and WhatsApp. Prospects struggle to understand core services, schedules are unclear, and booking only happens through manual chat.",
    },
    solution: {
      id: "Landing page statis yang menghadirkan hero trust-focused, 3 layanan unggulan dengan deskripsi singkat, dan CTA booking WhatsApp yang langsung mengarah ke admin klinik.",
      en: "A static landing page featuring a trust-focused hero, three highlight services with concise descriptions, and a WhatsApp booking CTA that directs straight to the clinic admin.",
    },
    businessValue: {
      id: [
        "Klinik terlihat lebih profesional saat dibagikan dari Google Maps atau iklan",
        "Layanan utama tersampaikan dalam hitungan detik tanpa scroll panjang",
        "Calon pasien bisa langsung booking lewat WhatsApp dari landing page",
      ],
      en: [
        "Clinic looks more professional when shared from Google Maps or ads",
        "Core services are communicated within seconds without long scrolling",
        "Prospects can book directly via WhatsApp from the landing page",
      ],
    },
    features: {
      id: [
        "Hero split layout dengan tagline dan CTA konsultasi",
        "3 kartu layanan unggulan — kulit, dental, wellness",
        "Closes section dengan CTA WhatsApp yang langsung mengarah ke admin",
        "Layout responsif untuk mobile, tablet, dan desktop",
      ],
      en: [
        "Split hero layout with tagline and consultation CTA",
        "Three highlight service cards — skin, dental, wellness",
        "Closing section with WhatsApp CTA directing to clinic admin",
        "Responsive layout for mobile, tablet, and desktop",
      ],
    },
    tags: {
      id: ["Klinik", "Kecantikan", "WhatsApp CTA", "Landing Page"],
      en: ["Clinic", "Beauty", "WhatsApp CTA", "Landing Page"],
    },
    thumbnail: "/images/portfolio/natura-skin-clinic.webp",
    demoPath: "/demo/natura-skin-clinic",
    caseStudyPath: "/portfolio/natura-skin-clinic",
    mockDataHighlights: {
      id: [
        "Brand: Natura Skin Clinic — Skin · Dental · Wellness",
        "3 layanan: Konsultasi kulit, Dental care, Wellness ritual",
        "Hero CTA: Jadwalkan konsultasi",
        "Metric band: 8 layanan · 7 hari · 1 pendekatan",
        "Closing: Mulai konsultasi singkat",
      ],
      en: [
        "Brand: Natura Skin Clinic — Skin · Dental · Wellness",
        "Three services: Skin consultation, Dental care, Wellness ritual",
        "Hero CTA: Schedule a consultation",
        "Metric band: 8 services · 7 days · 1 approach",
        "Closing: Start a quick consultation",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi landing page dari Google Maps, iklan, atau Instagram",
        "Baca hero — pahami 3 layanan utama klinik",
        "Scroll ke layanan — pilih layanan yang relevan",
        "Klik CTA WhatsApp — langsung terhubung ke admin",
      ],
      en: [
        "Visit the landing page from Google Maps, ads, or Instagram",
        "Read the hero — understand the clinic's three core services",
        "Scroll to services — pick the relevant treatment",
        "Tap the WhatsApp CTA — connect directly with the admin",
      ],
    },
    screens: [
      {
        title: { id: "Hero Split Layout", en: "Split Hero Layout" },
        description: {
          id: "Tagline perawatan yang tenang, CTA konsultasi, dan visual gradient abstrak — calon pasien paham positioning dalam hitungan detik.",
          en: "Calm care tagline, consultation CTA, and abstract gradient visual — prospects grasp the positioning in seconds.",
        },
      },
      {
        title: { id: "Layanan Unggulan", en: "Highlight Services" },
        description: {
          id: "3 kartu layanan: kulit, dental, wellness — masing-masing dengan deskripsi singkat dan CTA navigasi.",
          en: "Three service cards: skin, dental, wellness — each with a brief description and navigation CTA.",
        },
      },
      {
        title: { id: "Closing CTA", en: "Closing CTA" },
        description: {
          id: "Section closing dengan CTA WhatsApp untuk konsultasi singkat — transisi langsung ke chat admin.",
          en: "Closing section with WhatsApp CTA for a quick consultation — seamless transition to admin chat.",
        },
      },
    ],
  },
  {
    id: "nusa-grove-residences",
    slug: "nusa-grove-residences",
    title: {
      id: "Landing Page Perumahan Premium",
      en: "Premium Residences Landing Page",
    },
    category: "property",
    categoryLabel: { id: "Properti", en: "Property" },
    niche: {
      id: "Perumahan, properti premium, residence, apartemen, dan villa",
      en: "Residences, premium property, apartments, and villa developments",
    },
    summary: {
      id: "Landing page properti premium untuk Nusa Grove Residences — hero dark, 4 metrik kuat, fitur visual tipe unit, dan CTA private viewing untuk developer properti.",
      en: "A premium property landing page for Nusa Grove Residences — dark hero, four key metrics, visual unit-type features, and a private viewing CTA for property developers.",
    },
    businessProblem: {
      id: "Developer properti kecil sering kesulitan menampilkan unit properti dengan cara yang menarik dan terstruktur. Calon pembeli harus datang ke site atau bertanya via chat untuk info dasar.",
      en: "Small property developers struggle to present their units in an attractive, structured way. Buyers must visit the site or ask via chat for basic information.",
    },
    solution: {
      id: "Landing page statis dengan hero premium, metrik proyek yang kuat, fitur visual tipe unit, dan CTA private viewing — langsung mengarah ke sales team.",
      en: "A static landing page with a premium hero, strong project metrics, visual unit-type features, and a private viewing CTA — directing prospects straight to the sales team.",
    },
    businessValue: {
      id: [
        "Unit properti terlihat lebih profesional dan menarik di share link dan iklan",
        "4 metrik kuat membangun trust dalam hitungan detik",
        "Private viewing CTA memfasilitasi kunjungan langsung ke site",
      ],
      en: [
        "Property units look more professional and attractive in share links and ads",
        "Four strong metrics build trust within seconds",
        "Private viewing CTA facilitates direct site visits",
      ],
    },
    features: {
      id: [
        "Hero dark premium dengan positioning properti",
        "4 metrik proyek: luas, kamar, jarak, keamanan",
        "3 fitur visual tipe unit dengan deskripsi",
        "CTA private viewing yang mengarah ke WhatsApp sales",
      ],
      en: [
        "Dark premium hero with property positioning",
        "Four project metrics: size, rooms, distance, security",
        "Three visual unit-type features with descriptions",
        "Private viewing CTA directing to WhatsApp sales",
      ],
    },
    tags: {
      id: ["Properti", "Developer", "Residences", "Landing Page"],
      en: ["Property", "Developer", "Residences", "Landing Page"],
    },
    thumbnail: "/images/portfolio/nusa-grove-residences.webp",
    demoPath: "/demo/nusa-grove-residences",
    caseStudyPath: "/portfolio/nusa-grove-residences",
    mockDataHighlights: {
      id: [
        "Brand: Nusa Grove Residences · Jatinangor",
        "4 metrik: 120–180 m² · 3–4 BR · 8 menit · 24/7",
        "3 fitur: The courtyard · Warm materials · Open light",
        "CTA: Private viewing",
        "Tagline: Rumah yang memberi ruang untuk hidup lebih utuh",
      ],
      en: [
        "Brand: Nusa Grove Residences · Jatinangor",
        "Four metrics: 120–180 m² · 3–4 BR · 8 min · 24/7",
        "Three features: The courtyard · Warm materials · Open light",
        "CTA: Private viewing",
        "Tagline: A home that gives space for fuller living",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari iklan, Google Maps, atau link chat sales",
        "Baca hero — pahami positioning properti premium",
        "Scroll metrik — lihat angka kuat yang membangun trust",
        "Lihat fitur tipe unit — bayangkan kondisi hunian",
        "Klik CTA private viewing — terhubung ke WhatsApp sales",
      ],
      en: [
        "Visit from ads, Google Maps, or a sales team's chat link",
        "Read the hero — understand the premium property positioning",
        "Scroll metrics — see the strong numbers that build trust",
        "View unit-type features — imagine the living space",
        "Tap the private viewing CTA — connect to WhatsApp sales",
      ],
    },
    screens: [
      {
        title: { id: "Hero Dark", en: "Dark Hero" },
        description: {
          id: "Hero dengan tema gelap, positioning residence premium, dan CTA private viewing — langsung menunjukkan kelas properti.",
          en: "Dark-themed hero with premium residence positioning and a private viewing CTA — immediately signals property class.",
        },
      },
      {
        title: { id: "Metrik Proyek", en: "Project Metrics" },
        description: {
          id: "4 angka utama: luas bangunan, jumlah kamar, jarak ke akses, dan keamanan 24/7.",
          en: "Four key numbers: building size, bedroom count, access distance, and 24/7 security.",
        },
      },
      {
        title: { id: "Fitur Tipe Unit", en: "Unit-Type Features" },
        description: {
          id: "3 fitur visual dengan deskripsi — courtyard, material hangat, dan bukaan cahaya.",
          en: "Three visual features with descriptions — courtyard, warm materials, and natural light openings.",
        },
      },
    ],
  },
  {
    id: "kelaspintar-ai",
    slug: "kelaspintar-ai",
    title: {
      id: "Landing Page Webinar & Kelas Online",
      en: "Webinar & Online Class Landing Page",
    },
    category: "education",
    categoryLabel: { id: "Edukasi", en: "Education" },
    niche: {
      id: "Webinar, kelas online, workshop, bootcamp, dan pelatihan digital",
      en: "Webinars, online classes, workshops, bootcamps, and digital training",
    },
    summary: {
      id: "Landing page edukasi untuk KelasPintar AI — webinar interaktif AI untuk pemula. Hero browser card, 3 agenda sesi, ticker audiens, dan CTA pendaftaran.",
      en: "An education landing page for KelasPintar AI — an interactive webinar on AI for beginners. Browser-card hero, three-session agenda, audience ticker, and registration CTA.",
    },
    businessProblem: {
      id: "Promosi webinar sering hanya poster dan caption Instagram. Calon peserta tidak tahu manfaat sesi, tidak ada form pendaftaran, dan admin harus menjawab pertanyaan berulang.",
      en: "Webinar promotions are often just Instagram posters and captions. Prospects don't know the session benefits, there's no registration form, and admins answer repetitive questions.",
    },
    solution: {
      id: "Landing page webinar dengan browser card interaktif sebagai hero, 3 agenda sesi dengan durasi, ticker target audiens, dan CTA pendaftaran yang langsung mengarah ke formulir.",
      en: "A webinar landing page with an interactive browser-card hero, three-session agenda with durations, an audience ticker, and a registration CTA leading directly to the form.",
    },
    businessValue: {
      id: [
        "Satu link promosi untuk iklan, bio Instagram, dan broadcast",
        "Browser card interaktif meningkatkan engagement di hero",
        "Ticker audiens menunjukkan siapa yang harus hadir",
        "Agenda 3 sesi memberikan kejelasan manfaat acara",
      ],
      en: [
        "One promotion link for ads, Instagram bio, and broadcasts",
        "Interactive browser card increases hero engagement",
        "Audience ticker shows who should attend",
        "Three-session agenda provides clear event benefits",
      ],
    },
    features: {
      id: [
        "Hero dengan browser card interaktif dan status LIVE",
        "Ticker target audiens: UMKM owner, freelancer, admin, mentor",
        "3 agenda sesi dengan durasi masing-masing",
        "CTA: Daftar kelas gratis — kuota interaktif terbatas",
      ],
      en: [
        "Hero with interactive browser card and LIVE status",
        "Audience ticker: UMKM owner, freelancer, admin, mentor",
        "Three-session agenda with individual durations",
        "CTA: Register free — limited interactive seats",
      ],
    },
    tags: {
      id: ["Webinar", "Edukasi", "Workshop", "Lead Capture"],
      en: ["Webinar", "Education", "Workshop", "Lead Capture"],
    },
    thumbnail: "/images/portfolio/kelaspintar-ai.webp",
    demoPath: "/demo/kelaspintar-ai",
    caseStudyPath: "/portfolio/kelaspintar-ai",
    mockDataHighlights: {
      id: [
        "Brand: KelasPintar AI — Webinar & Workshop",
        "3 sesi: Kenali tugas AI · Susun prompt · Bangun workflow",
        "Target audiens: UMKM owner, freelancer, admin, mentor, mahasiswa",
        "CTA: Amankan kursi saya — kuota interaktif untuk 100 peserta",
        "Browser card menunjukkan 1,248 joined",
      ],
      en: [
        "Brand: KelasPintar AI — Webinar & Workshop",
        "Three sessions: Know AI tasks · Build prompts · Create workflow",
        "Target audience: UMKM owners, freelancers, admins, mentors, students",
        "CTA: Secure my seat — interactive quota for 100 participants",
        "Browser card shows 1,248 joined",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari iklan, link komunitas, atau Instagram",
        "Baca hero — pahami acara AI gratis untuk pemula",
        "Lihat ticker audiens — resonansi dengan profil diri sendiri",
        "Scroll ke agenda — lihat 3 sesi dengan durasi",
        "Klik CTA daftar — isi formulir pendaftaran",
      ],
      en: [
        "Visit from ads, community links, or Instagram",
        "Read the hero — understand the free AI event for beginners",
        "See the audience ticker — relate with your own profile",
        "Scroll to the agenda — see three sessions with durations",
        "Tap the register CTA — fill in the registration form",
      ],
    },
    screens: [
      {
        title: { id: "Hero Browser Card", en: "Browser Card Hero" },
        description: {
          id: "Browser card interaktif dengan status LIVE, jumlah joined, dan headline — menarik perhatian segera.",
          en: "Interactive browser card with LIVE status, join count, and headline — captures attention immediately.",
        },
      },
      {
        title: { id: "Ticker Audiens", en: "Audience Ticker" },
        description: {
          id: "Ticker berjalan: UMKM owner · freelancer · admin · mentor — menunjukkan siapa yang harus hadir.",
          en: "Scrolling ticker: UMKM owner · freelancer · admin · mentor — shows who should attend.",
        },
      },
      {
        title: { id: "Agenda 3 Sesi", en: "Three-Session Agenda" },
        description: {
          id: "3 sesi dengan deskripsi dan durasi: Kenali tugas AI, Susun prompt, Bangun workflow.",
          en: "Three sessions with descriptions and durations: Know AI tasks, Build prompts, Create workflow.",
        },
      },
    ],
  },
  {
    id: "leadloop-crm",
    slug: "leadloop-crm",
    title: {
      id: "Landing Page SaaS CRM untuk Tim Sales",
      en: "SaaS CRM Landing Page for Sales Teams",
    },
    category: "saas",
    categoryLabel: { id: "SaaS", en: "SaaS" },
    niche: {
      id: "SaaS, CRM, tools produktivitas, automasi, dan B2B software",
      en: "SaaS, CRM, productivity tools, automation, and B2B software",
    },
    summary: {
      id: "Landing page produk SaaS untuk LeadLoop CRM — hero produk, 3 fitur unggulan, fitur interaktif, dan CTA free trial. Cocok untuk tools dan produk digital B2B.",
      en: "A product landing page for LeadLoop CRM — product hero, three key features, interactive feature showcase, and free trial CTA. Built for digital B2B tools and products.",
    },
    businessProblem: {
      id: "Produk SaaS dan CRM sering kali sulit dijelaskan dalam satu halaman. Calon pengguna tidak tahu fitur utama, tidak yakin dengan free trial, dan membutuhkan demo sebelum komit.",
      en: "SaaS and CRM products are often hard to explain on a single page. Prospects don't know the key features, are unsure about free trials, and need a demo before committing.",
    },
    solution: {
      id: "Landing page produk dengan hero produk yang kuat, 3 fitur unggulan dengan ikon, fitur interaktif yang menunjukkan cara kerja, dan CTA free trial yang jelas.",
      en: "A product landing page with a strong product hero, three key features with icons, interactive features showing how it works, and a clear free trial CTA.",
    },
    businessValue: {
      id: [
        "Produk terlihat lebih profesional dan terpercaya di market",
        "3 fitur unggulan langsung menjawab pertanyaan calon pengguna",
        "Fitur interaktif meningkatkan engagement dan pemahaman",
        "Free trial CTA mengurangi barrier untuk mencoba produk",
      ],
      en: [
        "Product looks more professional and trustworthy in the market",
        "Three key features directly answer prospects' questions",
        "Interactive features increase engagement and understanding",
        "Free trial CTA reduces the barrier to trying the product",
      ],
    },
    features: {
      id: [
        "Hero produk dengan headline fitur utama",
        "3 kartu fitur unggulan dengan deskripsi",
        "Fitur interaktif — demonstrasi cara kerja produk",
        "CTA free trial yang clear dan mudah diakses",
      ],
      en: [
        "Product hero with key feature headline",
        "Three feature cards with descriptions",
        "Interactive feature — product workflow demonstration",
        "Clear and accessible free trial CTA",
      ],
    },
    tags: {
      id: ["SaaS", "CRM", "B2B", "Product Landing"],
      en: ["SaaS", "CRM", "B2B", "Product Landing"],
    },
    thumbnail: "/images/portfolio/leadloop-crm.webp",
    demoPath: "/demo/leadloop-crm",
    caseStudyPath: "/portfolio/leadloop-crm",
    mockDataHighlights: {
      id: [
        "Brand: LeadLoop CRM — Kelola lead dari banyak channel",
        "3 fitur unggulan: Lead tracking, Pipeline kanban, Follow-up otomatis",
        "CTA: Mulai free trial 14 hari",
        "Target: Tim sales UMKM dan startup",
        "Hero: LeadLoop — Lead management yang tidak ribet",
      ],
      en: [
        "Brand: LeadLoop CRM — Manage leads from many channels",
        "Three key features: Lead tracking, Kanban pipeline, Automatic follow-up",
        "CTA: Start 14-day free trial",
        "Target: UMKM and startup sales teams",
        "Hero: LeadLoop — Lead management, simplified",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari iklan, rekomendasi, atau pencarian tools CRM",
        "Baca hero — pahami nilai utama produk",
        "Scroll ke 3 fitur unggulan — lihat cara kerja",
        "Lihat fitur interaktif — bayangkan diimplementasikan",
        "Klik CTA free trial — mulai menggunakan produk",
      ],
      en: [
        "Visit from ads, recommendations, or CRM tool searches",
        "Read the hero — understand the product's core value",
        "Scroll to three key features — see how it works",
        "View interactive features — imagine implementation",
        "Tap the free trial CTA — start using the product",
      ],
    },
    screens: [
      {
        title: { id: "Hero Produk", en: "Product Hero" },
        description: {
          id: "Hero dengan headline produk dan CTA free trial — langsung menyampaikan nilai utama LeadLoop.",
          en: "Hero with product headline and free trial CTA — immediately communicates LeadLoop's core value.",
        },
      },
      {
        title: { id: "3 Fitur Unggulan", en: "Three Key Features" },
        description: {
          id: "Kartu fitur: Lead tracking, Pipeline kanban, Follow-up otomatis — setiap fitur dengan deskripsi singkat.",
          en: "Feature cards: Lead tracking, Kanban pipeline, Automatic follow-up — each with a brief description.",
        },
      },
      {
        title: { id: "Fitur Interaktif", en: "Interactive Features" },
        description: {
          id: "Demonstrasi cara kerja produk — calon pengguna bisa membayangkan workflow sebelum mencoba.",
          en: "Product workflow demonstration — prospects can imagine the workflow before trying.",
        },
      },
    ],
  },
  {
    id: "banyu-villa",
    slug: "banyu-villa",
    title: {
      id: "Landing Page Villa Butik Premium",
      en: "Premium Boutique Villa Landing Page",
    },
    category: "hospitality",
    categoryLabel: { id: "Hospitality", en: "Hospitality" },
    niche: {
      id: "Villa, hotel boutique, resort, homestay, dan properti liburan",
      en: "Villas, boutique hotels, resorts, homestays, and vacation properties",
    },
    summary: {
      id: "Landing page hospitality untuk Banyu Boutique Villa — villa tropis premium dengan hero natural, fitur kamar, galeri atmosfer, dan CTA booking.",
      en: "A hospitality landing page for Banyu Boutique Villa — a premium tropical villa with natural hero, room features, atmospheric gallery, and booking CTA.",
    },
    businessProblem: {
      id: "Villa kecil dan homestay sering kesulitan menampilkan pengalaman menginap yang menarik. Calon tamu tidak tahu fasilitas, suasana, dan cara booking. Informasi tersebar di Instagram.",
      en: "Small villas and homestays struggle to showcase the stay experience. Prospects don't know the facilities, atmosphere, or how to book. Information is scattered on Instagram.",
    },
    solution: {
      id: "Landing page villa dengan hero natural, fitur kamar yang menonjolkan suasana, galeri atmosfer, dan CTA booking yang langsung mengarah ke admin.",
      en: "A villa landing page with a natural hero, room features highlighting atmosphere, an atmospheric gallery, and a booking CTA directing straight to the admin.",
    },
    businessValue: {
      id: [
        "Villa terlihat lebih premium dan profesional di link booking",
        "Suasana dan fasilitas tersampaikan dalam visual yang menarik",
        "Booking CTA langsung mengarah ke admin, mempersingkat proses",
      ],
      en: [
        "Villa looks more premium and professional in booking links",
        "Atmosphere and facilities are conveyed through attractive visuals",
        "Booking CTA directs straight to admin, streamlining the process",
      ],
    },
    features: {
      id: [
        "Hero natural dengan atmosfer villa tropis",
        "Fitur kamar: desain alami, teras, dan privasi",
        "Galeri atmosfer: cahaya, material, dan taman",
        "CTA booking langsung ke WhatsApp admin",
      ],
      en: [
        "Natural hero with tropical villa atmosphere",
        "Room features: natural design, terrace, and privacy",
        "Atmospheric gallery: light, materials, and garden",
        "Booking CTA directing to WhatsApp admin",
      ],
    },
    tags: {
      id: ["Hospitality", "Villa", "Booking", "Landing Page"],
      en: ["Hospitality", "Villa", "Booking", "Landing Page"],
    },
    thumbnail: "/images/portfolio/banyu-villa.webp",
    demoPath: "/demo/banyu-villa",
    caseStudyPath: "/portfolio/banyu-villa",
    mockDataHighlights: {
      id: [
        "Brand: Banyu Boutique Villa",
        "Fitur kamar: desain alami, teras privat, lingkungan tenang",
        "CTA: Book now",
        "Tagline: Villa yang terasa seperti rumah kedua",
        "Galeri atmosfer: cahaya, material, taman tropis",
      ],
      en: [
        "Brand: Banyu Boutique Villa",
        "Room features: natural design, private terrace, quiet surroundings",
        "CTA: Book now",
        "Tagline: A villa that feels like a second home",
        "Atmospheric gallery: light, materials, tropical garden",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari booking platform, link travel, atau Instagram",
        "Baca hero — rasakan suasana villa tropis",
        "Lihat fitur kamar — bayangkan pengalaman menginap",
        "Lihat galeri atmosfer — bayangkan suasana",
        "Klik CTA booking — hubungi admin via WhatsApp",
      ],
      en: [
        "Visit from booking platforms, travel links, or Instagram",
        "Read the hero — feel the tropical villa atmosphere",
        "View room features — imagine the stay experience",
        "View atmospheric gallery — picture the ambiance",
        "Tap the booking CTA — contact admin via WhatsApp",
      ],
    },
    screens: [
      {
        title: { id: "Hero Natural", en: "Natural Hero" },
        description: {
          id: "Hero dengan atmosfer villa tropis dan CTA booking — langsung menunjukkan pengalaman menginap.",
          en: "Hero with tropical villa atmosphere and booking CTA — immediately shows the stay experience.",
        },
      },
      {
        title: { id: "Fitur Kamar", en: "Room Features" },
        description: {
          id: "Fitur kamar yang menonjolkan desain alami, teras privat, dan lingkungan tenang.",
          en: "Room features highlighting natural design, private terrace, and quiet surroundings.",
        },
      },
      {
        title: { id: "Galeri Atmosfer", en: "Atmospheric Gallery" },
        description: {
          id: "Galeri: cahaya, material alami, taman tropis — calon tamu membayangkan suasana sebelum booking.",
          en: "Gallery: light, natural materials, tropical garden — guests envision the ambiance before booking.",
        },
      },
    ],
  },
  {
    id: "ruangtumbuh-interior",
    slug: "ruangtumbuh-interior",
    title: {
      id: "Landing Page Studio Interior & Renovasi",
      en: "Interior Design & Renovation Studio Landing Page",
    },
    category: "interior",
    categoryLabel: { id: "Interior", en: "Interior" },
    niche: {
      id: "Studio interior, desain rumah, renovasi, arsitek, dan kontraktor interior",
      en: "Interior design studios, home design, renovation, architects, and interior contractors",
    },
    summary: {
      id: "Landing page untuk RuangTumbuh Interior — studio desain interior dengan 3 layanan utama, portofolio proyek, tim kreatif, dan CTA konsultasi desain.",
      en: "A landing page for RuangTumbuh Interior — an interior design studio with three core services, project portfolio, creative team, and design consultation CTA.",
    },
    businessProblem: {
      id: "Studio interior dan desainer rumah sering kesulitan menunjukkan hasil kerja secara online. Calon klien sulit memahami gaya desain, layanan yang tersedia, dan cara memulai proyek.",
      en: "Interior studios and home designers struggle to showcase their work online. Prospects find it hard to understand the design style, available services, and how to start a project.",
    },
    solution: {
      id: "Landing page studio interior dengan 3 layanan utama (desain, renovasi, konsultasi), portofolio proyek visual, profil tim kreatif, dan CTA konsultasi langsung.",
      en: "An interior studio landing page with three core services (design, renovation, consultation), visual project portfolio, creative team profile, and direct consultation CTA.",
    },
    businessValue: {
      id: [
        "Portofolio proyek menunjukkan gaya desain studio secara visual",
        "3 layanan utama memperjelas apa yang ditawarkan studio",
        "Profil tim membangun trust dengan calon klien",
        "CTA konsultasi mempersingkat jalur dari kunjungan ke proyek",
      ],
      en: [
        "Project portfolio visually showcases the studio's design style",
        "Three core services clarify what the studio offers",
        "Team profiles build trust with prospective clients",
        "Consultation CTA shortens the path from visit to project",
      ],
    },
    features: {
      id: [
        "3 layanan: desain interior, renovasi, konsultasi",
        "Portofolio proyek dengan visual yang menarik",
        "Profil tim kreatif dengan spesialisasi",
        "CTA konsultasi langsung mengarah ke WhatsApp",
      ],
      en: [
        "Three services: interior design, renovation, consultation",
        "Project portfolio with attractive visuals",
        "Creative team profile with specializations",
        "Consultation CTA directing to WhatsApp",
      ],
    },
    tags: {
      id: ["Interior", "Desain", "Renovasi", "Landing Page"],
      en: ["Interior", "Design", "Renovation", "Landing Page"],
    },
    thumbnail: "/images/portfolio/ruangtumbuh-interior.webp",
    demoPath: "/demo/ruangtumbuh-interior",
    caseStudyPath: "/portfolio/ruangtumbuh-interior",
    mockDataHighlights: {
      id: [
        "Brand: RuangTumbuh Interior",
        "3 layanan: Desain interior, Renovasi, Konsultasi",
        "Portofolio proyek dengan visual visualisasi",
        "Tim kreatif: desainer interior, arsitek, project manager",
        "CTA: Konsultasi desain gratis",
      ],
      en: [
        "Brand: RuangTumbuh Interior",
        "Three services: Interior design, Renovation, Consultation",
        "Project portfolio with visual visualizations",
        "Creative team: interior designers, architects, project managers",
        "CTA: Free design consultation",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari pencarian Google, referensi, atau Instagram",
        "Baca hero — pahami studio desain interior",
        "Lihat 3 layanan utama — pilih layanan yang relevan",
        "Lihat portofolio — nilai gaya desain studio",
        "Klik CTA konsultasi — hubungi studio via WhatsApp",
      ],
      en: [
        "Visit from Google search, referrals, or Instagram",
        "Read the hero — understand the interior design studio",
        "View three core services — pick the relevant service",
        "View portfolio — evaluate the studio's design style",
        "Tap the consultation CTA — contact the studio via WhatsApp",
      ],
    },
    screens: [
      {
        title: { id: "3 Layanan Utama", en: "Three Core Services" },
        description: {
          id: "3 kartu layanan: desain interior, renovasi, konsultasi — memperjelas apa yang ditawarkan studio.",
          en: "Three service cards: interior design, renovation, consultation — clarifying what the studio offers.",
        },
      },
      {
        title: { id: "Portofolio Proyek", en: "Project Portfolio" },
        description: {
          id: "Visual portofolio proyek — gaya desain dan hasil kerja studio.",
          en: "Visual project portfolio — showcasing the studio's design style and work.",
        },
      },
      {
        title: { id: "Tim Kreatif", en: "Creative Team" },
        description: {
          id: "Profil tim: desainer interior, arsitek, project manager — membangun trust.",
          en: "Team profiles: interior designers, architects, project managers — building trust.",
        },
      },
    ],
  },
  {
    id: "lunaria-wedding",
    slug: "lunaria-wedding",
    title: {
      id: "Landing Page Wedding Organizer",
      en: "Wedding Organizer Landing Page",
    },
    category: "wedding",
    categoryLabel: { id: "Wedding", en: "Wedding" },
    niche: {
      id: "Wedding organizer, wedding planner, rias pengantin, dan vendor pernikahan",
      en: "Wedding organizers, wedding planners, bridal makeup, and wedding vendors",
    },
    summary: {
      id: "Landing page wedding organizer untuk Lunaria Wedding — tema elegant soft, galeri konsep pernikahan, paket layanan, dan CTA booking konsultasi.",
      en: "A wedding organizer landing page for Lunaria Wedding — elegant soft theme, wedding concept gallery, service packages, and consultation booking CTA.",
    },
    businessProblem: {
      id: "Wedding organizer dan vendor pernikahan sering kesulitan menampilkan portfolio acara mereka secara menarik. Calon pengantin tidak tahu paket layanan, harga, dan cara memulai perencanaan.",
      en: "Wedding organizers and vendors struggle to showcase their event portfolio attractively. Couples don't know the service packages, pricing, or how to start planning.",
    },
    solution: {
      id: "Landing page wedding organizer dengan tema elegant soft, galeri konsep pernikahan visual, paket layanan dengan deskripsi, dan CTA booking konsultasi langsung.",
      en: "A wedding organizer landing page with an elegant soft theme, visual wedding concept gallery, service packages with descriptions, and a direct consultation booking CTA.",
    },
    businessValue: {
      id: [
        "Galeri konsep menunjukkan gaya dan kualitas wedding organizer",
        "Paket layanan memperjelas opsi yang tersedia untuk calon pengantin",
        "Booking konsultasi CTA mempersingkat jalur dari kunjungan ke jadwal",
        "Tema elegant soft membangun first impression yang tepat untuk brand wedding",
      ],
      en: [
        "Concept gallery showcases the wedding organizer's style and quality",
        "Service packages clarify available options for prospective couples",
        "Consultation booking CTA shortens the path from visit to schedule",
        "Elegant soft theme builds the right first impression for a wedding brand",
      ],
    },
    features: {
      id: [
        "Tema elegant soft yang konsisten untuk brand wedding",
        "Galeri konsep pernikahan dengan visual menarik",
        "Paket layanan dengan deskripsi singkat",
        "CTA booking konsultasi langsung mengarah ke WhatsApp",
      ],
      en: [
        "Consistent elegant soft theme for a wedding brand",
        "Wedding concept gallery with attractive visuals",
        "Service packages with brief descriptions",
        "Consultation booking CTA directing to WhatsApp",
      ],
    },
    tags: {
      id: ["Wedding", "Pernikahan", "Event", "Landing Page"],
      en: ["Wedding", "Events", "Landing Page", "Booking"],
    },
    thumbnail: "/images/portfolio/lunaria-wedding.webp",
    demoPath: "/demo/lunaria-wedding",
    caseStudyPath: "/portfolio/lunaria-wedding",
    mockDataHighlights: {
      id: [
        "Brand: Lunaria Wedding",
        "Tema: elegant soft — warna pastel, tipografi elegan",
        "Galeri konsep: pernikahan outdoor, indoor, dan intimate",
        "Paket: Basic, Premium, VIP",
        "CTA: Booking konsultasi",
      ],
      en: [
        "Brand: Lunaria Wedding",
        "Theme: elegant soft — pastel colors, elegant typography",
        "Concept gallery: outdoor, indoor, and intimate weddings",
        "Packages: Basic, Premium, VIP",
        "CTA: Book a consultation",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari referensi, Instagram, atau wedding portal",
        "Baca hero — rasakan tema elegant soft brand wedding",
        "Lihat galeri konsep — bayangkan pernikahan sendiri",
        "Lihat paket layanan — pilih opsi yang sesuai",
        "Klik CTA konsultasi — jadwalkan pertemuan dengan wedding organizer",
      ],
      en: [
        "Visit from referrals, Instagram, or wedding portals",
        "Read the hero — feel the elegant soft wedding brand theme",
        "View concept gallery — envision your own wedding",
        "View service packages — choose the right option",
        "Tap the consultation CTA — schedule a meeting with the wedding organizer",
      ],
    },
    screens: [
      {
        title: { id: "Hero Elegant", en: "Elegant Hero" },
        description: {
          id: "Hero dengan tema elegant soft, tagline pernikahan, dan CTA konsultasi — langsung membangun suasana wedding.",
          en: "Hero with elegant soft theme, wedding tagline, and consultation CTA — immediately sets the wedding mood.",
        },
      },
      {
        title: { id: "Galeri Konsep", en: "Concept Gallery" },
        description: {
          id: "Galeri visual konsep pernikahan — outdoor, indoor, dan intimate — calon pengantin terinspirasi.",
          en: "Visual gallery of wedding concepts — outdoor, indoor, and intimate — inspiring prospective couples.",
        },
      },
      {
        title: { id: "Paket Layanan", en: "Service Packages" },
        description: {
          id: "3 paket: Basic, Premium, VIP — dengan deskripsi layanan masing-masing.",
          en: "Three packages: Basic, Premium, VIP — each with service descriptions.",
        },
      },
    ],
  },
  {
    id: "satria-print",
    slug: "satria-print",
    title: {
      id: "Landing Page Jasa Printing B2B",
      en: "B2B Printing Service Landing Page",
    },
    category: "b2b",
    categoryLabel: { id: "B2B", en: "B2B" },
    niche: {
      id: "Percetakan, printing, manufaktur, produksi, dan jasa cetak B2B",
      en: "Printing services, manufacturing, production, and B2B printing solutions",
    },
    summary: {
      id: "Landing page B2B untuk Satria Print — jasa percetakan dan printing. Hero industri, layanan cetak, kapasitas produksi, dan CTA request quote.",
      en: "A B2B landing page for Satria Print — printing and manufacturing services. Industrial hero, print services, production capacity, and request-a-quote CTA.",
    },
    businessProblem: {
      id: "Bisnis percetakan B2B sering hanya mengandalkan website statis atau brosur. Calon klien tidak tahu kapasitas produksi, jenis layanan cetak, dan cara request quote secara efisien.",
      en: "B2B printing businesses often rely only on static websites or brochures. Prospects don't know production capacity, print service types, or how to request a quote efficiently.",
    },
    solution: {
      id: "Landing page B2B dengan hero industri, layanan cetak yang jelas, kapasitas produksi, dan CTA request quote yang mengarah ke WhatsApp atau form.",
      en: "A B2B landing page with industrial hero, clear print services, production capacity, and a request-a-quote CTA directing to WhatsApp or form.",
    },
    businessValue: {
      id: [
        "Hero industri membangun trust dan profesionalitas B2B",
        "Layanan cetak memperjelas jenis percetakan yang tersedia",
        "Kapasitas produksi memberikan kejelasan pada calon klien",
        "Request quote CTA mempersingkat jalur dari kunjungan ke penawaran",
      ],
      en: [
        "Industrial hero builds B2B trust and professionalism",
        "Print services clarify the types of printing available",
        "Production capacity gives prospects clear expectations",
        "Request quote CTA shortens the path from visit to quote",
      ],
    },
    features: {
      id: [
        "Hero industri dengan headline B2B",
        "Layanan cetak: digital, offset, large format, packaging",
        "Kapasitas produksi: mesin, output per hari",
        "CTA request quote langsung mengarah ke WhatsApp",
      ],
      en: [
        "Industrial hero with B2B headline",
        "Print services: digital, offset, large format, packaging",
        "Production capacity: machines, daily output",
        "Request quote CTA directing to WhatsApp",
      ],
    },
    tags: {
      id: ["B2B", "Printing", "Manufaktur", "Landing Page"],
      en: ["B2B", "Printing", "Manufacturing", "Landing Page"],
    },
    thumbnail: "/images/portfolio/satria-print.webp",
    demoPath: "/demo/satria-print",
    caseStudyPath: "/portfolio/satria-print",
    mockDataHighlights: {
      id: [
        "Brand: Satria Print",
        "Layanan: Digital printing, Offset, Large format, Packaging",
        "Kapasitas: High-speed digital + offset machines",
        "CTA: Request a quote",
        "Hero: Satria Print — Printing yang tepat waktu, tepat spek",
      ],
      en: [
        "Brand: Satria Print",
        "Services: Digital printing, Offset, Large format, Packaging",
        "Capacity: High-speed digital + offset machines",
        "CTA: Request a quote",
        "Hero: Satria Print — Printing that's on time and on spec",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari pencarian Google, iklan B2B, atau rekomendasi",
        "Baca hero — pahami layanan printing B2B",
        "Lihat layanan cetak — pilih jenis yang dibutuhkan",
        "Lihat kapasitas produksi — pastikan kebutuhan bisa dipenuhi",
        "Klik CTA request quote — kirim permintaan penawaran via WhatsApp",
      ],
      en: [
        "Visit from Google search, B2B ads, or referrals",
        "Read the hero — understand the B2B printing services",
        "View print services — pick the type needed",
        "View production capacity — ensure requirements can be met",
        "Tap the request quote CTA — send quote request via WhatsApp",
      ],
    },
    screens: [
      {
        title: { id: "Hero Industri", en: "Industrial Hero" },
        description: {
          id: "Hero dengan headline B2B, positioning printing tepat waktu, dan CTA request quote.",
          en: "Hero with B2B headline, on-time printing positioning, and request quote CTA.",
        },
      },
      {
        title: { id: "Layanan Cetak", en: "Print Services" },
        description: {
          id: "4 jenis layanan: digital, offset, large format, packaging — memperjelas opsi cetak.",
          en: "Four service types: digital, offset, large format, packaging — clarifying printing options.",
        },
      },
      {
        title: { id: "Kapasitas Produksi", en: "Production Capacity" },
        description: {
          id: "Informasi kapasitas mesin dan output per hari — memberikan kejelasan pada calon klien.",
          en: "Machine capacity and daily output information — providing clarity for prospects.",
        },
      },
    ],
  },
  {
    id: "kopi-pagi",
    slug: "kopi-pagi",
    title: {
      id: "Landing Page Coffee Shop & F&B",
      en: "Coffee Shop & F&B Landing Page",
    },
    category: "fnb",
    categoryLabel: { id: "F&B", en: "F&B" },
    niche: {
      id: "Coffee shop, kafe, restoran, warung kopi, dan UMKM F&B",
      en: "Coffee shops, cafes, restaurants, and F&B businesses",
    },
    summary: {
      id: "Landing page untuk Kopi Pagi — kafe kekinian dengan menu andalan, penawaran spesial, cerita brand, dan CTA order atau delivery.",
      en: "A landing page for Kopi Pagi — a trendy café with featured menu, special offers, brand story, and order/delivery CTA.",
    },
    businessProblem: {
      id: "Coffee shop dan UMKM F&B sering hanya mengandalkan Instagram dan GrabFood. Tidak ada link resmi untuk menu, penawaran spesial, dan cerita brand dalam satu tempat.",
      en: "Coffee shops and F&B businesses rely mostly on Instagram and GrabFood. There's no official link for menu, special offers, and brand story in one place.",
    },
    solution: {
      id: "Landing page kafe dengan menu andalan, penawaran spesial, cerita brand, dan CTA order atau delivery yang langsung mengarah ke platform atau WhatsApp.",
      en: "A café landing page with featured menu, special offers, brand story, and order/delivery CTA directing to platform or WhatsApp.",
    },
    businessValue: {
      id: [
        "Satu link resmi untuk menu dan penawaran — bisa dibagikan di bio dan iklan",
        "Menu andalan membangun first impression yang menarik",
        "Penawaran spesial mendorong repeat order",
        "Cerita brand membangun loyalitas pelanggan",
      ],
      en: [
        "One official link for menu and offers — shareable in bios and ads",
        "Featured menu builds an attractive first impression",
        "Special offers drive repeat orders",
        "Brand story builds customer loyalty",
      ],
    },
    features: {
      id: [
        "Menu andalan dengan foto dan harga",
        "Penawaran spesial: promo dan bundle",
        "Cerita brand: visi dan values kafe",
        "CTA order atau delivery langsung mengarah ke platform/WhatsApp",
      ],
      en: [
        "Featured menu with photos and prices",
        "Special offers: promos and bundles",
        "Brand story: café vision and values",
        "Order/delivery CTA directing to platform/WhatsApp",
      ],
    },
    tags: {
      id: ["F&B", "Coffee Shop", "Kafe", "Landing Page"],
      en: ["F&B", "Coffee Shop", "Café", "Landing Page"],
    },
    thumbnail: "/images/portfolio/kopi-pagi.webp",
    demoPath: "/demo/kopi-pagi",
    caseStudyPath: "/portfolio/kopi-pagi",
    mockDataHighlights: {
      id: [
        "Brand: Kopi Pagi",
        "Menu andalan: Kopi Pagi Special, Es Kopi Susu, Match Latte",
        "Penawaran: Promo pagi 06.00–08.00 · Bundle kopi + croissant",
        "CTA: Order sekarang atau Delivery",
        "Tagline: Kopi yang dibuat dengan sabar",
      ],
      en: [
        "Brand: Kopi Pagi",
        "Featured menu: Kopi Pagi Special, Iced Kopi Susu, Matcha Latte",
        "Offers: Morning promo 06:00–08:00 · Coffee + croissant bundle",
        "CTA: Order now or Delivery",
        "Tagline: Coffee made with patience",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari Instagram, GrabFood, atau WhatsApp blast",
        "Baca hero — pahami brand kafe kekinian",
        "Lihat menu andalan — pilih minuman yang menarik",
        "Lihat penawaran spesial — manfaatkan promo",
        "Klik CTA order — langsung ke platform atau WhatsApp",
      ],
      en: [
        "Visit from Instagram, GrabFood, or WhatsApp blast",
        "Read the hero — understand the trendy café brand",
        "View featured menu — pick an attractive drink",
        "View special offers — take advantage of promos",
        "Tap the order CTA — go directly to platform or WhatsApp",
      ],
    },
    screens: [
      {
        title: { id: "Hero Brand", en: "Brand Hero" },
        description: {
          id: "Hero dengan tagline dan suasana kafe — langsung membangun first impression brand.",
          en: "Hero with tagline and café atmosphere — immediately building brand first impression.",
        },
      },
      {
        title: { id: "Menu Andalan", en: "Featured Menu" },
        description: {
          id: "Menu andalan dengan foto, nama, dan harga — memudahkan pelanggan memilih.",
          en: "Featured menu with photos, names, and prices — making it easy for customers to choose.",
        },
      },
      {
        title: { id: "Penawaran Spesial", en: "Special Offers" },
        description: {
          id: "Penawaran spesial: promo pagi dan bundle — mendorong pelanggan untuk order.",
          en: "Special offers: morning promo and bundles — encouraging customers to order.",
        },
      },
    ],
  },
  {
    id: "mitra-legal",
    slug: "mitra-legal",
    title: {
      id: "Landing Page Firma Hukum Profesional",
      en: "Professional Law Firm Landing Page",
    },
    category: "legal",
    categoryLabel: { id: "Legal", en: "Legal" },
    niche: {
      id: "Firma hukum, konsultan hukum, notaris, advokat, dan layanan legal bisnis",
      en: "Law firms, legal consultants, notaries, attorneys, and business legal services",
    },
    summary: {
      id: "Landing page untuk Mitra Legal — firma hukum profesional dengan layanan hukum, profil tim advokat, studi kasus, dan CTA konsultasi hukum.",
      en: "A landing page for Mitra Legal — a professional law firm with legal services, attorney team profiles, case studies, and legal consultation CTA.",
    },
    businessProblem: {
      id: "Firma hukum dan konsultan legal sering kesulitan menunjukkan spesialisasi dan pengalaman mereka secara online. Calon klien tidak tahu layanan apa yang tersedia, siapa timnya, dan bagaimana memulai konsultasi.",
      en: "Law firms and legal consultants struggle to showcase their specialization and experience online. Prospects don't know what services are available, who the team is, or how to start a consultation.",
    },
    solution: {
      id: "Landing page firma hukum dengan layanan hukum yang jelas, profil tim advokat, studi kasus untuk membangun trust, dan CTA konsultasi hukum langsung.",
      en: "A law firm landing page with clear legal services, attorney team profiles, case studies for trust building, and a direct legal consultation CTA.",
    },
    businessValue: {
      id: [
        "Layanan hukum memperjelas spesialisasi firma",
        "Profil tim membangun trust dan kredibilitas",
        "Studi kasus menunjukkan pengalaman dan hasil",
        "CTA konsultasi mempersingkat jalur dari kunjungan ke engagement",
      ],
      en: [
        "Legal services clarify the firm's specialization",
        "Team profiles build trust and credibility",
        "Case studies demonstrate experience and results",
        "Consultation CTA shortens the path from visit to engagement",
      ],
    },
    features: {
      id: [
        "Layanan hukum: korporasi, perdata, pidana, dan bisnis",
        "Profil tim advokat dengan spesialisasi",
        "Studi kasus: kasus yang pernah ditangani",
        "CTA konsultasi hukum langsung mengarah ke WhatsApp",
      ],
      en: [
        "Legal services: corporate, civil, criminal, and business",
        "Attorney team profiles with specializations",
        "Case studies: previously handled cases",
        "Legal consultation CTA directing to WhatsApp",
      ],
    },
    tags: {
      id: ["Legal", "Firma Hukum", "Konsultan", "Landing Page"],
      en: ["Legal", "Law Firm", "Consultant", "Landing Page"],
    },
    thumbnail: "/images/portfolio/mitra-legal.webp",
    demoPath: "/demo/mitra-legal",
    caseStudyPath: "/portfolio/mitra-legal",
    mockDataHighlights: {
      id: [
        "Brand: Mitra Legal",
        "Layanan: Hukum korporasi, Perdata, Pidana, Bisnis",
        "Tim: Senior partner, Associate, Paralegal",
        "Studi kasus: Sengketa kontrak, Due diligence, Litigasi",
        "CTA: Konsultasi hukum",
      ],
      en: [
        "Brand: Mitra Legal",
        "Services: Corporate law, Civil, Criminal, Business",
        "Team: Senior partner, Associate, Paralegal",
        "Case studies: Contract disputes, Due diligence, Litigation",
        "CTA: Legal consultation",
      ],
    },
    userFlow: {
      id: [
        "Kunjungi dari pencarian Google, referensi, atau iklan",
        "Baca hero — pahami spesialisasi firma hukum",
        "Lihat layanan hukum — pilih layanan yang relevan",
        "Lihat profil tim — membangun trust dengan advokat",
        "Klik CTA konsultasi — jadwalkan pertemuan via WhatsApp",
      ],
      en: [
        "Visit from Google search, referrals, or ads",
        "Read the hero — understand the law firm's specialization",
        "View legal services — pick the relevant service",
        "View team profiles — build trust with the attorneys",
        "Tap the consultation CTA — schedule a meeting via WhatsApp",
      ],
    },
    screens: [
      {
        title: { id: "Hero Profesional", en: "Professional Hero" },
        description: {
          id: "Hero dengan headline firma hukum dan CTA konsultasi — langsung membangun trust profesional.",
          en: "Hero with law firm headline and consultation CTA — immediately building professional trust.",
        },
      },
      {
        title: { id: "Layanan Hukum", en: "Legal Services" },
        description: {
          id: "4 layanan: korporasi, perdata, pidana, bisnis — memperjelas spesialisasi firma.",
          en: "Four services: corporate, civil, criminal, business — clarifying the firm's specialization.",
        },
      },
      {
        title: { id: "Profil Tim", en: "Team Profiles" },
        description: {
          id: "Profil senior partner dan associate — membangun trust dengan pengalaman dan kredibilitas.",
          en: "Senior partner and associate profiles — building trust through experience and credibility.",
        },
      },
    ],
  },
  {
    id: "littlestar",
    slug: "littlestar",
    title: {
      id: "Website Multi-Cabang Little Star Child Development Center",
      en: "Multi-Location Website for Little Star Child Development Center",
    },
    category: "clinic",
    categoryLabel: { id: "Tumbuh Kembang Anak", en: "Child Development" },
    niche: {
      id: "Pusat tumbuh kembang anak, terapi wicara, okupasi, sensori integrasi, psikologi anak, dan klinik multi-cabang",
      en: "Child development centers, speech therapy, occupational therapy, sensory integration, and multi-branch pediatric clinics",
    },
    summary: {
      id: "Prototipe website multi-cabang untuk Little Star — arsitektur rute 6 cabang, alur skrining awal orang tua, routing WhatsApp cabang otomatis, dan positioning klinis berbasis bukti.",
      en: "A multi-location website prototype for Little Star — 6-branch routing architecture, parent screening intake flow, automated branch WhatsApp routing, and evidence-led clinical positioning.",
    },
    businessProblem: {
      id: "Pusat tumbuh kembang dengan banyak cabang sering menghadapi inquiry orang tua yang bingung menentukan layanan yang tepat, salah memilih cabang, atau terhambat antrean asesmen manual via chat yang tidak terstruktur.",
      en: "Multi-branch developmental centers often struggle with parents unsure which therapy is needed, contacting the wrong location, or hitting bottlenecks in unorganized chat-based intake.",
    },
    solution: {
      id: "Website publik dengan arsitektur 6 cabang independen, katalog layanan terperinci (terapi wicara, okupasi, sensori integrasi), asesmen mandiri orang tua, dan routing WhatsApp presisi ke cabang terdekat.",
      en: "A public multi-location platform with 6 independent branch directories, detailed service catalog (speech, occupational, sensory therapy), parent self-screening, and precise geo-routed WhatsApp routing.",
    },
    businessValue: {
      id: [
        "Orang tua memahami layanan dan tahapan terapi sebelum datang ke klinik",
        "Routing WhatsApp otomatis mengarahkan inquiry ke admin cabang yang tepat",
        "Katalog layanan klinis transparan tanpa klaim medis berlebihan",
        "Arsitektur multi-cabang siap scale dari 6 cabang ke puluhan lokasi",
        "Struktur konten ramah SEO lokal per wilayah operasional",
      ],
      en: [
        "Parents understand therapy stages and modalities before visiting",
        "Automated routing delivers inquiries directly to the correct branch desk",
        "Evidence-led clinical catalog without medical overclaims",
        "Multi-location architecture built to scale from 6 to dozens of branches",
        "Local SEO structure optimized for each operating area",
      ],
    },
    features: {
      id: [
        "Arsitektur rute mandiri untuk 6 cabang (Bandung, Jakarta, dan sekitarnya)",
        "Katalog layanan klinis: terapi wicara, okupasi, sensori integrasi, psikologi",
        "Alur skrining mandiri orang tua berbasis milestone usia anak",
        "Routing WhatsApp cabang otomatis dengan prefill pesan kontekstual",
        "Profil terapis dan fasilitas klinik per cabang",
        "FAQ klinis transparan seputar proses asesmen dan estimasi sesi",
      ],
      en: [
        "Independent routing architecture across 6 operating branches",
        "Clinical service catalog: speech, occupational, sensory therapy, psychology",
        "Age-milestone self-screening intake flow for parents",
        "Automated branch-specific WhatsApp routing with prefilled context",
        "Therapist profiles and clinic facility tours per location",
        "Clinical FAQ addressing assessment process and session expectations",
      ],
    },
    tags: {
      id: ["Multi-Cabang", "Klinik Anak", "WhatsApp Routing", "Astro", "React Islands"],
      en: ["Multi-Location", "Pediatric Clinic", "WhatsApp Routing", "Astro", "React Islands"],
    },
    thumbnail: "/images/portfolio/littlestar.webp",
    demoPath: "/demo/littlestar",
    caseStudyPath: "/portfolio/littlestar",
    mockDataHighlights: {
      id: [
        "6 cabang operasional aktif: Bandung, Cimahi, Buahbatu, BSD, Bintaro, Bekasi",
        "4 pilar terapi klinis: Wicara, Okupasi, Sensori Integrasi, Fisioterapi Pediatrik",
        "Alur skrining 3 langkah berbasis rentang usia anak (1–3 thn, 4–6 thn, 7+ thn)",
        "Integrasi routing WhatsApp cabang mandiri",
        "Stack: Astro 5, React Islands, TypeScript, Cloudflare Workers",
      ],
      en: [
        "6 active branch directories: Bandung, Cimahi, Buahbatu, BSD, Bintaro, Bekasi",
        "4 core clinical pillars: Speech, Occupational, Sensory, Pediatric Physio",
        "3-step parent intake flow by child age band (1–3y, 4–6y, 7y+)",
        "Branch-specific WhatsApp routing engine",
        "Stack: Astro 5, React Islands, TypeScript, Cloudflare Workers",
      ],
    },
    userFlow: {
      id: [
        "Orang tua membuka website dari rujukan dokter anak, iklan, atau Google Maps",
        "Pilih cabang terdekat atau telusuri layanan yang sesuai kekhawatiran tumbuh kembang",
        "Pelajari modalitas terapi, profil terapis, dan fasilitas cabang",
        "Gunakan panduan skrining usia untuk memahami kebutuhan asesmen",
        "Klik Hubungi Cabang — WhatsApp admin cabang terbuka dengan konteks lengkap",
      ],
      en: [
        "Parents visit the site from pediatrician referral, ads, or Google Maps",
        "Select the nearest branch or browse therapies matching developmental concerns",
        "Review therapy modalities, therapist credentials, and facility photos",
        "Use the age-milestone guide to identify appropriate assessment steps",
        "Click Contact Branch — opens the specific branch WhatsApp with full context",
      ],
    },
    screens: [
      {
        title: { id: "Beranda Multi-Cabang", en: "Multi-Location Homepage" },
        description: {
          id: "Hero dengan selector cabang, value proposition klinis, dan akses cepat ke layanan terapi.",
          en: "Hero with branch selector, clinical value proposition, and quick therapy access.",
        },
      },
      {
        title: { id: "Katalog Layanan Klinis", en: "Clinical Service Catalog" },
        description: {
          id: "Penjelasan terstruktur terapi wicara, okupasi, dan sensori integrasi berbasis milestone anak.",
          en: "Structured breakdown of speech, occupational, and sensory therapies by child milestone.",
        },
      },
      {
        title: { id: "Direktori & Routing Cabang", en: "Branch Directory & Routing" },
        description: {
          id: "Halaman khusus per cabang dengan jadwal, tim terapis, peta lokasi, dan tombol WhatsApp cabang.",
          en: "Dedicated branch pages with schedules, therapist team, map, and branch WhatsApp link.",
        },
      },
    ],
  },
  {
    id: "lakoku",
    slug: "lakoku",
    title: {
      id: "Lakoku — Platform Interactive Fiction & Novel Pilihan",
      en: "Lakoku — Interactive Fiction & Choice-Driven Novel Engine",
    },
    category: "custom-app",
    categoryLabel: { id: "Aplikasi Web / SaaS", en: "Web App / SaaS" },
    niche: {
      id: "Platform cerita interaktif, game naratif web, novel digital bercabang, dan penerbitan interaktif",
      en: "Interactive fiction platforms, web narrative games, branching digital novels, and interactive publishing",
    },
    summary: {
      id: "Aplikasi web novel interaktif di mana pilihan pembaca menentukan alur cerita — engine state bercabang, auto-save progress, mode baca mobile-first, dan ekosistem kreator.",
      en: "A choice-driven web novel application where reader decisions shape the story — branching state engine, auto-save progression, mobile-first reader, and creator ecosystem.",
    },
    businessProblem: {
      id: "Platform novel digital konvensional bersifat linier dan pasif. Pembaca modern menginginkan keterlibatan interaktif, sementara kreator cerita bercabang kesulitan mengelola variabel state tanpa coding yang rumit.",
      en: "Conventional digital novel platforms are strictly linear and passive. Modern readers crave interactive agency, while branching-narrative writers struggle with state tracking without complex coding.",
    },
    solution: {
      id: "Aplikasi web Next.js dengan engine cerita berbasis graph, pelacakan state variabel keputusan, reader mobile responsif bebas distraksi, dan arsitektur database Supabase.",
      en: "A Next.js web app powered by a graph-based story engine, decision variable state tracking, distraction-free mobile reader, and Supabase database architecture.",
    },
    businessValue: {
      id: [
        "Retensi pembaca lebih tinggi berkat mekanik pilihan dan ending bercabang",
        "Reader mobile-first nyaman dibaca berjam-jam tanpa lagging",
        "State tersimpan otomatis per pembaca di local storage dan database",
        "Format cerita interaktif membuka monetisasi per episode / rute",
        "Engine naratif modular yang bisa diadaptasi untuk gamifikasi bisnis",
      ],
      en: [
        "Higher reader retention driven by choice mechanics and multiple endings",
        "Mobile-first reader optimized for long reading sessions without lag",
        "State automatically persists per reader via local storage and database sync",
        "Branching format creates granular monetization per route/episode",
        "Modular narrative engine adaptable for corporate training gamification",
      ],
    },
    features: {
      id: [
        "Engine pohon keputusan naratif dengan visualisasi graph cabang",
        "Reader interaktif mobile-first: pilihan rute, inventory item, status",
        "Auto-save progres membaca dan histori keputusan pembaca",
        "Katalog cerita dengan filter genre, estimasi durasi, dan jumlah ending",
        "Sistem checkpoint untuk eksplorasi rute cerita alternatif",
        "Dashboard kreator untuk menyusun alur cerita bercabang",
      ],
      en: [
        "Branching decision tree engine with story graph visualization",
        "Mobile-first reader: choice prompts, inventory items, character status",
        "Auto-saving reading progress and historical decision logging",
        "Story catalog filterable by genre, read duration, and ending count",
        "Checkpoint mechanic allowing exploration of alternate story branches",
        "Creator dashboard to write and map out branching narratives",
      ],
    },
    tags: {
      id: ["Web App", "Next.js", "Interactive Fiction", "Supabase", "Gamifikasi"],
      en: ["Web App", "Next.js", "Interactive Fiction", "Supabase", "Gamification"],
    },
    thumbnail: "/images/portfolio/lakoku.webp",
    demoPath: "/demo/lakoku",
    caseStudyPath: "/portfolio/lakoku",
    mockDataHighlights: {
      id: [
        "Engine branching naratif dengan 3+ ending per judul cerita",
        "Pelacakan state variabel: relasi karakter, inventory, dan poin keputusan",
        "Reader responsif dengan custom typography, font sizing, dan night mode",
        "Stack: Next.js 16, TypeScript, Supabase Postgres, Tailwind CSS",
      ],
      en: [
        "Branching narrative engine with 3+ unique endings per story title",
        "Variable state tracking: character affinity, inventory, decision points",
        "Responsive reader with custom typography, sizing, and dark mode",
        "Stack: Next.js 16, TypeScript, Supabase Postgres, Tailwind CSS",
      ],
    },
    userFlow: {
      id: [
        "Pembaca menjelajahi katalog cerita interaktif berdasarkan genre",
        "Mulai membaca episode pertama pada reader mobile-first yang bersih",
        "Menemui titik keputusan dan memilih aksi karakter",
        "Engine memperbarui state cerita dan membuka cabang rute berikutnya",
        "Mencapai salah satu ending atau kembali ke checkpoint untuk mencoba rute lain",
      ],
      en: [
        "Readers browse the interactive story catalog by genre",
        "Start reading the opening chapter in a clean mobile-first reader",
        "Encounter decision crossroads and choose character actions",
        "The engine calculates state changes and transitions to the next branch",
        "Reach one of multiple endings or revert to checkpoints for alternate paths",
      ],
    },
    screens: [
      {
        title: { id: "Katalog Cerita Interaktif", en: "Interactive Story Catalog" },
        description: {
          id: "Tampilan kartu cerita dengan visual cover, genre, estimasi durasi, dan indikator jumlah rute/ending.",
          en: "Story cards showcasing custom covers, genres, read times, and branch/ending counters.",
        },
      },
      {
        title: { id: "Reader & Pilihan Bercabang", en: "Branching Choice Reader" },
        description: {
          id: "Tampilan baca imersif dengan prompt keputusan di akhir bagian yang memengaruhi alur cerita.",
          en: "Immersive reader layout featuring actionable decision prompts at narrative crossroads.",
        },
      },
      {
        title: { id: "Visualisasi Graph Cabang", en: "Branching Graph Map" },
        description: {
          id: "Peta rute cerita yang menunjukkan percabangan alur dan checkpoint yang sudah terbuka.",
          en: "Visual story flowchart showing unlocked story routes and discoverable endings.",
        },
      },
    ],
  },
  {
    id: "promotor-class",
    slug: "promotor-class",
    title: {
      id: "PromotorClass — Client Education OS & Funnel Edukator",
      en: "PromotorClass — Client Education OS & Creator Funnel",
    },
    category: "saas",
    categoryLabel: { id: "Platform Edukasi", en: "Education Platform" },
    niche: {
      id: "Praktisi STIFIn, konsultan parenting, career coach, trainer korporat, dan edukator profesional",
      en: "Assessment practitioners, parenting consultants, career coaches, corporate trainers, and educators",
    },
    summary: {
      id: "Platform Client Education OS yang mengubah materi edukasi menjadi lead magnet terarah, onboarding klien privat, dan funnel follow-up otomatis via WhatsApp.",
      en: "A Client Education OS turning educational material into structured lead magnets, private onboarding portals, and automated WhatsApp conversion funnels.",
    },
    businessProblem: {
      id: "Edukator profesional dan konsultan sering kehilangan prospek setelah workshop karena materi tercecer di PDF/video umum, tanpa pelacakan progres belajar yang memicu aksi lanjutan tim sales.",
      en: "Professional educators and consultants frequently lose post-workshop prospects because materials live scattered across static PDFs/videos without behavioral learning triggers for sales follow-up.",
    },
    solution: {
      id: "Platform edukasi micro-learning terintegrasi dengan trigger follow-up WhatsApp berbasis sinyal belajar peserta (penyelesaian modul, refleksi materi, sinyal minat konsultasi).",
      en: "A micro-learning delivery platform tightly integrated with WhatsApp triggers fired by learner behavioral signals (module completion, reflection submissions, upsell intent).",
    },
    businessValue: {
      id: [
        "Materi workshop terdistribusi rapi di portal klien yang profesional",
        "Trigger follow-up WhatsApp aktif otomatis saat peserta menyelesaikan modul kunci",
        "Tingkat penyelesaian materi lebih tinggi berkat format micro-learning",
        "Landing page edukator siap pakai dengan sistem registrasi WhatsApp-first",
        "Arsitektur serverless di Cloudflare dengan biaya operasional sangat efisien",
      ],
      en: [
        "Workshop materials neatly structured in branded private client portals",
        "Automated WhatsApp follow-up triggers fire when key modules complete",
        "Higher completion rates driven by mobile-optimized micro-learning",
        "Ready-to-deploy educator landing pages with WhatsApp-first onboarding",
        "Serverless Cloudflare deployment keeping infrastructure costs near zero",
      ],
    },
    features: {
      id: [
        "Landing page edukator dengan registrasi instan tanpa password (WhatsApp-first)",
        "Portal belajar micro-learning: video ringkas, lembar refleksi, checklist",
        "Sinyal perilaku belajar yang memicu notifikasi WhatsApp ke tim konsultan",
        "Dashboard progres peserta per sesi workshop atau program asesmen",
        "Portal privat terenkripsi per klien korporat atau parenting",
        "Arsitektur serverless global dengan OpenNext di Cloudflare Workers",
      ],
      en: [
        "Educator landing pages with instant WhatsApp-first passwordless registration",
        "Micro-learning portal: bite-sized video, reflection prompts, action checklists",
        "Behavioral learning signals triggering automated WhatsApp consultant alerts",
        "Learner progression dashboard broken down by workshop cohort",
        "Private branded portals for corporate or parenting cohorts",
        "Global serverless architecture deployed via OpenNext on Cloudflare Workers",
      ],
    },
    tags: {
      id: ["SaaS", "Next.js", "Cloudflare Workers", "Education OS", "WhatsApp Funnel"],
      en: ["SaaS", "Next.js", "Cloudflare Workers", "Education OS", "WhatsApp Funnel"],
    },
    thumbnail: "/images/portfolio/promotor-class.webp",
    demoPath: "/demo/promotor-class",
    caseStudyPath: "/portfolio/promotor-class",
    mockDataHighlights: {
      id: [
        "Monorepo terintegrasi: PromotorClass Web, PromotorFlow Engine, Platform API",
        "Otentikasi magic-link & WhatsApp token tanpa friksi pendaftaran",
        "Player materi responsif mobile dengan progress auto-sync",
        "Deploy: OpenNext Cloudflare Workers, edge caching, latency <50ms",
      ],
      en: [
        "Integrated monorepo: PromotorClass Web, PromotorFlow Engine, Platform API",
        "Frictionless magic-link & WhatsApp token authentication",
        "Mobile-optimized lesson player with real-time progress syncing",
        "Deployed via OpenNext on Cloudflare Workers edge (<50ms latency)",
      ],
    },
    userFlow: {
      id: [
        "Peserta mendaftar lewat landing page edukator via nomor WhatsApp",
        "Menerima akses instan ke portal belajar privat di browser HP",
        "Menonton materi ringkas dan mengisi refleksi pemahaman",
        "Sistem mengirim sinyal kelulusan modul ke WhatsApp konsultan untuk follow-up",
        "Konsultan mengarahkan peserta ke program pendampingan lanjutan berbayar",
      ],
      en: [
        "Learners register through the educator landing page via WhatsApp number",
        "Receive instant access to their private learning space on mobile",
        "Watch bite-sized lessons and complete brief reflection prompts",
        "System sends milestone triggers to the consultant's WhatsApp for follow-up",
        "Consultant guides warm learners into premium coaching/assessment programs",
      ],
    },
    screens: [
      {
        title: { id: "Portal Belajar Klien", en: "Client Learning Portal" },
        description: {
          id: "Tampilan kelas mobile-first yang bersih dengan daftar modul, video player, dan lembar refleksi.",
          en: "Clean mobile-first lesson viewer displaying module checklist, video, and action inputs.",
        },
      },
      {
        title: { id: "Landing Page Program Edukasi", en: "Course Program Landing" },
        description: {
          id: "Halaman penawaran program dengan silabus, testimoni peserta, dan registrasi WhatsApp.",
          en: "Program sales page featuring syllabus outline, testimonials, and WhatsApp registration.",
        },
      },
      {
        title: { id: "Dashboard Sinyal Peserta", en: "Learner Intent Signals" },
        description: {
          id: "Dashboard konsultan untuk memantau progres belajar dan daftar peserta yang siap difollow-up.",
          en: "Consultant dashboard tracking learning completion and high-intent followup leads.",
        },
      },
    ],
  },
  {
    id: "zorro-rental",
    slug: "zorro-rental",
    title: {
      id: "Website Rental Mobil & Armada Zorro's Rental Cirebon",
      en: "Fleet Showcase & Booking Website for Zorro's Rental",
    },
    category: "company-profile",
    categoryLabel: { id: "Rental & Transportasi", en: "Car Rental & Fleet" },
    niche: {
      id: "Rental mobil lokal, sewa kendaraan wisata, drop-off bandara, car rental Cirebon, dan transportasi bisnis",
      en: "Local car rental services, tourist transportation, airport drop-offs, and commercial fleet rentals",
    },
    summary: {
      id: "Website showcase armada dan booking cepat untuk Zorro's Rental Cirebon — katalog unit transparan, paket lepas kunci / all-in supir, dan kalkulator booking langsung ke WhatsApp.",
      en: "Fleet showcase and fast booking website for Zorro's Rental Cirebon — transparent vehicle catalog, self-drive / with-driver packages, and WhatsApp booking flow.",
    },
    businessProblem: {
      id: "Bisnis rental mobil lokal sering mengandalkan chat WhatsApp tanpa katalog harga dan ketersediaan unit yang jelas, membuat admin lelah menjawab pertanyaan spesifikasi unit dan harga berulang kali.",
      en: "Local car rental operators rely heavily on manual chats without clear fleet catalogs or pricing tiers, forcing staff to repeatedly answer basic vehicle spec and rate inquiries.",
    },
    solution: {
      id: "Website katalog armada cepat dan mobile-first dengan daftar unit (Innova Reborn, Avanza, HiAce, Brio), rincian paket sewa, syarat rental transparan, dan form booking WhatsApp instan.",
      en: "A fast, mobile-first fleet showcase displaying vehicle tiers, rental package terms, transparent requirements, and an instant WhatsApp reservation flow.",
    },
    businessValue: {
      id: [
        "Calon penyewa langsung melihat foto asli unit, transmisi, dan kapasitas",
        "Paket sewa (lepas kunci vs +supir +BBM) jelas di awal",
        "Inquiry WhatsApp masuk dengan tanggal sewa dan pilihan unit yang sudah terisi",
        "Loading website secepat kilat dengan hosting Cloudflare Workers edge",
        "Membangun kredibilitas bisnis rental lokal terhadap wisatawan & tamu bisnis",
      ],
      en: [
        "Renters instantly inspect vehicle photos, transmission types, and seating capacity",
        "Clear pricing distinctions between self-drive and all-inclusive driver packages",
        "WhatsApp booking requests arrive pre-filled with selected car model and rental dates",
        "Lightning-fast load performance hosted on Cloudflare Workers edge",
        "Builds local brand authority for out-of-town tourists and corporate travelers",
      ],
    },
    features: {
      id: [
        "Katalog armada dengan filter transmisi (Matic/Manual) dan kapasitas penumpang",
        "Kartu unit dengan rincian tarif 12 jam, 24 jam, dan mingguan",
        "Form kalkulator booking dengan pilihan tanggal sewa dan kota tujuan",
        "Syarat sewa lepas kunci dan verifikasi identitas yang transparan",
        "Tombol WhatsApp darurat 24 jam & reservasi cepat",
        "Layout super ringan dioptimasi untuk jaringan internet mobile",
      ],
      en: [
        "Fleet catalog filterable by transmission (Auto/Manual) and passenger count",
        "Vehicle rate cards detailing 12-hour, 24-hour, and weekly rental options",
        "Booking intake form capturing rental dates, vehicle choice, and destination",
        "Transparent self-drive verification checklist and deposit terms",
        "24/7 roadside assistance WhatsApp prompt & express booking CTA",
        "Ultra-lightweight assets optimized for mobile connectivity",
      ],
    },
    tags: {
      id: ["Rental Mobil", "Katalog Armada", "Booking WhatsApp", "Cloudflare", "Lokal Cirebon"],
      en: ["Car Rental", "Fleet Catalog", "WhatsApp Booking", "Cloudflare", "Local Business"],
    },
    thumbnail: "/images/portfolio/zorro-rental.webp",
    demoPath: "/demo/zorro-rental",
    caseStudyPath: "/portfolio/zorro-rental",
    mockDataHighlights: {
      id: [
        "Armada terverifikasi: Innova Reborn, All New Avanza, Toyota HiAce, Honda Brio",
        "Area layanan: Cirebon, Kuningan, Majalengka, Indramayu (Ciayumajakuning)",
        "Paket: Lepas Kunci, Mobil + Supir, All In Wisata & Drop Bandara Kertajati",
        "Deploy: Cloudflare Workers edge static assets",
      ],
      en: [
        "Fleet models: Innova Reborn, All New Avanza, Toyota HiAce, Honda Brio",
        "Service area: Cirebon, Kuningan, Majalengka, Indramayu region",
        "Packages: Self-Drive, With Driver, Tour Package & Kertajati Airport Drop",
        "Deployed on Cloudflare Workers edge",
      ],
    },
    userFlow: {
      id: [
        "Wisatawan atau pebisnis membuka website mencari rental mobil di Cirebon",
        "Melihat katalog armada, ketersediaan transmisi, dan kisaran tarif",
        "Pilih jenis mobil dan paket (lepas kunci atau dengan supir)",
        "Baca syarat sewa dan ketentuan verifikasi dokumen",
        "Klik Booking via WhatsApp — admin menerima rincian tanggal dan unit pilihan",
      ],
      en: [
        "Travelers visit the site seeking reliable car rental in Cirebon",
        "Browse the vehicle fleet, transmission options, and daily rate tiers",
        "Select the preferred car model and package (self-drive or with driver)",
        "Review rental requirements and document verification terms",
        "Click WhatsApp Booking — admin receives pre-filled vehicle and date details",
      ],
    },
    screens: [
      {
        title: { id: "Showcase Armada Mobil", en: "Fleet Showcase" },
        description: {
          id: "Grid katalog mobil dengan foto unit, transmisi, kapasitas kursi, dan tarif sewa per hari.",
          en: "Vehicle fleet catalog cards showing photos, transmission, seating, and daily rental rates.",
        },
      },
      {
        title: { id: "Paket & Syarat Rental", en: "Packages & Terms" },
        description: {
          id: "Penjelasan paket lepas kunci, all-in supir, serta checklist dokumen syarat sewa.",
          en: "Breakdown of self-drive vs with-driver packages and required ID verification documents.",
        },
      },
      {
        title: { id: "Form Booking Cepat", en: "Quick Booking Flow" },
        description: {
          id: "Formulir input tanggal sewa dan pilihan armada yang otomatis menyusun pesan WhatsApp ke admin.",
          en: "Date and vehicle selection intake generating a structured WhatsApp reservation text.",
        },
      },
    ],
  },
  {
    id: "fwk-leather",
    slug: "fwk-leather",
    title: {
      id: "Website Brand & Manufaktur Kulit FWK Leather Bandung",
      en: "Brand & B2B Manufacturing Website for FWK Leather",
    },
    category: "company-profile",
    categoryLabel: { id: "Craft & Manufaktur", en: "Craft & Manufacturing" },
    niche: {
      id: "Brand kerajinan kulit asli, manufaktur tas & dompet kulit, maklon private-label, dan souvenir korporat B2B",
      en: "Genuine leather craft brands, bag & wallet manufacturing, private-label OEM, and corporate gifting",
    },
    summary: {
      id: "Website brand dan 3 jalur revenue untuk FWK Leather (Est. 2014, Bandung) — katalog retail kustom monogram, penawaran corporate merchandise (B2B), dan funnel maklon / private label.",
      en: "Brand and 3-channel revenue website for FWK Leather (Bandung, Est. 2014) — custom retail catalog with monogramming, corporate gifting RFQ, and private-label manufacturing funnel.",
    },
    businessProblem: {
      id: "Pengrajin kulit berkualitas tinggi sering terjebak hanya menjual satuan di marketplace dengan perang harga, padahal mereka memiliki kapasitas produksi maklon dan pesanan korporat bernilai tinggi.",
      en: "High-quality leather artisans often get trapped selling retail on marketplaces amidst price wars, despite having production capacity for lucrative B2B corporate orders and private-label manufacturing.",
    },
    solution: {
      id: "Website terstruktur dengan 3 funnel berbeda: katalog retail kustom nama, form RFQ merchandise kantor (B2B), dan portal pengembangan produk maklon / private-label untuk brand fashion.",
      en: "A structured platform operating 3 distinct revenue funnels: personalized retail catalog, corporate merchandise RFQ engine, and private-label product development portal for fashion brands.",
    },
    businessValue: {
      id: [
        "Membuka pintu inquiry B2B bernilai tinggi (souvenir kantor, seminar kit kulit)",
        "Funnel maklon private-label menarik brand fashion yang butuh partner produksi",
        "Katalog retail menyajikan storytelling material kulit asli dan teknik jahitan tangan",
        "Struktur inquiry B2B menyaring kebutuhan quantity, deadline, dan budget di awal",
        "Identitas brand craft premium yang berdiri kokoh di luar platform marketplace",
      ],
      en: [
        "Unlocks high-ticket B2B inquiry funnels (corporate souvenirs, executive gift sets)",
        "Private-label maklon funnel attracts fashion brands seeking reliable manufacturing",
        "Retail catalog highlights full-grain leather storytelling and hand-stitching craft",
        "B2B intake filters order volume, timeline, and budget specifications upfront",
        "Premium craft brand identity establishing independence from marketplace price wars",
      ],
    },
    features: {
      id: [
        "Storytelling keaslian material (Full Grain Pull-Up, Crazy Horse, Veg-Tan)",
        "Katalog produk retail: tas laptop, dompet, cardholder, clutch, custom monogram",
        "Formulir Request for Quotation (RFQ) khusus corporate merchandise & souvenir B2B",
        "Halaman Maklon / Private Label dengan alur sampling dan Minimum Order Quantity (MOQ)",
        "Galeri workshop dan proses produksi pengrajin lokal Bandung",
        "Kanal WhatsApp terdedikasi untuk tim B2B procurement dan retail customer",
      ],
      en: [
        "Material craftsmanship storytelling (Full Grain Pull-Up, Crazy Horse, Veg-Tan)",
        "Retail collection catalog: laptop bags, wallets, cardholders, custom monogramming",
        "Dedicated Request for Quotation (RFQ) engine for corporate B2B gifting",
        "Private Label (Maklon) development page detailing sampling stages and MOQ terms",
        "Artisan workshop gallery and manufacturing process showcase in Bandung",
        "Dedicated WhatsApp channels routing retail buyers and corporate procurement desks",
      ],
    },
    tags: {
      id: ["Craft Brand", "Manufaktur B2B", "Maklon Kulit", "RFQ Corporate", "Bandung"],
      en: ["Craft Brand", "B2B Manufacturing", "Private Label", "Corporate RFQ", "Leather Goods"],
    },
    thumbnail: "/images/portfolio/fwk-leather.webp",
    demoPath: "/demo/fwk-leather",
    caseStudyPath: "/portfolio/fwk-leather",
    mockDataHighlights: {
      id: [
        "Brand: FWK Leather — Bandung, Est. 2014, Authentic Leather Goods",
        "3 kanal pendapatan: Retail Custom, Corporate Gifting (B2B), Maklon Private Label",
        "Katalog material: Full-Grain Vegetable Tanned, Crazy Horse, Pull-Up Leather",
        "Deploy: Cloudflare Workers edge architecture",
      ],
      en: [
        "Brand: FWK Leather — Bandung, Est. 2014, Authentic Leather Goods",
        "3 revenue funnels: Custom Retail, Corporate B2B Gifting, Private-Label OEM",
        "Material selection: Full-Grain Veg-Tan, Crazy Horse, Pull-Up Leather",
        "Deployed on Cloudflare Workers edge architecture",
      ],
    },
    userFlow: {
      id: [
        "Pengunjung (retail / tim procurement / owner brand) membuka website",
        "Memilih jalur sesuai kebutuhan: belanja retail, souvenir kantor, atau maklon",
        "Mempelajari standar material kulit asli dan foto detail pengerjaan",
        "Mengisi form spesifikasi pesanan (quantity, kustomisasi logo, target deadline)",
        "Tersambung ke WhatsApp divisi yang tepat (Retail Customer Support atau Tim B2B)",
      ],
      en: [
        "Visitors (retail customers / procurement managers / brand owners) land on the platform",
        "Choose their desired funnel: retail shop, corporate gifting, or private label manufacturing",
        "Inspect genuine leather material standards and artisanal workshop craftsmanship",
        "Submit order specifications (quantities, embossed logo options, deadlines)",
        "Route directly to the appropriate WhatsApp desk (Retail Support or B2B Accounts)",
      ],
    },
    screens: [
      {
        title: { id: "Showcase Craft & Material", en: "Craft & Material Showcase" },
        description: {
          id: "Hero visual artisan dengan penekanan pada keaslian kulit asli dan detail jahitan tangan.",
          en: "Artisanal visual hero highlighting genuine leather authenticity and hand-stitched detailing.",
        },
      },
      {
        title: { id: "Koleksi Produk & Kustomisasi", en: "Product Collections" },
        description: {
          id: "Katalog barang kulit dengan opsi personalisasi grafir nama dan varian warna material.",
          en: "Leather goods catalog featuring monogram personalization options and material finishes.",
        },
      },
      {
        title: { id: "Portal B2B & Maklon", en: "Corporate RFQ & Private Label" },
        description: {
          id: "Halaman khusus tim procurement kantor dan brand fashion untuk memesan skala produksi.",
          en: "Dedicated intake portal for corporate procurement teams and fashion private-label orders.",
        },
      },
    ],
  },
  {
    id: "digicubes-sr12",
    slug: "digicubes-sr12",
    title: {
      id: "Kampus Digital — Digicubes Indonesia × Mitra SR12 KHALIFA",
      en: "Kampus Digital — Digicubes Indonesia × Mitra SR12 KHALIFA",
    },
    category: "saas",
    categoryLabel: {
      id: "Portal Kemitraan & LMS",
      en: "Partnership Portal & LMS",
    },
    niche: {
      id: "Inkubator bisnis, jaringan kemitraan distribusi FMCG/herbal syariah non-MLM, portal mitra, dan LMS",
      en: "Business incubators, non-MLM Sharia-compliant FMCG/herbal distribution networks, partner portals, and LMS",
    },
    summary: {
      id: "Platform produksi di sr12inkubatorbisnis.com (37 tabel PostgreSQL, 2 sequence, 3 proses PM2) yang menyatukan autentikasi ganda (Better Auth + challenge WhatsApp LOGIN/CONFIRM), 4 peran RBAC & 3 status akun, katalog +151 produk BPOM/Halal dengan step-down RO 5 jenjang (15%–50%), SR12 University LMS, serta worker Baileys WhatsApp & Telegram untuk settlement offline.",
      en: "Production platform at sr12inkubatorbisnis.com (37 PostgreSQL tables, 2 sequences, 3 PM2 processes) unifying dual auth (Better Auth + inbound WhatsApp LOGIN/CONFIRM), 4 RBAC roles & 3 account statuses, a +151 BPOM/Halal catalog with 5-tier step-down RO pricing (15%–50%), SR12 University LMS, and Baileys WhatsApp & Telegram offline settlement workers.",
    },
    businessProblem: {
      id: "Proses onboarding mitra sebelumnya tersebar di iklan Meta, chat WhatsApp manual, Google Drive, dan Zoom tanpa satu alur terstruktur. Calon mitra belum memahami skema akad non-MLM maupun syarat minimum Repeat Order (RO) tiap jenjang, sementara tim operasional menghadapi risiko kebocoran data KTP/KK, pembatasan peran staf yang belum ketat, atribusi referral yang tidak teraudit, dan pemrosesan order grosir offline tanpa histori status yang rapi.",
      en: "Partner onboarding previously fragmented across Meta Ads, manual WhatsApp chats, Google Drive, and Zoom. Prospects lacked clarity on the non-MLM Sharia agreement and tier Repeat Order (RO) minimums, while operations teams faced PII exposure risks on KTP/KK documents, loose staff permissions, unauditable referral attribution, and offline wholesale ordering without a reliable status audit trail.",
    },
    solution: {
      id: "Aplikasi Next.js 15 + React 19 + TypeScript + PostgreSQL (Neon, Drizzle ORM) dengan 3 proses PM2, 37 tabel, dan 2 sequence (member_code_seq, order_code_seq). Sistem menggabungkan Better Auth + Cloudflare Turnstile + challenge WhatsApp inbound-first, pemisahan ketat 4 peran RBAC (admin, leader, cs least-privilege, member) & 3 status akun, mesin harga step-down RO otomatis (evaluatePricing), checkout idempoten FOR UPDATE dengan outbox transaksional, SR12 University LMS + importer CSV Zoom, serta worker Baileys WhatsApp dan Telegram Delivery.",
      en: "A Next.js 15 + React 19 + TypeScript + PostgreSQL (Neon, Drizzle ORM) system running 3 PM2 processes across 37 tables and 2 sequences (member_code_seq, order_code_seq). It combines Better Auth, Cloudflare Turnstile, and inbound-first WhatsApp challenge auth; strict 4-role RBAC (admin, team-scoped leader, least-privilege cs, member) & 3 account statuses; automatic step-down RO pricing (evaluatePricing); idempotent FOR UPDATE outbox checkout; SR12 University LMS with Zoom CSV bulk import; and Baileys WhatsApp plus Telegram delivery workers.",
    },
    businessValue: {
      id: [
        "Akuisisi calon mitra terukur: funnel publik (3 video BOS SR12, 8 slide infografis), cookie referral HMAC-SHA256 30 hari (first_touch/last_touch configurable), capture UTM & autocomplete kota Indonesia, serta autentikasi ganda Better Auth + WhatsApp LOGIN/CONFIRM",
        "Kontrol akses & privasi berlapis: pemisahan ketat 4 peran (admin, leader scoped tim, cs least-privilege yang diblokir dari PII/profit/referrer/file privat, member), 3 status akun (pending_akad, active, suspended), serta KTP/KK terenkripsi AES-256-GCM dengan pii_access_logs",
        "Harga grosir Jan 2026 bebas salah hitung: algoritma evaluatePricing otomatis menurunkan jenjang diskon (Distributor 50% khusus pencapaian & non-selectable hingga Marketer 15%) saat subtotal net keranjang di bawah minimum RO tier",
        "Order offline-first yang idempoten & teraudit: checkout FOR UPDATE menghasilkan ORD-YYYYMMDD-XXXX dengan snapshot harga/diskon/referral dan outbox operational_events, dipantau 5 tahap di /pesanan/[code] lengkap dengan polling status dan link wa.me",
        "Ekosistem belajar & kerja mitra merata: seluruh mitra aktif mendapat akses identik ke SR12 University LMS (4 format materi + pencarian pembicara/tim + importer CSV Zoom 2024–2026), simulator /perkembangan, /kit PDF privat, /mailbox read-receipt, /agenda WIB, dan /jaringan non-MLM",
        "Otomasi WhatsApp & Telegram tahan gangguan: worker Baileys (pg_advisory_lock, QR terenkripsi, throttle 4s, pemulihan ambiguous) dan Telegram Delivery (tautan staf 2 tahap, mutex per-order, rekonsiliasi 15m, callback 2-klik SHA-256)",
        "Batasan cakupan transparan & jujur: settlement murni offline via WA/Telegram (tanpa payment gateway, ongkir otomatis, atau POS/ERP), label eksplisit 'Laba kotor aktual belum tersedia' di /perkembangan, 'Rancangan' pada Challenge/Reward & Affiliate di /dukungan, serta relasi jaringan ≠ komisi otomatis",
      ],
      en: [
        "Measurable prospect acquisition: public funnel (3 BOS SR12 videos, 8 infographic slides), 30-day HMAC-SHA256 referral cookies (admin-configurable first_touch/last_touch), UTM + Indonesian city autocomplete signup, and dual Better Auth + WhatsApp LOGIN/CONFIRM auth",
        "Layered access control & PII privacy: strict 4-role RBAC (admin, team-scoped leader, least-privilege cs blocked from PII/profit/referrer/private files, member), 3 account statuses (pending_akad, active, suspended), and AES-256-GCM KTP/KK encryption with pii_access_logs",
        "Error-free Jan 2026 wholesale pricing: evaluatePricing automatically steps down discount tiers (achievement-only non-selectable Distributor 50% down to Marketer 15%) whenever the cart net subtotal falls below the tier's RO minimum",
        "Idempotent, auditable offline-first orders: FOR UPDATE checkout mints ORD-YYYYMMDD-XXXX with price/discount/referral snapshots and operational_events outbox entries, tracked across 5 steps at /pesanan/[code] with live polling and prefilled wa.me links",
        "Unified partner learning & workspace: every active partner gets identical access to SR12 University LMS (4 formats + speaker/team search + 2024–2026 Zoom CSV importer), /perkembangan simulator, /kit private PDFs, read-receipt /mailbox, WIB /agenda, and non-MLM /jaringan",
        "Resilient WhatsApp & Telegram automation: Baileys worker (pg_advisory_lock, encrypted QR, 4s throttle, ambiguous outbox recovery) and Telegram Delivery Worker (2-step staff linking, per-order mutex, 15m reconcile, 2-click SHA-256 callbacks)",
        "Honest, explicit scope boundaries: purely offline WA/Telegram settlement (no payment gateway, automated shipping, or POS/ERP), explicit 'Laba kotor aktual belum tersedia' label in /perkembangan, 'Rancangan' badges on Challenge/Reward & Affiliate in /dukungan, and network relation ≠ automatic commission",
      ],
    },
    features: {
      id: [
        "Arsitektur produksi Next.js 15 + React 19 & PostgreSQL (37 tabel, 2 sequence, 3 proses PM2) dengan RBAC 4 peran, 3 status akun, serta worker Baileys WhatsApp & Telegram berbasis outbox.",
        "Autentikasi ganda: Email + Password (Better Auth, aktivasi email & reset sandi token 15 menit) serta challenge WhatsApp inbound-first (LOGIN/CONFIRM) dengan proteksi Cloudflare Turnstile.",
        "RBAC 4 peran ketat (admin, leader scoped tim, cs least-privilege yang diblokir dari PII/profit/referrer/file privat, member) dan 3 status akun (pending_akad Calon Mitra, active Mitra Aktif, suspended → /akun-ditangguhkan).",
        "Skema Bisnis Jan 2026 5 jenjang (Marketer 15% hingga Distributor 50% khusus pencapaian & non-selectable) dengan algoritma step-down RO otomatis (evaluatePricing) saat subtotal net di bawah minimum RO tier.",
        "Checkout idempoten (kunci FOR UPDATE, ORD-YYYYMMDD-XXXX, snapshot harga/diskon/referral, outbox operational_events) + pelacakan order offline-first 5 tahap (pending_wa → confirmed → paid → shipped → done / cancelled), polling status, histori audit, & link wa.me.",
        "Cookie referral HMAC-SHA256 (atribusi 30 hari first_touch / last_touch dapat diatur Admin), form /daftar dengan UTM & autocomplete kota Indonesia, serta /jaringan daftar downline langsung ramah privasi (non-MLM: relasi jaringan ≠ komisi otomatis).",
        "Workspace mitra terpadu: /perkembangan (simulator laba kotor interaktif, pemisahan bulanan WIB paid vs pending, label jujur 'Laba kotor aktual belum tersedia'), /konten adaptif (public/registered/member), /panduan adaptif peran, dan /agenda dalam zona waktu WIB.",
        "Komunikasi, aset & dukungan: /mailbox broadcast bertarget audiens dengan read receipt, /kit link terkurasi & PDF privat via /api/files/private/[id] (X-Accel-Redirect), serta /dukungan (konsultasi WA + label jujur 'Rancangan' untuk Challenge/Reward & Affiliate).",
        "Halaman /profil mitra: Kartu Keanggotaan Digital (KD-XXXX), penautan login WhatsApp, serta penyimpanan nomor KTP/KK terenkripsi AES-256-GCM dengan audit log akses khusus admin (pii_access_logs).",
        "SR12 University LMS (gating intro vs member, 4 format: YouTube, Zoom external_video + passcode, PDF privat, Markdown doc; pencarian pembicara/tim & pelacakan progres) + Admin CSV Bulk Importer Zoom 2024/2025/2026 dengan pengelompokan bulan & deduplikasi.",
        "Baileys WhatsApp worker (pg_advisory_lock, pairing QR terenkripsi, throttle kirim 4 detik, prioritas inbound STOP > LOGIN/CONFIRM > SETUJU INFO > cooldown keyword 5m > handoff CS, follow-up 1–720 jam, serta pemulihan outbox ambiguous).",
        "Telegram Delivery Worker (tautan staf 2 tahap, mutex per-order & rekonsiliasi periodik 15 menit, callback inline webhook terverifikasi SHA-256 dengan konfirmasi 2-klik untuk paid/cancelled).",
        "Infrastruktur & batasan cakupan jujur: 3 proses PM2, 37 tabel PostgreSQL + 2 sequence (member_code_seq, order_code_seq), 100 unit test Vitest & 5 spec E2E Playwright; settlement murni offline WA/Telegram tanpa payment gateway, ongkir otomatis, ataupun POS/ERP.",
      ],
      en: [
        "Production Next.js 15 + React 19 & PostgreSQL architecture (37 tables, 2 sequences, 3 PM2 processes) with strict 4-role RBAC, 3 account statuses, and outbox-backed Baileys WhatsApp & Telegram workers.",
        "Dual authentication: Email + Password via Better Auth (15-min email activation & password reset) AND inbound-first WhatsApp challenge (LOGIN/CONFIRM) protected by Cloudflare Turnstile.",
        "Strict 4-role RBAC (admin, team-scoped leader, least-privilege cs blocked from PII/profit/referrer/private files, member) and 3 account statuses (pending_akad Prospect, active Active Partner, suspended → /akun-ditangguhkan).",
        "5-tier Jan 2026 Business System (Marketer 15% up to achievement-only non-selectable Distributor 50%) with automatic step-down RO pricing (evaluatePricing) when cart net subtotal is below tier min RO.",
        "Idempotent checkout (FOR UPDATE lock, ORD-YYYYMMDD-XXXX, price/discount/referral snapshot, operational_events outbox) + 5-step offline-first order tracking (pending_wa → confirmed → paid → shipped → done / cancelled) with polling, audit history, and prefilled wa.me link.",
        "HMAC-SHA256 referral cookie (admin-configurable 30-day first_touch/last_touch attribution), UTM & Indonesian city autocomplete signup, and privacy-safe /jaringan direct downline list (explicitly non-MLM: network relation ≠ automatic commission).",
        "Partner workspace routes: /perkembangan (interactive Gross Profit Simulator, WIB monthly paid vs pending split, honest 'Laba kotor aktual belum tersedia' label), adaptive /konten (public/registered/member Markdown), role-adaptive /panduan, and WIB /agenda.",
        "Broadcasts, assets & support: audience-targeted /mailbox with read receipts, /kit curated links & private PDFs via DB-guarded /api/files/private/[id] (X-Accel-Redirect), plus /dukungan (WA consultation + honest 'Rancangan' label for Challenge/Reward & Affiliate).",
        "Partner /profil: Digital Membership Card (KD-XXXX), WhatsApp login linking, and AES-256-GCM encrypted KTP/KK storage with admin-only pii_access_logs audit trail.",
        "SR12 University LMS (intro vs member gating; 4 formats: YouTube, Zoom external_video with passcode, private PDF, Markdown doc; speaker/team search & progress tracking) + Admin CSV Bulk Importer for 2024/2025/2026 Zoom CSVs with month grouping & deduplication.",
        "Baileys WhatsApp worker (pg_advisory_lock, encrypted QR pairing, 4s send throttle, inbound priority STOP > LOGIN/CONFIRM > SETUJU INFO > 5m keyword cooldown > CS handoff, 1–720h follow-up steps, ambiguous outbox recovery).",
        "Telegram Delivery Worker (two-step staff linking, per-order mutex & 15m reconcile, interactive inline webhook callbacks with SHA-256 verification and 2-click paid/cancelled confirmation).",
        "Infrastructure & honest scope boundaries: 3 PM2 processes, 37 PostgreSQL tables + 2 sequences (member_code_seq, order_code_seq), 100 Vitest unit suites & 5 Playwright E2E specs; explicitly offline WA/Telegram settlement with no payment gateway, automated shipping, or POS/ERP.",
      ],
    },
    tags: {
      id: [
        "Next.js 15 & React 19",
        "RBAC 4 Peran & 37 Tabel",
        "Step-Down RO 5 Jenjang",
        "SR12 University LMS",
        "Baileys WA & Telegram",
      ],
      en: [
        "Next.js 15 & React 19",
        "4-Role RBAC & 37 Tables",
        "5-Tier Step-Down RO",
        "SR12 University LMS",
        "Baileys WA & Telegram",
      ],
    },
    thumbnail: "/images/portfolio/digicubes-sr12.webp",
    demoPath: "/demo/digicubes-sr12",
    caseStudyPath: "/portfolio/digicubes-sr12",
    mockDataHighlights: {
      id: [
        "Domain & klien produksi: sr12inkubatorbisnis.com (PT Tekad Digital Indonesia / Kampus Digital × PT. SR12 Herbal Kosmetik)",
        "5 jenjang Jan 2026 (+151 SKU BPOM/Halal): Marketer (15%, min RO Rp0), Reseller (20%, Rp40rb net), Sub Agen (30%, Rp1jt net), Agen (40%, Rp2jt net), Distributor (50% khusus pencapaian & non-selectable, Rp10jt net)",
        "Skema database & sequence: 37 tabel PostgreSQL (Neon + Drizzle ORM) & 2 sequence (member_code_seq KD-XXXX, order_code_seq ORD-YYYYMMDD-XXXX)",
        "Keamanan & privasi: Better Auth + Turnstile + WA LOGIN/CONFIRM, cookie referral HMAC-SHA256, KTP/KK AES-256-GCM + pii_access_logs, PDF privat /api/files/private/[id] (X-Accel-Redirect), & role cs least-privilege",
        "Runtime & QA: 3 proses PM2 (kampusdigital-platform, whatsapp-worker via pg_advisory_lock, telegram-delivery-worker rekonsiliasi 15m & webhook 2-klik SHA-256), teruji 100 suite Vitest & 5 spec E2E Playwright",
        "Batasan cakupan jujur: settlement offline via WA/Telegram (tanpa payment gateway, ongkir otomatis, atau POS/ERP), 'Laba kotor aktual belum tersedia', 'Rancangan' untuk Challenge/Reward & Affiliate, serta referral non-MLM",
      ],
      en: [
        "Production domain & client: sr12inkubatorbisnis.com (PT Tekad Digital Indonesia / Kampus Digital × PT. SR12 Herbal Kosmetik)",
        "5 Jan 2026 tiers (+151 BPOM/Halal SKUs): Marketer (15%, min RO Rp0), Reseller (20%, Rp40k net), Sub Agen (30%, Rp1M net), Agen (40%, Rp2M net), Distributor (50% achievement-only & non-selectable, Rp10M net)",
        "Database & sequences: 37 PostgreSQL tables (Neon + Drizzle ORM) & 2 sequences (member_code_seq KD-XXXX, order_code_seq ORD-YYYYMMDD-XXXX)",
        "Security & privacy: Better Auth + Turnstile + WA LOGIN/CONFIRM, HMAC-SHA256 referral cookie, AES-256-GCM KTP/KK + pii_access_logs, DB-guarded /api/files/private/[id] (X-Accel-Redirect), & least-privilege cs role",
        "Runtime & QA: 3 PM2 processes (kampusdigital-platform, whatsapp-worker via pg_advisory_lock, telegram-delivery-worker 15m reconcile & 2-click SHA-256 webhook), verified by 100 Vitest suites & 5 Playwright E2E specs",
        "Honest scope boundaries: offline WA/Telegram settlement (no payment gateway, automated shipping, or POS/ERP), 'Laba kotor aktual belum tersedia' label, 'Rancangan' status for Challenge/Reward & Affiliate, and non-MLM referral tracking",
      ],
    },
    userFlow: {
      id: [
        "Pengunjung masuk dari iklan UTM atau tautan ?ref= (cookie HMAC-SHA256 30 hari mode first_touch/last_touch), menonton 3 video BOS SR12 & 8 slide peluang FMCG, lalu mendaftar di /daftar dengan Turnstile & autocomplete kota Indonesia",
        "Login melalui autentikasi ganda (Better Auth Email+Password dengan aktivasi/reset 15 menit, atau challenge WhatsApp inbound-first LOGIN/CONFIRM) lalu masuk mode pending_akad (Calon Mitra) untuk materi intro LMS, /konten, /panduan, /agenda WIB, dan konsultasi WA",
        "Melengkapi KTP/KK terenkripsi AES-256-GCM & menautkan WhatsApp di /profil; leader (scoped tim) atau admin mengelola pipeline lead, dan admin (tercatat di pii_access_logs) mengaktifkan status active (KD-XXXX) beserta jenjang selectable",
        "Mitra Aktif mendapat Kartu Keanggotaan Digital dan akses penuh: SR12 University LMS (4 format + pencarian pembicara/tim), /kit PDF privat (/api/files/private/[id]), /mailbox read-receipt, simulator /perkembangan, dan /jaringan non-MLM ramah privasi",
        "Menambahkan +151 SKU BPOM/Halal ke keranjang dengan evaluasi step-down RO otomatis (evaluatePricing) yang menyesuaikan diskon bila subtotal net di bawah syarat minimum RO tier",
        "Checkout idempoten mengunci baris keranjang (FOR UPDATE), menerbitkan ORD-YYYYMMDD-XXXX, menyimpan snapshot harga/diskon/referral ke outbox operational_events, dan membuka /pesanan/[code] lengkap dengan link wa.me & live polling",
        "Worker Baileys WhatsApp (prioritas STOP > LOGIN/CONFIRM > SETUJU INFO > cooldown keyword 5m > handoff CS, follow-up 1–720 jam) dan Telegram Delivery Worker (mutex per-order, rekonsiliasi 15m, callback 2-klik paid/cancelled SHA-256) mendampingi admin & cs menyelesaikan 5 tahap order secara offline",
      ],
      en: [
        "Visitor arrives via UTM campaign or ?ref= link (30-day HMAC-SHA256 cookie in first_touch/last_touch mode), watches 3 BOS SR12 intro videos & 8 FMCG slides, and signs up on /daftar with Turnstile & Indonesian city autocomplete",
        "Signs in via dual auth (Better Auth Email+Password with 15-min activation/reset, or inbound-first WhatsApp LOGIN/CONFIRM challenge) and enters pending_akad (Prospect) mode for intro LMS programs, /konten, /panduan, WIB /agenda, and WA consultation",
        "Submits AES-256-GCM encrypted KTP/KK & links WhatsApp in /profil; team-scoped leader or admin manages the lead pipeline, and admin (audited via pii_access_logs) activates active status (KD-XXXX) with a selectable tier",
        "Active Partner unlocks Digital Membership Card and full workspace: SR12 University LMS (4 formats + speaker/team search), /kit private PDFs (/api/files/private/[id]), read-receipt /mailbox, /perkembangan profit simulator, and privacy-safe non-MLM /jaringan",
        "Adds +151 BPOM/Halal SKUs to cart where evaluatePricing runs automatic step-down RO evaluation, stepping down discount tiers if net subtotal falls short of tier min RO",
        "Idempotent checkout locks cart rows (FOR UPDATE), mints ORD-YYYYMMDD-XXXX, snapshots pricing/discount/referral into operational_events outbox, and opens /pesanan/[code] with prefilled wa.me link & live polling",
        "Baileys WhatsApp worker (priority STOP > LOGIN/CONFIRM > SETUJU INFO > 5m keyword cooldown > CS handoff, 1–720h follow-ups) and Telegram Delivery Worker (per-order mutex, 15m reconcile, 2-click SHA-256 paid/cancelled callbacks) coordinate offline settlement with admin & least-privilege cs",
      ],
    },
    screens: [
      {
        title: {
          id: "Funnel Publik, Registrasi UTM & Autentikasi Ganda",
          en: "Public Funnel, UTM Signup & Dual Auth",
        },
        description: {
          id: "Landing funnel mobile-first (3 video BOS SR12, 8 slide infografis), pendaftaran Turnstile + UTM + autocomplete kota + cookie referral HMAC-SHA256 (first_touch/last_touch), dan login ganda Better Auth atau challenge WhatsApp LOGIN/CONFIRM.",
          en: "Mobile-first landing funnel (3 BOS SR12 videos, 8 infographic slides), Turnstile + UTM + city autocomplete signup with HMAC-SHA256 referral cookie (first_touch/last_touch), plus dual Better Auth or WhatsApp LOGIN/CONFIRM login.",
        },
      },
      {
        title: {
          id: "Portal Dual-Mode, Step-Down RO & Tracking 5 Tahap",
          en: "Dual-Mode Portal, Step-Down RO & 5-Step Tracking",
        },
        description: {
          id: "Navigasi terpisah pending_akad vs active (/akun-ditangguhkan untuk suspended), katalog +151 SKU BPOM/Halal dengan step-down RO otomatis (evaluatePricing), checkout FOR UPDATE (ORD-YYYYMMDD-XXXX), serta tracking /pesanan/[code] 5 tahap & link wa.me.",
          en: "Separated pending_akad vs active navigation (/akun-ditangguhkan for suspended), +151 BPOM/Halal catalog with automatic step-down RO (evaluatePricing), FOR UPDATE checkout (ORD-YYYYMMDD-XXXX), and 5-step /pesanan/[code] tracking with wa.me links.",
        },
      },
      {
        title: {
          id: "SR12 University LMS, Kit Privat & Workspace Mitra",
          en: "SR12 University LMS, Private Kit & Partner Workspace",
        },
        description: {
          id: "LMS gating intro vs member (YouTube, Zoom + passcode, PDF privat /api/files/private/[id], Markdown) + CSV Bulk Importer 2024–2026, /perkembangan ('Laba kotor aktual belum tersedia'), /mailbox, /agenda WIB, /profil (KTP/KK AES-256-GCM), /jaringan non-MLM, & /dukungan ('Rancangan').",
          en: "Intro vs member gated LMS (YouTube, Zoom + passcode, private PDF /api/files/private/[id], Markdown) + 2024–2026 CSV Bulk Importer, /perkembangan ('Laba kotor aktual belum tersedia'), /mailbox, WIB /agenda, /profil (AES-256-GCM KTP/KK), non-MLM /jaringan, & /dukungan ('Rancangan').",
        },
      },
      {
        title: {
          id: "Panel 4 Peran RBAC, Baileys WA & Telegram Worker",
          en: "4-Role RBAC Panel, Baileys WA & Telegram Workers",
        },
        description: {
          id: "Operasional admin, leader (scoped tim), dan cs (least-privilege terblokir dari PII/profit/referrer/file privat), decrypt PII dengan pii_access_logs, Baileys WA worker (pg_advisory_lock, QR terenkripsi, throttle 4s, pemulihan ambiguous), & Telegram 2-klik SHA-256 di 3 proses PM2 & 37 tabel.",
          en: "Admin, team-scoped leader, and least-privilege cs ops (blocked from PII/profit/referrer/private files), audited PII reveal, Baileys WA worker (pg_advisory_lock, encrypted QR, 4s throttle, ambiguous recovery), and 2-click SHA-256 Telegram worker across 3 PM2 processes & 37 tables.",
        },
      },
    ],
  },
  {
    id: "nusantara-roastery-erp",
    slug: "nusantara-roastery-erp",
    title: {
      id: "Sistem ERP Manufaktur & Pajak UMKM — CV Nusantara Roastery & Artisan Bakery",
      en: "SMB Manufacturing & Tax ERP — CV Nusantara Roastery & Artisan Bakery",
    },
    category: "dashboard",
    categoryLabel: {
      id: "ERP & Operasional UMKM",
      en: "SMB ERP & Operations",
    },
    niche: {
      id: "UMKM manufaktur makanan/minuman, coffee roastery, artisan bakery, distribusi B2B/B2C",
      en: "F&B manufacturing SMBs, specialty coffee roasteries, artisan bakeries, B2B/B2C distribution",
    },
    summary: {
      id: "Sistem ERP manufaktur & akuntansi kustom (umkm_erp) untuk CV Nusantara Roastery & Artisan Bakery — menyatukan 8 Bill of Materials (BOM), batch produksi & Quality Control (QC), pelacakan HPP/margin B2B & B2C, serta rekapitulasi otomatis PPh Final UMKM 0,5% (PP No. 55/2022) siap cetak PDF.",
      en: "Custom SMB manufacturing & accounting ERP (umkm_erp) for CV Nusantara Roastery & Artisan Bakery — unifying 8 Bills of Materials (BOMs), batch production & Quality Control (QC), B2B & B2C COGS/margin tracking, and automated Indonesia 0.5% PPh Final (PP 55/2022) reporting with PDF export.",
    },
    businessProblem: {
      id: "Operasional roastery kopi dan artisan bakery sebelumnya berjalan terpisah di catatan manual dan spreadsheet: penyusutan sangrai (~19%) tidak tercatat ke HPP, lolos tidaknya QC per batch produksi tidak terdokumentasi, stok bahan baku & karantina QC tercampur, serta rekap omzet bulanan untuk menghitung PPh Final UMKM 0,5% harus direkonsiliasi manual tiap akhir bulan.",
      en: "Roastery and artisan bakery operations previously relied on disconnected notes and spreadsheets: ~19% roasting weight loss wasn't reflected in COGS, batch-level QC approvals lacked traceability, raw materials and QC quarantine stock mixed together, and monthly revenue reconciliation for Indonesia's 0.5% PPh Final tax required manual end-of-month calculations.",
    },
    solution: {
      id: "Membangun sistem ERP terpadu `umkm_erp` yang mengintegrasikan 8 modul inti (base, kontak, penjualan, pembelian, stok, manufaktur, akuntansi, HR) dengan model kustom `umkm.production.batch` & `umkm.tax.summary`, ekstensi margin B2B/B2C pada `sale.order`, 3 sub-lokasi gudang, hak akses 3 peran, serta laporan PDF untuk kartu batch QC dan ringkasan pajak NTPN.",
      en: "Built an integrated custom ERP (`umkm_erp`) unifying 8 core modules (base, contacts, sales, purchasing, inventory, manufacturing, accounting, HR) with custom `umkm.production.batch` & `umkm.tax.summary` models, B2B/B2C margin extensions on `sale.order`, 3 warehouse sub-locations, 3-role RBAC, and PDF reports for QC batch cards and NTPN tax summaries.",
    },
    businessValue: {
      id: [
        "Perhitungan HPP, margin kotor per SKU (38,5%–50,0%), dan margin per Sales Order B2B/B2C otomatis real-time",
        "Kewajiban PPh Final UMKM 0,5% (PP 55/2022) terhitung otomatis dari seluruh order terkonfirmasi lengkap dengan pelacakan tanggal setor & kode NTPN",
        "Kontrol kualitas berbasis batch (`umkm.production.batch`) memisahkan hasil lolos QC ke `WH/Barang-Jadi` dan produk gagal ke `WH/Karantina-QC`",
        "8 Bill of Materials (BOM) termasuk multi-level BOM untuk Paket Hampers dan akuntansi susut sangrai ~19% terintegrasi dengan Manufacturing Order",
        "Siap diaudit dengan identitas legalitas lengkap (NIB, NPWP, Sertifikat Halal MUI, P-IRT) dan opsi transisi ke rezim PKP PPN 11%",
      ],
      en: [
        "Real-time COGS, per-SKU gross margin (38.5%–50.0%), and B2B/B2C Sales Order margin computed automatically",
        "Indonesia 0.5% PPh Final tax (PP 55/2022) aggregated automatically from confirmed orders with payment date and NTPN code tracking",
        "Batch-based Quality Control (`umkm.production.batch`) routes approved output to `WH/Barang-Jadi` and rejects to `WH/Karantina-QC`",
        "8 Bills of Materials (BOMs) including multi-level hampers assembly and ~19% roasting shrinkage linked directly to Manufacturing Orders",
        "Compliance-ready with stored NIB, NPWP, Halal MUI, and P-IRT records plus a built-in toggle for PKP 11% VAT transition",
      ],
    },
    features: {
      id: [
        "Ekstensi `res.company` untuk legalitas UMKM (NIB, NPWP, Halal MUI) dan pemilihan rezim pajak (`pp55_final` 0,5% vs `pkp_normal` 11%)",
        "Master 12 bahan baku/kemasan (`RM-*`) & 8 produk jadi (`FG-*`) dengan target HPP, margin otomatis, dan masa simpan FEFO/FIFO (60–90 hari)",
        "8 Bill of Materials (`mrp.bom`) mencakup kopi single origin, house blend 60/40, artisan cookies, hingga multi-level BOM Paket Hampers",
        "Model `umkm.production.batch` dengan sequence `BATCH/YYYY/`, alur status QC (`draft` → `in_progress` → `qc_pending` → `passed`/`rejected`), dan relasi ke `mrp.production`",
        "Ekstensi `sale.order` untuk klasifikasi kanal (`B2B Kafe/Resto`, `B2B Reseller`, `B2C Retail/Online`), total HPP, margin kotor, dan estimasi PPh Final 0,5%",
        "Model `umkm.tax.summary` bulanan + 2 laporan QWeb PDF (Kartu Batch QC & Ringkasan PPh Final) serta 5 suite unit test otomatis `TransactionCase`",
      ],
      en: [
        "`res.company` extension storing UMKM legality (NIB, NPWP, Halal MUI) and tax regime switching (`pp55_final` 0.5% vs `pkp_normal` 11%)",
        "Master catalog of 12 raw/packaging items (`RM-*`) & 8 finished goods (`FG-*`) with target COGS, computed margin, and FEFO/FIFO shelf-life tracking (60–90 days)",
        "8 Bills of Materials (`mrp.bom`) covering single-origin coffee, 60/40 house blends, artisan cookies, and multi-level Hampers bundles",
        "`umkm.production.batch` model with `BATCH/YYYY/` sequencing, QC workflow (`draft` → `in_progress` → `qc_pending` → `passed`/`rejected`), and `mrp.production` link",
        "`sale.order` extension tracking sales channels (`B2B Cafe/Resto`, `B2B Reseller`, `B2C Retail/Online`), total COGS, gross margin, and 0.5% PPh Final estimate",
        "Monthly `umkm.tax.summary` model + 2 QWeb PDF reports (QC Batch Card & PPh Final Summary) backed by 5 automated `TransactionCase` test suites",
      ],
    },
    tags: {
      id: [
        "Custom ERP",
        "PPh Final 0,5%",
        "8 BOM & Batch QC",
        "Margin B2B/B2C",
        "Python & PDF Report",
      ],
      en: [
        "Custom ERP",
        "0.5% PPh Final",
        "8 BOMs & Batch QC",
        "B2B/B2C Margin",
        "Python & PDF Report",
      ],
    },
    thumbnail: "/images/portfolio/nusantara-roastery-erp.svg",
    demoPath: "/demo/nusantara-roastery-erp",
    caseStudyPath: "/portfolio/nusantara-roastery-erp",
    mockDataHighlights: {
      id: [
        "Profil UMKM: CV Nusantara Roastery & Artisan Bakery (Malang) — 10 karyawan di 5 departemen, 6 pemasok (`SUP-*`), 8 pelanggan B2B/B2C (`CUST-*`)",
        "3 sub-lokasi gudang internal: `WH/Bahan-Baku`, `WH/Barang-Jadi`, dan `WH/Karantina-QC` untuk isolasi produk gagal QC",
        "Stack teknis: Sistem ERP Terpadu, Python, XML Views/QWeb PDF, PostgreSQL, Docker Compose, dan 5 unit test `TransactionCase` (`test_umkm_erp.py`)",
        "Hak akses 3 tier (`umkm_security.xml`): Staf Penjualan & Gudang, Staf Produksi & QC, dan Owner/Manajer UMKM",
      ],
      en: [
        "SMB Profile: CV Nusantara Roastery & Artisan Bakery (Malang) — 10 employees across 5 departments, 6 suppliers (`SUP-*`), 8 B2B/B2C customers (`CUST-*`)",
        "3 internal warehouse sub-locations: `WH/Bahan-Baku`, `WH/Barang-Jadi`, and `WH/Karantina-QC` for isolating rejected batches",
        "Tech stack: Integrated Custom ERP, Python, XML Views/QWeb PDF, PostgreSQL, Docker Compose, and 5 `TransactionCase` test suites (`test_umkm_erp.py`)",
        "3-tier RBAC (`umkm_security.xml`): Sales & Warehouse Staff, Production & QC Staff, and UMKM Owner/Manager",
      ],
    },
    userFlow: {
      id: [
        "Staf Gudang memantau stok minimum 12 bahan baku di `WH/Bahan-Baku`; Manajer Operasional menerbitkan Purchase Order ke pemasok",
        "Kepala Produksi membuat Batch Produksi (`BATCH/YYYY/`) dan Manufacturing Order sesuai salah satu dari 8 BOM produk jadi",
        "Staf QC memeriksa roast profile / kerenyahan dan mencatat susut produksi; batch lolos masuk ke `WH/Barang-Jadi`, gagal ke `WH/Karantina-QC`",
        "Tim Sales menginput Sales Order B2B atau B2C; sistem langsung menghitung total HPP, margin kotor, dan estimasi PPh Final 0,5%",
        "Akhir bulan, Staf Akuntansi menekan `action_recompute` pada `umkm.tax.summary`, mencatat nomor NTPN, dan mencetak laporan QWeb PDF",
      ],
      en: [
        "Warehouse Staff monitors minimum stock across 12 raw materials in `WH/Bahan-Baku`; Operations Manager issues Purchase Orders to suppliers",
        "Head Roaster/Production creates a Production Batch (`BATCH/YYYY/`) and Manufacturing Order linked to one of the 8 finished-good BOMs",
        "QC Staff inspects roast profile / crispness and logs shrinkage; passed output moves to `WH/Barang-Jadi`, rejects route to `WH/Karantina-QC`",
        "Sales team logs B2B or B2C Sales Orders; the system automatically calculates total COGS, gross margin, and 0.5% PPh Final estimate",
        "At month-end, Accounting triggers `action_recompute` on `umkm.tax.summary`, records the NTPN payment code, and exports the QWeb PDF report",
      ],
    },
    screens: [
      {
        title: {
          id: "Rekapitulasi Omzet & PPh Final 0,5% (PP 55/2022)",
          en: "Monthly Revenue & 0.5% PPh Final Tax Summary",
        },
        description: {
          id: "Dashboard `umkm.tax.summary` yang mengagregasi omzet bruto, total HPP, laba kotor, dan PPh Final 0,5% dari Sales Order terkonfirmasi beserta input NTPN dan cetak PDF.",
          en: "`umkm.tax.summary` dashboard aggregating gross revenue, total COGS, gross profit, and 0.5% PPh Final from confirmed Sales Orders with NTPN logging and PDF export.",
        },
      },
      {
        title: {
          id: "Batch Produksi & Alur Persetujuan QC",
          en: "Production Batch & QC Approval Workflow",
        },
        description: {
          id: "Papan kanban & form `umkm.production.batch` untuk melacak target vs aktual qty, profil sangrai, susut produksi, dan persetujuan Staf QC.",
          en: "Kanban and form views for `umkm.production.batch` tracking planned vs actual qty, roast profiles, shrinkage %, and QC sign-off.",
        },
      },
      {
        title: {
          id: "Katalog 8 SKU, Target HPP & Multi-Level BOM",
          en: "8-SKU Catalog, Target COGS & Multi-Level BOMs",
        },
        description: {
          id: "Tampilan produk yang menampilkan kode SKU (`FG-*`), target HPP, harga jual, estimasi margin (38,5%–50,0%), dan rincian komponen BOM.",
          en: "Product catalog displaying SKU codes (`FG-*`), target COGS, list price, computed gross margin (38.5%–50.0%), and BOM component breakdowns.",
        },
      },
      {
        title: {
          id: "Analisis Order B2B Kafe & B2C Retail",
          en: "B2B Cafe & B2C Retail Sales Order Margin",
        },
        description: {
          id: "Form `sale.order` dengan klasifikasi kanal penjualan, perhitungan total HPP order, margin kotor, dan estimasi PPh Final per transaksi.",
          en: "Extended `sale.order` form with sales channel tagging, per-order COGS, gross margin, and per-transaction PPh Final estimation.",
        },
      },
    ],
  },
  {
    id: "suryabeku-erp",
    slug: "suryabeku-erp",
    title: {
      id: "Sistem Custom ERP 8 Divisi & Cold-Chain IoT — PT SuryaBeku Rekayasa Nusantara",
      en: "8-Division Custom ERP & Cold-Chain IoT System — PT SuryaBeku Rekayasa Nusantara",
    },
    category: "dashboard",
    categoryLabel: {
      id: "Custom ERP & IoT Manufaktur",
      en: "Custom ERP & IoT Manufacturing",
    },
    niche: {
      id: "Manufaktur sistem pendingin tenaga surya, cold-chain IoT, proyek instalasi B2B/B2G, koperasi & agribisnis",
      en: "Solar cold-chain manufacturing, IoT telemetry, B2B/B2G installation projects, fishing co-ops & agribusiness",
    },
    summary: {
      id: "Implementasi Sistem Custom ERP terpadu untuk 8 divisi & 16 karyawan PT SuryaBeku Rekayasa Nusantara — mencakup 6 modul entitas kustom (Telemetri IoT, QC Sel LiFePO4, Commissioning Lapangan, Pajak UMKM), 7 Multi-Level BOM, 3 alur persetujuan, 4 laporan analitik, serta kepatuhan PPh Final 0,5% (PP 55/2022) & PKP PPN 11%.",
      en: "Full 8-division Custom ERP implementation for PT SuryaBeku Rekayasa Nusantara's 16 employees — unifying 6 custom operational modules (IoT Telemetry, LiFePO4 Cell QC, Field Commissioning, SMB Tax), 7 Multi-Level BOMs, 3 approval workflows, 4 analytical reports, and PP 55/2022 0.5% PPh Final / 11% VAT readiness.",
    },
    businessProblem: {
      id: "Sebagai produsen cold box & cold room tenaga surya dengan 8 divisi di Pasuruan/Sidoarjo, proses pengadaan sel LiFePO4 impor, perakitan multi-level BOM, gerbang QC burn-in 24 jam, instalasi proyek B2G, pemantauan suhu IoT di koperasi nelayan, hingga penggajian BPJS/PPh 21 TER dan pelaporan PPh Final 0,5% sebelumnya terpecah di spreadsheet terpisah tanpa jejak Serial No dan Cost Center.",
      en: "As a solar cold-box and off-grid cold-room manufacturer across 8 divisions in Pasuruan/Sidoarjo, imported LiFePO4 cell procurement, multi-level BOM assembly, 24-hour thermal burn-in QC gates, B2G site installations, field IoT temperature telemetry, BPJS/PPh 21 TER payroll, and 0.5% PPh Final reporting previously ran in disconnected spreadsheets without Serial No or Cost Center traceability.",
    },
    solution: {
      id: "Merancang arsitektur Sistem Custom ERP terpadu (`SuryaBeku ERP`) untuk seluruh 8 divisi: 6 modul entitas kustom, 20 field khusus pada modul inti, 3 alur persetujuan berjenjang, 4 laporan analitik, 8 dashboard divisi, API ingest telemetri IoT (`api/telemetry.py`), serta konfigurasi otomatis COA Indonesia, 6 gudang, dan transaksi end-to-end.",
      en: "Architected an integrated Custom ERP suite (`SuryaBeku ERP`) across all 8 divisions: 6 custom domain modules, 20 tailored fields on core records, 3 multi-stage approval workflows, 4 analytical reports, 8 division dashboards, an authenticated IoT telemetry ingestion API (`api/telemetry.py`), and automated Indonesian COA, 6-warehouse, and transaction workflows.",
    },
    businessValue: {
      id: [
        "Visibilitas penuh 8 divisi & 8 Cost Center (`CC-01..CC-08`) untuk 16 karyawan lengkap dengan rincian BPJS Kesehatan/TK & PPh 21 TER (PP 58/2023)",
        "Kendali mutu berlapis: karantina sel LiFePO4 via `Battery Cell QC Batch` dan penguncian `Work Order QC Gate` sebelum unit masuk `Barang Jadi`",
        "7 Multi-Level BOM (`SA-BATT-24V100`, `SA-IOT-CTRL01`, `SA-COND-UNIT24` → `FG-CBX-120S`, `FG-CBX-250M`, `FG-CRM-10M3`, `FG-IOT-KIT01`) menghitung HPP presisi dan margin kotor 33,1%–55,1%",
        "Pelacakan lapangan real-time: `Cold Chain Telemetry Log` otomatis membuat tiket `Issue` saat anomali suhu/baterai dan `Field Commissioning Checklist` menyinkronkan tanggal garansi pada `Serial No`",
        "Kepatuhan pajak Indonesia terintegrasi via `UMKM Tax Monthly Summary` untuk rezim PP 55/2022 PPh Final 0,5%, kesiapan PKP PPN 11% / PMK 131/2024, PPh 22 B2G, PPh 23, dan pencatatan NTPN",
      ],
      en: [
        "Full visibility across 8 divisions & 8 Cost Centers (`CC-01..CC-08`) for 16 employees including BPJS Kesehatan/TK & PPh 21 TER (PP 58/2023) payroll components",
        "Multi-layer quality control: LiFePO4 cell quarantine via `Battery Cell QC Batch` and mandatory `Work Order QC Gate` before finished goods release",
        "7 Multi-Level BOMs (`SA-BATT-24V100`, `SA-IOT-CTRL01`, `SA-COND-UNIT24` → `FG-CBX-120S`, `FG-CBX-250M`, `FG-CRM-10M3`, `FG-IOT-KIT01`) computing exact COGS and 33.1%–55.1% gross margins",
        "Real-time field traceability: `Cold Chain Telemetry Log` auto-creates `Issue` tickets on temperature/battery alerts and `Field Commissioning Checklist` syncs warranty dates on `Serial No`",
        "Integrated Indonesian tax compliance via `UMKM Tax Monthly Summary` supporting PP 55/2022 0.5% PPh Final, PKP 11% VAT / PMK 131/2024 transition, PPh 22 B2G, PPh 23, and NTPN logging",
      ],
    },
    features: {
      id: [
        "6 Modul Kustom (`Cold Chain Telemetry Log`, `Battery Cell QC Batch` + `Reading`, `Field Commissioning Checklist` + `Item`, dan `UMKM Tax Monthly Summary`)",
        "20 Field Kustom pada profil perusahaan (NIB, KBLI, batas omzet Rp 4,8 M), katalog item (TKDN %, refrigeran R290), `Sales Order`, `Work Order`, `Serial No`, dan `Maintenance Visit`",
        "3 Alur Persetujuan resmi: `PO Approval SuryaBeku` (≥ Rp 25 Jt ke Direktur), `Work Order QC Gate`, dan `Field Commissioning Sign-off`",
        "4 Laporan Analitik: `UMKM Monthly Tax and Margin Summary`, `Cold Chain Telemetry Alerts`, `Manufacturing BOM Cost and WIP`, serta `Field Commissioning and Warranty SLA`",
        "8 Dashboard divisi berbasis peran & IoT ingestion API (`api/telemetry.py`) berproteksi token/HMAC-SHA256",
        "Stack Docker Compose produksi terisolasi (`MariaDB 10.6`, `Redis`, `Python ERP Engine`) + seeder idempoten 35 akun COA Indonesia, 17 bahan baku, 7 supplier, dan 7 pelanggan B2B/B2G",
      ],
      en: [
        "6 Custom Modules (`Cold Chain Telemetry Log`, `Battery Cell QC Batch` + `Reading`, `Field Commissioning Checklist` + `Item`, and `UMKM Tax Monthly Summary`)",
        "20 Tailored Fields across company profile (NIB, KBLI, Rp 4.8B cap), item master (TKDN %, R290 refrigerant), `Sales Order`, `Work Order`, `Serial No`, and `Maintenance Visit`",
        "3 enterprise approval Workflows: `PO Approval SuryaBeku` (≥ IDR 25M Director sign-off), `Work Order QC Gate`, and `Field Commissioning Sign-off`",
        "4 Analytical Reports: `UMKM Monthly Tax and Margin Summary`, `Cold Chain Telemetry Alerts`, `Manufacturing BOM Cost and WIP`, and `Field Commissioning and Warranty SLA`",
        "8 role-based division Dashboards & token/HMAC-SHA256 authenticated IoT ingestion API (`api/telemetry.py`)",
        "Isolated production Docker Compose stack (`MariaDB 10.6`, `Redis`, `Python ERP Engine`) + idempotent seeders for 35 Indonesian COA accounts, 17 raw materials, 7 suppliers, and 7 B2B/B2G customers",
      ],
    },
    tags: {
      id: [
        "Custom ERP",
        "8 Divisi & Payroll",
        "Multi-Level BOM",
        "Cold-Chain IoT",
        "PP 55/2022 & PKP",
      ],
      en: [
        "Custom ERP",
        "8 Divisions & Payroll",
        "Multi-Level BOM",
        "Cold-Chain IoT",
        "PP 55/2022 & VAT",
      ],
    },
    thumbnail: "/images/portfolio/suryabeku-erp.svg",
    demoPath: "/demo/suryabeku-erp",
    caseStudyPath: "/portfolio/suryabeku-erp",
    mockDataHighlights: {
      id: [
        "Profil Perusahaan: PT SuryaBeku Rekayasa Nusantara (`SBRN`, Pasuruan/Sidoarjo) — 16 karyawan (`SB-EMP-001..016`), gaji bruto Rp 143,3 jt/bln, BPJS perusahaan Rp 14,77 jt/bln",
        "Master Rantai Pasok: 17 Bahan Baku (`RM-*`), 3 Sub-Assembly (`SA-*`), 4 Produk Jadi berseri (`FG-*` TKDN 38,5%–52%), 3 Layanan, 7 Pemasok lokal/impor (`SUP-001..007`), dan 7 Pelanggan (`CUST-001..007`)",
        "5 Workstation (`WS-*`), 6 Routing (`RT-*`), 7 Multi-Level BOM, 6 Gudang (termasuk Karantina QC & WIP), serta 35 akun COA Indonesia (IDR)",
        "Validasi teknis: 50 modul Python terkompilasi, 11 definisi skema JSON valid, 7 unit test statis (`test_static_validation.py`) & 5 test integrasi menyeluruh",
      ],
      en: [
        "Company Profile: PT SuryaBeku Rekayasa Nusantara (`SBRN`, Pasuruan/Sidoarjo) — 16 employees (`SB-EMP-001..016`), IDR 143.3M monthly gross payroll, IDR 14.77M employer BPJS",
        "Supply Chain Master: 17 Raw Materials (`RM-*`), 3 Sub-Assemblies (`SA-*`), 4 Serialized FGs (`FG-*`, 38.5%–52% TKDN), 3 Services, 7 local/import Suppliers (`SUP-001..007`), and 7 Customers (`CUST-001..007`)",
        "5 Workstations (`WS-*`), 6 Routings (`RT-*`), 7 Multi-Level BOMs, 6 Warehouses (incl. QC Quarantine & WIP), and 35 Indonesian COA accounts (IDR)",
        "Engineering verification: 50 Python files compiled, 11 valid JSON schema definitions, 7 static validation tests (`test_static_validation.py`) & 5 end-to-end integration test suites",
      ],
    },
    userFlow: {
      id: [
        "Purchasing (`DIV-04`) menerbitkan PO impor sel LiFePO4 ke `SUP-002`; karena nilai ≥ Rp 25 jt, workflow `PO Approval SuryaBeku` meminta persetujuan Direktur (`DIV-01`)",
        "Gudang (`DIV-05`) menerima barang ke `Komponen Impor & Karantina QC`; QA/QC Lead (`SB-EMP-002`) menguji sampel voltase & internal resistance di `Battery Cell QC Batch` sebelum rilis ke stok utama",
        "Manufacturing (`DIV-06`) mengeksekusi Work Order Sub-Assembly lalu Produk Jadi melalui `Workstation`; `Work Order QC Gate` mengunci penyelesaian hingga uji suhu -18°C lulus",
        "Sales (`DIV-07`) mengonversi Opportunity koperasi/B2G menjadi Sales Order & Project; Field Engineer (`DIV-08`) menyelesaikan instalasi lewat `Field Commissioning Checklist` & memantau `Cold Chain Telemetry Log`",
        "HR (`DIV-02`) dan Finance (`DIV-03`) memproses payroll BPJS/PPh 21 TER, menerbitkan Sales Invoice, serta merekap PPh Final 0,5% atau PPN 11% + NTPN di `UMKM Tax Monthly Summary`",
      ],
      en: [
        "Purchasing (`DIV-04`) raises an imported LiFePO4 PO to `SUP-002`; since total ≥ IDR 25M, `PO Approval SuryaBeku` routes it for Director approval (`DIV-01`)",
        "Warehouse (`DIV-05`) receives stock into `QC Quarantine`; QA/QC Lead (`SB-EMP-002`) logs cell voltage & IR samples in `Battery Cell QC Batch` before releasing to main stock",
        "Manufacturing (`DIV-06`) executes Sub-Assembly and Finished-Good Work Orders across `Workstations`; `Work Order QC Gate` blocks completion until the -18°C thermal test passes",
        "Sales (`DIV-07`) converts co-op/B2G Opportunities into Sales Orders & Projects; Field Engineer (`DIV-08`) completes handover via `Field Commissioning Checklist` & monitors `Cold Chain Telemetry Log`",
        "HR (`DIV-02`) and Finance (`DIV-03`) process BPJS/PPh 21 TER payroll, post Sales Invoices, and reconcile 0.5% PPh Final or 11% VAT + NTPN in `UMKM Tax Monthly Summary`",
      ],
    },
    screens: [
      {
        title: {
          id: "Panel 8 Divisi & Persetujuan PO / Work Order QC Gate",
          en: "8-Division Suite, PO Approval & Work Order QC Gate",
        },
        description: {
          id: "Simulasi dashboard peran Direktur, QA/QC, dan Purchasing untuk menyetujui PO ≥ Rp 25 jt, memverifikasi `Battery Cell QC Batch`, dan melepas gerbang QC produksi.",
          en: "Interactive Director, QA/QC, and Purchasing view to approve ≥ IDR 25M POs, inspect `Battery Cell QC Batch` cell IR/voltage readings, and release production QC gates.",
        },
      },
      {
        title: {
          id: "Eksplorasi 7 Multi-Level BOM & HPP Manufaktur",
          en: "7 Multi-Level BOMs & Manufacturing Cost Explorer",
        },
        description: {
          id: "Kalkulasi hierarki Sub-Assembly (`SA-BATT-24V100`, `SA-IOT-CTRL01`, `SA-COND-UNIT24`) hingga produk jadi `SuryaBox` & `SuryaRoom 10m³` beserta biaya Workstation.",
          en: "Hierarchical cost rollup from Sub-Assemblies (`SA-BATT-24V100`, `SA-IOT-CTRL01`, `SA-COND-UNIT24`) to `SuryaBox` & `SuryaRoom 10m³` finished goods and Workstation rates.",
        },
      },
      {
        title: {
          id: "Telemetri IoT Real-Time & Field Commissioning Checklist",
          en: "Real-Time IoT Telemetry & Field Commissioning Checklist",
        },
        description: {
          id: "Aliran `Cold Chain Telemetry Log` (suhu ruang, SoC baterai, watt surya) dengan simulasi anomali yang otomatis membuat tiket `Issue`, plus sign-off commissioning lapangan.",
          en: "`Cold Chain Telemetry Log` stream (chamber temp, battery SoC, solar watts) with live breach simulation that auto-creates an `Issue` ticket, plus field commissioning sign-off.",
        },
      },
      {
        title: {
          id: "Pajak UMKM PP 55/2022 vs PKP PPN 11% & Payroll BPJS/PPh 21",
          en: "PP 55/2022 vs 11% VAT Tax Toggle & BPJS/PPh 21 Payroll",
        },
        description: {
          id: "Simulasi `UMKM Tax Monthly Summary` dengan toggle rezim pajak, pencatatan NTPN, laba rugi per Cost Center, serta daftar 16 karyawan dan potongan BPJS + PPh 21 TER.",
          en: "`UMKM Tax Monthly Summary` simulator with live tax regime switching, NTPN tracking, Cost Center P&L, and 16-employee BPJS + PPh 21 TER breakdown.",
        },
      },
    ],
  },
  ...usLeadPortfolioItems,
  ...usRedesignPortfolioItems,
];
