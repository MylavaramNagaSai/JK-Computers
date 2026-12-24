import HeroSection from "@/components/modules/home/HeroSection";
import TrustBanner from "@/components/modules/home/TrustBanner";
import BrandMarquee from "@/components/modules/home/BrandMarquee";
import ServicesGrid from "@/components/modules/home/ServicesGrid";
import RepairJourney from "@/components/modules/home/RepairJourney";
import DellPromo from "@/components/modules/home/DellPromo";
import BranchSelector from "@/components/modules/home/BranchSelector";
import TeamSection from "@/components/modules/home/TeamSection";
import ScrollReveal from "@/components/common/ScrollReveal";

export default function HomePage() {
  return (
    <main className="relative bg-slate-950">
      {/* Pinned Full-Screen Video Hero */}
      <HeroSection />

      {/* Rising Light Curtain Sheet */}
      <div className="relative z-10 bg-[#f8fafc] rounded-t-[36px] sm:rounded-t-[48px] shadow-[0_-28px_80px_-12px_rgba(2,6,23,0.55)]">
        <TrustBanner />
        <ScrollReveal>
          <BrandMarquee />
        </ScrollReveal>

        {/* Sticky 7-Slide PowerPoint Deck */}
        <ServicesGrid />

        {/* Multi-Directional Stacked Repair Journey */}
        <RepairJourney />

        {/* Dell Exclusive Showcase & One-by-One Interior Gallery */}
        <DellPromo />

        {/* Store 01 (Main Store) & Store 03 (VRC Centre) */}
        <BranchSelector />

        {/* Founder Bio, Total Team Strength & Workers Directory (Right Above Footer) */}
        <TeamSection />
      </div>
    </main>
  );
}
