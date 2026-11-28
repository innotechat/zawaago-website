import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Zawaago Consulting',
  description: 'Privacy Policy for Zawaago Consulting. Learn how we collect, use, and protect your personal information.',
  openGraph: {
    title: 'Privacy Policy - Zawaago Consulting',
    description: 'Privacy Policy for Zawaago Consulting. Learn how we collect, use, and protect your personal information.',
    url: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] mb-3">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono-tabular text-[var(--muted-foreground)] mb-10 pb-6 border-b border-[var(--border)]">
          Last updated: January 30, 2025
        </p>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-[var(--muted-foreground)]">
          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Introduction
            </h2>
            <p>
              Zawaago Consulting (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and engage our advisory services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Information We Collect
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-semibold text-[var(--foreground)] mb-1">
                  Personal Information
                </h3>
                <p>
                  We collect business contact details such as name, work email address, telephone number, organization name, and mandate scope when you submit an inquiry or subscribe to our quarterly briefings.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[var(--foreground)] mb-1">
                  Usage Information
                </h3>
                <p>
                  We collect technical telemetry such as browser type, device viewport, and page navigation patterns to maintain reliability and accessibility.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To evaluate and respond to consulting inquiries</li>
              <li>To deliver executive briefings when requested</li>
              <li>To improve site performance and content clarity</li>
              <li>To comply with applicable legal and regulatory obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Data Protection &amp; Your Rights
            </h2>
            <p>
              We apply strict organizational and technical controls to protect client and visitor records. To request access, correction, or deletion of your data, contact us at{' '}
              <a href="mailto:info@zawaago.com" className="text-[var(--primary)] hover:underline">
                info@zawaago.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Contact Us
            </h2>
            <div className="space-y-1">
              <p>Email: info@zawaago.com</p>
              <p>Telephone: +91 85338 99999</p>
              <p>Regional Desk: 123 Business Park, Andheri East, Mumbai 400069</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}