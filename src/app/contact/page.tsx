import { Metadata } from 'next';
import ContactHero from '@/components/sections/contact-hero';
import ContactForm from '@/components/sections/contact-form';
import ContactInfo from '@/components/sections/contact-info';
import CTA from '@/components/sections/cta';

export const metadata: Metadata = {
  title: 'Contact Us - Zawaago Consulting',
  description: 'Get in touch with Zawaago Consulting for expert business consulting services. Schedule your free consultation today.',
  openGraph: {
    title: 'Contact Us - Zawaago Consulting',
    description: 'Get in touch with Zawaago Consulting for expert business consulting services. Schedule your free consultation today.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div>
      <ContactHero />
      <ContactForm />
      <ContactInfo />
      <CTA />
    </div>
  );
}