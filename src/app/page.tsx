import Hero from '@/components/sections/hero';
import ServicesPreview from '@/components/sections/services-preview';
import CaseStudies from '@/components/sections/case-studies';
import CTA from '@/components/sections/cta';

export default function Home() {
  return (
    <div>
      <Hero />
      <ServicesPreview />
      <CaseStudies />
      <CTA />
    </div>
  );
}