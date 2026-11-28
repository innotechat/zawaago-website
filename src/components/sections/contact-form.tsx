'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { validateContactSubmission, type ContactInput } from '@/lib/filters';

const ContactForm = () => {
  const [formData, setFormData] = useState<ContactInput>({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [submittedDetails, setSubmittedDetails] = useState<ContactInput | null>(null);

  const services = [
    'Strategic Planning',
    'Operational Excellence',
    'Digital Transformation',
    'Organizational Development',
    'Financial Advisory',
    'Market Expansion',
    'Other',
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactInput]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactSubmission(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedDetails({ ...formData });
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      service: '',
      message: '',
    });
  };

  return (
    <section
      id="contact-form"
      className="py-16 lg:py-24 border-b border-[var(--border)] bg-[var(--secondary)]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-7 sm:p-10">
              <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-2">
                Mandate Brief
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)] mb-2">
                Submit an inquiry
              </h2>
              <p className="text-sm text-[var(--muted-foreground)] mb-8">
                Share your scope and target timeline. A managing partner will respond within one business day.
              </p>

              {submittedDetails ? (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--foreground)]">
                        Inquiry received from {submittedDetails.name}
                      </h3>
                      <p className="text-sm text-[var(--muted-foreground)] mt-1">
                        Our {submittedDetails.service} desk will reach out to{' '}
                        <span className="font-medium text-[var(--foreground)]">
                          {submittedDetails.email}
                        </span>{' '}
                        within two business hours.
                      </p>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSubmittedDetails(null)}
                    >
                      Submit Another Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--foreground)] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Elena Rostova"
                        className="w-full h-11 px-3.5 rounded-lg border border-[var(--input)] bg-[var(--background)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[var(--destructive)] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--foreground)] mb-2"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="name@enterprise.com"
                        className="w-full h-11 px-3.5 rounded-lg border border-[var(--input)] bg-[var(--background)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[var(--destructive)] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-[var(--foreground)] mb-2"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        className="w-full h-11 px-3.5 rounded-lg border border-[var(--input)] bg-[var(--background)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[var(--foreground)] mb-2"
                      >
                        Telephone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+91 98200 00000"
                        className="w-full h-11 px-3.5 rounded-lg border border-[var(--input)] bg-[var(--background)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[var(--destructive)] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-[var(--foreground)] mb-2"
                    >
                      Practice Area *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      className="w-full h-11 px-3.5 rounded-lg border border-[var(--input)] bg-[var(--background)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                    >
                      <option value="">Select a consulting practice</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-[var(--destructive)] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--foreground)] mb-2"
                    >
                      Mandate Scope &amp; Objectives *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Outline your primary operational bottleneck, timeline, or target metric..."
                      className="w-full p-3.5 rounded-lg border border-[var(--input)] bg-[var(--background)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[var(--destructive)] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <Button type="submit" variant="gradient" size="lg" className="w-full gap-2">
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Right Side Advisory Expectations */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-7">
              <h3 className="font-display text-lg font-bold text-[var(--foreground)] mb-4">
                What Happens Next
              </h3>
              <div className="space-y-4">
                {[
                  {
                    step: '01',
                    title: 'Partner Review',
                    desc: 'Your brief is routed directly to the relevant practice lead.',
                  },
                  {
                    step: '02',
                    title: '30-Minute Discovery',
                    desc: 'Confidential scoping call to validate constraints and baselines.',
                  },
                  {
                    step: '03',
                    title: 'Diagnostic Proposal',
                    desc: 'Fixed-scope 2-week diagnostic plan with explicit deliverables.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 pb-4 border-b border-[var(--border)] last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--primary)] mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[var(--foreground)]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--muted-foreground)] mt-0.5 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-7">
              <h3 className="font-display text-lg font-bold text-[var(--foreground)] mb-4">
                Advisory Benchmarks
              </h3>
              <ul className="space-y-3 text-sm text-[var(--muted-foreground)]">
                {[
                  '10+ years of cross-industry turnaround execution',
                  '500+ engagements delivered across 50+ countries',
                  '98% client target outcome attainment',
                  'Partner-led teams from diagnostic through handover',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;