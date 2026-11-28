'use client';

import React from 'react';
import { Mail, Phone, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ContactHero = () => {
  const contactMethods = [
    {
      icon: <Mail className="w-5 h-5 text-[var(--primary)]" />,
      title: 'Direct Advisory Desk',
      value: 'info@zawaago.com',
      description: 'Mandate inquiries answered within 1 business day.',
      href: 'mailto:info@zawaago.com',
      action: 'Send Email',
    },
    {
      icon: <Phone className="w-5 h-5 text-[var(--primary)]" />,
      title: 'Partner Telephone',
      value: '+91 85338 99999',
      description: 'Mon–Fri, 11:00 AM – 5:00 PM IST.',
      href: 'tel:+918533899999',
      action: 'Call Desk',
    },
    {
      icon: <Calendar className="w-5 h-5 text-[var(--primary)]" />,
      title: 'Discovery Scoping',
      value: '30-Minute Session',
      description: 'Confidential review of bottlenecks & timeline.',
      href: '#contact-form',
      action: 'Book Session',
    },
  ];

  return (
    <section className="border-b border-[var(--border)] editorial-grid-bg py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
            Contact Zawaago Consulting
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[var(--foreground)] text-balance mb-5">
            Initiate a confidential scoping conversation.
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            Connect directly with a managing partner across our Mumbai, Delhi NCR, Bangalore, or Hyderabad desks.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {contactMethods.map((method) => (
            <div
              key={method.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--secondary)] border border-[var(--border)] flex items-center justify-center shrink-0">
                    {method.icon}
                  </div>
                  <h2 className="font-display text-base font-bold text-[var(--foreground)]">
                    {method.title}
                  </h2>
                </div>
                <div className="font-mono-tabular text-base font-semibold text-[var(--foreground)] mb-1">
                  {method.value}
                </div>
                <p className="text-xs text-[var(--muted-foreground)] mb-6">
                  {method.description}
                </p>
              </div>

              <a href={method.href} className="block">
                <Button variant="outline" size="sm" className="w-full justify-between">
                  <span>{method.action}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactHero;