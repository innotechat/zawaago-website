import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy - Zawaago Consulting',
  description: 'Cookie Policy for Zawaago Consulting. Learn how we use cookies and similar technologies on our website.',
  openGraph: {
    title: 'Cookie Policy - Zawaago Consulting',
    description: 'Cookie Policy for Zawaago Consulting. Learn how we use cookies and similar technologies on our website.',
    url: '/cookies',
  },
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] mb-3">
          Cookie Policy
        </h1>
        <p className="text-xs font-mono-tabular text-[var(--muted-foreground)] mb-10 pb-6 border-b border-[var(--border)]">
          Last updated: January 30, 2025
        </p>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-[var(--muted-foreground)]">
          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              What Are Cookies
            </h2>
            <p>
              Cookies are small text files stored on your device when you visit a website. They help preserve display preferences such as color theme and improve overall site reliability.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              How We Use Cookies
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Essential cookies: Required for core navigation and form integrity</li>
              <li>Preference cookies: Remember your selected light or dark theme</li>
              <li>Performance cookies: Help us identify and resolve slow page routes</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Managing Cookies
            </h2>
            <p>
              You may configure your browser to block or clear cookies at any time. Disabling essential preference storage may reset your theme selection between visits.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
              Contact Us
            </h2>
            <div className="space-y-1">
              <p>Email: privacy@zawaago.com</p>
              <p>Telephone: +91 85338 99999</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}