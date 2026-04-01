import {
  HeroSection,
  ExplainerSection,
  FeaturedSection,
  MethodologySection,
  PlatformFeaturesSection,
  CTASection,
} from '@/components/home';

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--accent)] focus:text-[var(--gray-950)] focus:top-4 focus:left-4 focus:rounded-full focus:text-sm"
      >
        Saltar al contenido principal
      </a>
      <div id="main-content">
        <HeroSection />
        <ExplainerSection />
        <FeaturedSection />
        <MethodologySection />
        <PlatformFeaturesSection />
        <CTASection />
      </div>
    </>
  );
}
