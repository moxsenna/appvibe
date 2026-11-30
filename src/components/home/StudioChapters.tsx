import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { IndustriesPreview } from "@/components/home/IndustriesPreview";
import { StudioTrust } from "@/components/home/StudioTrust";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { FAQSection } from "@/components/sections/FAQSection";
import { Container } from "@/components/ui/Container";
import { homeCapabilities, homeCapabilitiesHeader, homeProcessHeader } from "@/data/home";
import { processSteps } from "@/data/process";
import { pick, type Localized } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { trackEvent } from "@/lib/analytics";
import { getPortfolioBySlug } from "@/lib/portfolio";
import { routes } from "@/lib/routes";
import type { PortfolioItem } from "@/types/portfolio";
import "@/styles/studio-chapters.css";

type WorkPlate = {
  slug: string;
  name: string;
  detail: Localized<string>;
};

const clientPlate: WorkPlate = {
  slug: "digicubes-sr12",
  name: "Digicubes × SR12 KHALIFA",
  detail: {
    id: "Portal produksi Kampus Digital menyatukan pendaftaran mitra, harga grosir bertingkat, dan kelas SR12 University. Demo mensimulasikan alur calon mitra, mitra aktif, dan admin.",
    en: "Kampus Digital’s production portal brings partner onboarding, tiered wholesale pricing, and SR12 University together. The demo simulates prospect, active partner, and admin workflows.",
  },
};

const studioPlates: WorkPlate[] = [
  {
    slug: "company-profile",
    name: "Pratama Karya Konsultan",
    detail: {
      id: "Jelajahi layanan konsultan operasional, lihat contoh proyek, lalu hitung estimasi cakupan kerja.",
      en: "Explore an operations consultancy’s services, browse sample projects, then estimate the scope of an engagement.",
    },
  },
  {
    slug: "klinik",
    name: "NaturaCare Clinic",
    detail: {
      id: "Bandingkan perawatan dan tarif, pilih tenaga ahli, lalu coba alur booking kunjungan.",
      en: "Compare treatments and fees, choose a practitioner, then try booking a visit.",
    },
  },
  {
    slug: "webinar-landing",
    name: "SkillPath Studio",
    detail: {
      id: "Lihat kurikulum, bandingkan pilihan tiket, lalu coba alur pendaftaran webinar.",
      en: "Review the curriculum, compare ticket options, then try the webinar registration flow.",
    },
  },
  {
    slug: "properti",
    name: "GrahaNusa Properti & Karya",
    detail: {
      id: "Saring listing, bandingkan spesifikasi unit, lalu simulasikan cicilan KPR.",
      en: "Filter listings, compare unit specifications, then estimate monthly mortgage payments.",
    },
  },
];

function ProjectPlate({ plate, item, client = false }: {
  plate: WorkPlate;
  item: PortfolioItem;
  client?: boolean;
}) {
  const { lang, dict } = useLang();
  const isId = lang === "id";
  const titleId = `studio-project-${item.slug}`;
  const Heading = client ? "h3" : "h4";
  const demoLabel = client
    ? isId ? "Buka simulasi" : "Open simulation"
    : dict.common.cta.openDemo;
  const imageAlt = client
    ? isId ? "Tangkapan layar simulasi dashboard mitra SR12" : "Screenshot of the simulated SR12 partner dashboard"
    : isId ? `Tangkapan layar ${plate.name}` : `Screenshot of ${plate.name}`;

  return (
    <article className={`studio-plate${client ? " studio-plate--client" : ""}`} aria-labelledby={titleId}>
      <figure className="studio-plate__image">
        <img
          src={item.thumbnail}
          alt={imageAlt}
          width={1600}
          height={1000}
          fetchPriority="low"
          decoding="async"
        />
      </figure>
      <div className="studio-plate__copy">
        <Heading id={titleId}>{plate.name}</Heading>
        <p className="studio-plate__status">
          {client && (isId ? "Proyek klien produksi" : "Production client project")}
          {client && <span aria-hidden="true"> / </span>}
          {pick(item.categoryLabel, lang)}
        </p>
        <p className="studio-plate__detail">{pick(plate.detail, lang)}</p>
        <div className="studio-plate__links">
          <Link className="studio-chapters__link studio-chapters__link--primary" to={routes.demoDetail(lang, item.slug)} aria-describedby={titleId}>
            {demoLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link className="studio-chapters__link" to={routes.portfolioDetail(lang, item.slug)} aria-describedby={titleId}>
            {dict.common.cta.viewCaseStudy} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function SelectedWork() {
  const { lang, dict } = useLang();
  const isId = lang === "id";
  const client = getPortfolioBySlug(clientPlate.slug);

  return (
    <section id="karya" className="studio-work" aria-labelledby="studio-work-title">
      <Container>
        <div className="studio-work__intro">
          <h2 id="studio-work-title">{isId ? "Lihat cara kerjanya." : "See how it works."}</h2>
          <p>{isId
            ? "Dari portal kemitraan yang sudah dipakai klien sampai demo website studio. Buka langsung dan coba alurnya sendiri."
            : "From a partner portal built for a client to interactive studio websites. Open a project and try its workflow yourself."}
          </p>
        </div>
        {client && <ProjectPlate plate={clientPlate} item={client} client />}
        <section className="studio-sheet" aria-labelledby="studio-sheet-title">
          <div className="studio-sheet__head">
            <h3 id="studio-sheet-title">{isId ? "Showcase studio" : "Studio showcases"}</h3>
            <p>{isId ? "Demo interaktif dengan data contoh, bukan proyek klien." : "Interactive demos with sample data, not client projects."}</p>
          </div>
          <div className="studio-sheet__plates">
            {studioPlates.map((plate) => {
              const item = getPortfolioBySlug(plate.slug);
              return item ? <ProjectPlate key={item.slug} plate={plate} item={item} /> : null;
            })}
          </div>
        </section>
        <div className="studio-work__more">
          <Link className="studio-chapters__link studio-chapters__link--primary" to={routes.portfolio(lang)} onClick={() => trackEvent("portfolio_view", { location: "home_featured_all" })}>
            {dict.common.cta.seeAllPortfolio} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

function StudioCapabilities() {
  const { lang } = useLang();

  return (
    <section className="studio-capabilities" aria-labelledby="studio-capabilities-title">
      <Container className="studio-chapters__split">
        <header className="studio-chapters__heading">
          <h2 id="studio-capabilities-title">{lang === "id" ? "Yang bisa kami bangun." : "What we can build."}</h2>
          <p>{pick(homeCapabilitiesHeader.title, lang)} {pick(homeCapabilitiesHeader.desc, lang)}</p>
        </header>
        <div className="studio-capabilities__groups">
          {homeCapabilities.map(({ group, items }) => (
            <div key={group.en} className="studio-capabilities__group">
              <h3>{pick(group, lang)}</h3>
              <ul>
                {items.map((cap) => (
                  <li key={cap.index}>
                    <Link to={`${routes.services(lang)}#${cap.anchor}`}>
                      <span className="studio-capabilities__name">{pick(cap.name, lang)} <ArrowUpRight size={16} aria-hidden="true" /></span>
                      <span className="studio-capabilities__description">{pick(cap.desc, lang)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function StudioProcess() {
  const { lang } = useLang();

  return (
    <section id="proses" className="studio-process" aria-labelledby="studio-process-title">
      <Container className="studio-chapters__split">
        <header className="studio-chapters__heading">
          <h2 id="studio-process-title">{lang === "id" ? "Dari diskusi sampai rilis." : "From first call to launch."}</h2>
          <p>{pick(homeProcessHeader.desc, lang)}</p>
        </header>
        <ol className="studio-process__steps" role="list">
          {processSteps.map((step) => (
            <li key={step.id}>
              <span className="studio-process__number" aria-hidden="true">{String(step.step).padStart(2, "0")}</span>
              <div>
                <h3>{pick(step.title, lang)}</h3>
                <p>{pick(step.description, lang)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function StudioChapters() {
  return (
    <div className="studio-chapters">
      <SelectedWork />
      <StudioCapabilities />
      <StudioProcess />
      <IndustriesPreview />
      <StudioTrust />
      <FAQSection />
      <div className="studio-chapters__consultation">
        <ConsultationCTA location="home_final" />
      </div>
    </div>
  );
}
