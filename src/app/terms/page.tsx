import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Zawaago Consulting',
  description: 'Terms of Service for Zawaago Consulting. Read our terms and conditions for using our website and services.',
  openGraph: {
    title: 'Terms of Service - Zawaago Consulting',
    description: 'Terms of Service for Zawaago Consulting. Read our terms and conditions for using our website and services.',
    url: '/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] mb-3">
          Terms of Service
        </h1>
        <p className="text-xs font-mono-tabular text-[var(--muted-foreground)] mb-10 pb-6 border-b border-[var(--border)]">
          Last updated: January 30, 2025
        </p>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-[var(--muted-foreground)]">
          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Agreement to Terms
            </h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Use License
            </h2>
            <p>
              Permission is granted to view and download materials on Zawaago Consulting&apos;s website strictly for internal evaluation and non-commercial reference. This constitutes a limited license, not a transfer of intellectual property title.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Disclaimer &amp; Limitations
            </h2>
            <p>
              Materials published on this website are provided on an &ldquo;as is&rdquo; basis for general executive reference and do not constitute formal legal, tax, or investment advice prior to executing an engagement letter.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Contact Information
            </h2>
            <p>
              Questions regarding these Terms of Service may be directed to{' '}
              <a href="mailto:info@zawaago.com" className="text-[var(--primary)] hover:underline">
                info@zawaago.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}