import { Metadata } from 'next';
import CaseStudiesHero from '@/components/sections/case-studies-hero';
import AllCaseStudies from '@/components/sections/all-case-studies';
import Results from '@/components/sections/results';
import CTA from '@/components/sections/cta';

export const metadata: Metadata = {
  title: 'Case Studies - Zawaago Consulting',
  description: 'Explore our success stories and see how we\'ve helped businesses achieve remarkable transformations and breakthrough results.',
  openGraph: {
    title: 'Case Studies - Zawaago Consulting',
    description: 'Explore our success stories and see how we\'ve helped businesses achieve remarkable transformations.',
    url: '/case-studies',
  },
};

export default function CaseStudiesPage() {
  return (
    <div>
      <CaseStudiesHero />
      <AllCaseStudies />
      <Results />
      <CTA />
    </div>
  );
}