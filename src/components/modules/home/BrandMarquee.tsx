import { BRAND_PARTNERS } from "@/data/siteData";
import { BrandLogoSvg } from "@/components/common/BrandLogos";

export default function BrandMarquee() {
  const track = [...BRAND_PARTNERS, ...BRAND_PARTNERS];

  return (
    <section
      aria-label="Authorized Brands"
      className="relative py-14 sm:py-16 bg-[#f8fafc] border-b border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          Authorized Sales &amp; Multi-Brand Service
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-44 bg-gradient-to-r from-[#f8fafc] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-44 bg-gradient-to-l from-[#f8fafc] to-transparent z-10"
        />

        <div className="animate-marquee flex items-center gap-16 sm:gap-24 py-3">
          {track.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              title={brand.name}
              aria-label={brand.name}
              className="flex items-center justify-center text-slate-700 hover:text-slate-950 transition-colors duration-300 shrink-0 cursor-default"
            >
              <BrandLogoSvg name={brand.name} />
              <span className="sr-only">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
