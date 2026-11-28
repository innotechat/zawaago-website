'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const [imgError, setImgError] = useState(false);

  const metrics = [
    {
      value: '+247%',
      label: 'Median 18-Month Client ROI',
      context: 'Across post-engagement audits',
    },
    {
      value: '500+',
      label: 'Enterprise Mandates Delivered',
      context: 'Mid-market to Fortune 500',
    },
    {
      value: '98%',
      label: 'Target Outcome Attainment',
      context: 'Verified against board KPIs',
    },
    {
      value: '50+',
      label: 'Global Markets Served',
      context: 'Americas, EMEA & APAC hubs',
    },
  ];

  return (
    <section className="relative border-b border-[var(--border)] editorial-grid-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* 2-Column Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-4">
                Strategic &amp; Operational Advisory · Global Practice
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-[var(--foreground)] text-balance mb-6">
                Operational rigor for enterprises built to compound.
              </h1>

              <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed max-w-xl mb-8">
                We partner with executive teams to redesign core operating models, modernize legacy technology stacks, and convert strategic plans into measurable income-statement performance.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link href="/contact">
                  <Button variant="gradient" size="lg" className="w-full sm:w-auto gap-2">
                    Schedule Discovery Call
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/case-studies">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Explore Case Studies
                  </Button>
                </Link>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--muted-foreground)]">
              <span>Board &amp; C-Suite Advisory</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span>Industry 4.0 &amp; Cloud Systems</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span>Commercial Due Diligence</span>
            </div>
          </div>

          {/* Right Column: Architectural Boardroom Carrier */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-[var(--border)] fallback-media">
              {!imgError ? (
                <Image
                  src="/images/editorial/hero-boardroom.jpg"
                  alt="Zawaago executive advisory boardroom overlooking financial district"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Building2 className="w-10 h-10 text-[var(--primary)] mb-3" />
                  <span className="font-display font-semibold text-[var(--foreground)]">
                    Zawaago Executive Advisory
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                <p className="text-xs text-white/80 mb-1">
                  Engagement Standard · 90-Day Diagnostic to Execution
                </p>
                <p className="font-display text-sm sm:text-base font-medium text-white">
                  Partner-led strategy teams embedded directly alongside your operating leadership.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantified KPI Strip */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[var(--border)] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-mono-tabular text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[var(--foreground)]">
                {metric.label}
              </div>
              <div className="text-xs text-[var(--muted-foreground)]">
                {metric.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;