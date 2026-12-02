import { HeaderPill } from "@/components/header-pill";
import { HeroSection } from "@/components/hero-section";
import { ServicesTabs } from "@/components/services-tabs";
import { ManifestoPrecision } from "@/components/manifesto-precision";
import { ReviewsSlider } from "@/components/reviews-slider";
import { FaqCoverage } from "@/components/faq-coverage";
import { CtaMapFooter } from "@/components/cta-map-footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <HeaderPill />
      <main className="flex-1">
        <HeroSection />
        <ServicesTabs />
        <ManifestoPrecision />
        <ReviewsSlider />
        <FaqCoverage />
      </main>
      <CtaMapFooter />
    </div>
  );
}
