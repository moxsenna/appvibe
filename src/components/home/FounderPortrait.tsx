export function FounderPortrait() {
  return (
    <figure data-surface="obsidian" className="relative mx-auto w-full max-w-[448px] overflow-hidden rounded-[2px] bg-[#102b2e] text-white">
      <img
        src="/images/about/founder.webp"
        alt="Bima Putra Sena"
        width={800}
        height={1000}
        loading="lazy"
        decoding="async"
        className="aspect-[4/5] w-full object-cover object-top"
      />
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#baf6e8]/20 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.1em]">
        <span className="text-[#baf6e8]">Bima Putra Sena</span>
        <span className="text-[#bed9d2]">Founder // Engineer</span>
      </figcaption>
    </figure>
  );
}

