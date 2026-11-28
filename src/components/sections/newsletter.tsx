'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { validateEmail } from '@/lib/filters';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="py-20 lg:py-24 bg-[var(--background)]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
              Quarterly Executive Memo
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)] mb-3">
              Receive partner field notes and benchmark research.
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed mb-8">
              Published once per quarter. Zero promotional noise—strictly operational audits, capital allocation frameworks, and sector data.
            </p>

            {subscribedEmail ? (
              <div
                role="status"
                className="rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-[var(--foreground)]">
                    Subscription confirmed for {subscribedEmail}
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)] mt-1">
                    You will receive our next quarterly executive briefing directly in your inbox.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Work email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                    className="flex-1 h-12 px-4 rounded-lg border border-[var(--input)] bg-[var(--background)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                  />
                  <Button type="submit" variant="gradient" size="lg" className="gap-2">
                    Subscribe
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
                {error && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="text-xs text-[var(--destructive)] flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;