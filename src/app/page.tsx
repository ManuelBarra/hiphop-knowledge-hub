import {
  HeroSection,
  ExplainerSection,
  MethodologySection,
  TaglineSection,
  FeaturedSection,
  PlatformFeaturesSection,
  AboutSection,
  MindsetSection,
  DoForLoveSection,
  CTASection,
} from '@/components/home';

export default function HomePage() {
  return (
    <div className="relative">
      <HeroSection />
      <ExplainerSection />
      <MethodologySection />
      <TaglineSection />
      <FeaturedSection />
      <PlatformFeaturesSection />
      <AboutSection />
      <MindsetSection />
      <DoForLoveSection />
      <CTASection />
    </div>
  );
}
