'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CTA = () => {
  const commitments = [
    { value: '30 Min', label: 'Diagnostic Call', note: 'Direct partner scoping' },
    { value: '< 2 Hrs', label: 'Initial Response', note: 'Business day SLA' },
    { value: '98%', label: 'Target Attainment', note: 'Audited client outcomes' },
    { value: '4.9 / 5', label: 'Client Rating', note: 'Post-mandate review' },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border)] bg-[#0f172a] dark:bg-[#111827] text-white p-8 sm:p-12 lg:p-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-blue-400 mb-3">
                Engage Zawaago Advisory
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-4">
                Turn strategic priorities into verified operational results.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-xl mb-8">
                Schedule a confidential 30-minute scoping session with a managing partner to review your operational bottlenecks, capital roadmap, or transformation timeline.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 mb-8">
                <Link href="/contact">
                  <Button variant="gradient" size="lg" className="w-full sm:w-auto gap-2">
                    <Calendar className="w-4 h-4" />
                    Schedule Discovery Call
                  </Button>
                </Link>
                <a href="mailto:info@zawaago.com">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto gap-2 border-slate-700 text-slate-100 hover:bg-slate-800 hover:border-slate-600"
                  >
                    <Mail className="w-4 h-4" />
                    info@zawaago.com
                  </Button>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <a
                  href="tel:+918533899999"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors font-mono-tabular"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  +91 85338 99999
                </a>
                <span aria-hidden="true">·</span>
                <span>Advisory desks in Mumbai, Delhi NCR, Bangalore &amp; Hyderabad</span>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {commitments.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
                >
                  <div className="font-mono-tabular text-2xl font-semibold text-white mb-1">
                    {item.value}
                  </div>
                  <div className="text-sm font-medium text-slate-200">{item.label}</div>
                  <div className="text-xs text-slate-400 mt-1">{item.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;