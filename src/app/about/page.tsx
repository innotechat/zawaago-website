import { Metadata } from 'next';
import AboutHero from '@/components/sections/about-hero';
import AboutStory from '@/components/sections/about-story';
import Team from '@/components/sections/team';
import Values from '@/components/sections/values';
import CTA from '@/components/sections/cta';

export const metadata: Metadata = {
  title: 'About Us - Zawaago Consulting',
  description: 'Learn about Zawaago Consulting, our mission, values, and the expert team behind your business transformation.',
  openGraph: {
    title: 'About Us - Zawaago Consulting',
    description: 'Learn about Zawaago Consulting, our mission, values, and the expert team behind your business transformation.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <div>
      <AboutHero />
      <AboutStory />
      <Values />
      <Team />
      <CTA />
    </div>
  );
}