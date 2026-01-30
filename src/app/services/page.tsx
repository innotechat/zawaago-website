import { Metadata } from 'next';
import ServicesHero from '@/components/sections/services-hero';
import AllServices from '@/components/sections/all-services';
import Process from '@/components/sections/process';
import CTA from '@/components/sections/cta';

export const metadata: Metadata = {
  title: 'Services - Zawaago Consulting',
  description: 'Explore our comprehensive consulting services including strategic planning, operational excellence, digital transformation, and more.',
  openGraph: {
    title: 'Services - Zawaago Consulting',
    description: 'Explore our comprehensive consulting services including strategic planning, operational excellence, digital transformation, and more.',
    url: '/services',
  },
};

export default function ServicesPage() {
  return (
    <div>
      <ServicesHero />
      <AllServices />
      <Process />
      <CTA />
    </div>
  );
}