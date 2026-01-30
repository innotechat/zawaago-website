import { Metadata } from 'next';
import IndustriesHero from '@/components/sections/industries-hero';
import AllIndustries from '@/components/sections/all-industries';
import CTA from '@/components/sections/cta';

export const metadata: Metadata = {
  title: 'Industries - Zawaago Consulting',
  description: 'Explore our industry-specific consulting expertise across technology, manufacturing, retail, healthcare, and financial services.',
  openGraph: {
    title: 'Industries - Zawaago Consulting',
    description: 'Explore our industry-specific consulting expertise across technology, manufacturing, retail, healthcare, and financial services.',
    url: '/industries',
  },
};

export default function IndustriesPage() {
  return (
    <div>
      <IndustriesHero />
      <AllIndustries />
      <CTA />
    </div>
  );
}