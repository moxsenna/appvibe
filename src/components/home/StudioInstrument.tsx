import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, Crosshair } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolioItems } from "@/data/portfolio";
import { pick } from "@/i18n/localized";
import type { Lang } from "@/i18n/types";
import { trackEvent } from "@/lib/analytics";
import { routes } from "@/lib/routes";

const samples = [
  { slug: "banyu-villa", name: "Banyu Villa", label: { id: "Website", en: "Website" }, note: { id: "Cek tarif dan jelajahi koleksi vila.", en: "Check rates and explore the villa collection." } },
  { slug: "digicubes-sr12", name: "Digicubes × SR12", label: { id: "Portal mitra", en: "Partner portal" }, note: { id: "Alur mitra, katalog, dan ruang belajar.", en: "Partner onboarding, catalog, and a learning portal." } },
  { slug: "natura-skin-clinic", name: "Natura Skin Clinic", label: { id: "Booking", en: "Booking" }, note: { id: "Pilih layanan dan coba alur reservasi.", en: "Pick a service and try the booking flow." } },
] as const;

export function StudioInstrument({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const id = lang === "id";
  const sample = samples[selected];
  const project = portfolioItems.find(({ slug }) => slug === sample.slug);

  useEffect(() => {
    const stage = viewport.current;
    if (!stage) return;
    const motion = window.matchMedia("(min-width: 54rem) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    function update() {
      frame = 0;
      if (!motion.matches || !stage) return;
      const rect = stage.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
      stage.style.setProperty("--scroll-shift", `${progress * 36}px`);
      stage.style.setProperty("--scroll-scale", String(1 - progress * 0.06));
    }
    function queue() {
      if (motion.matches && !frame) frame = requestAnimationFrame(update);
    }
    function sync() {
      stage?.style.removeProperty("--scroll-shift");
      stage?.style.removeProperty("--scroll-scale");
      queue();
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    motion.addEventListener("change", sync);
    queue();
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      motion.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!project) return null;

  function move(event: PointerEvent<HTMLDivElement>) {
    const stage = viewport.current;
    if (!stage || event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const { left, top, width, height } = stage.getBoundingClientRect();
    stage.style.setProperty("--tilt-x", `${((top + height / 2 - event.clientY) / height) * 10}deg`);
    stage.style.setProperty("--tilt-y", `${((event.clientX - left - width / 2) / width) * 14}deg`);
  }

  function reset() {
    viewport.current?.style.removeProperty("--tilt-x");
    viewport.current?.style.removeProperty("--tilt-y");
  }

  return (
    <section className="studio-instrument" id="studio-instrument" aria-labelledby="studio-instrument-title">
      <div className="studio-instrument__deck">
        <div className="studio-instrument__heading">
          <h2 id="studio-instrument-title"><Crosshair size={18} aria-hidden="true" /> {id ? "Meja demo" : "Demo desk"}</h2>
          <span>{id ? "Pilih proyek" : "Select a project"}</span>
        </div>
        <div className="studio-instrument__selectors" role="group" aria-label={id ? "Pilih proyek demo" : "Select a demo project"}>
          {samples.map((item, index) => (
            <button key={item.slug} type="button" aria-pressed={selected === index} aria-controls="studio-instrument-project" onClick={() => setSelected(index)}>
              <span aria-hidden="true">0{index + 1}</span> {pick(item.label, lang)}
            </button>
          ))}
        </div>
      </div>
      <div className="studio-instrument__stage" ref={viewport} onPointerMove={move} onPointerLeave={reset} aria-hidden="true">
        <div className="studio-instrument__stage-inner">
          <div className="studio-instrument__orbit" />
          <span className="studio-instrument__mark studio-instrument__mark--left" />
          <span className="studio-instrument__mark studio-instrument__mark--right" />
          <span className="studio-instrument__index">0{selected + 1}<small> / 03</small></span>
          <div className="studio-instrument__planes">
            <div className="studio-instrument__plane studio-instrument__plane--base" />
            <div className="studio-instrument__plane studio-instrument__plane--mid" />
            <div className="studio-instrument__screen">
              <div className="studio-instrument__screenbar"><i /><i /><i /><span>{sample.name}</span></div>
              <img key={project.slug} src={project.thumbnail} width="1600" height="1000" alt="" fetchPriority={selected === 0 ? "high" : "auto"} />
            </div>
          </div>
          <span className="studio-instrument__stamp">APPVIBE / STUDIO</span>
        </div>
      </div>
      <div className="studio-instrument__project" id="studio-instrument-project">
        <div className="studio-instrument__caption" aria-live="polite" aria-atomic="true">
          <p>
            <strong>{sample.name}</strong>
            <span>{selected === 1 ? (id ? "Proyek klien" : "Client project") : (id ? "Showcase studio" : "Studio showcase")}</span>
          </p>
          <p>{pick(sample.note, lang)}</p>
        </div>
        <Link className="studio-instrument__open" to={routes.demoDetail(lang, project.slug)} onClick={() => trackEvent("demo_open", { location: "home_instrument", slug: project.slug })}>
          {id ? "Buka demo" : "Open demo"} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
