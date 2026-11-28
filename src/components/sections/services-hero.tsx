'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesHero = () => {
  const pillars = [
    { code: '01', title: 'Strategy & Growth', note: 'Positioning & M&A' },
    { code: '02', title: 'Operations & Supply', note: 'Lean & Throughput' },
    { code: '03', title: 'Technology & AI', note: 'Cloud & Data Systems' },
    { code: '04', title: 'Finance & Org', note: 'Capital & Leadership' },
  ];

  return (
    <section className="border-b border-[var(--border)] editorial-grid-bg py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
              Advisory Practices
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[var(--foreground)] text-balance mb-5">
              Six integrated practices built for execution.
            </h1>
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mb-8">
              From board-level capital allocation to plant-floor process engineering, our partners deliver structured roadmaps and stay embedded through implementation.
            </p>
            <Link href="/contact">
              <Button variant="gradient" size="lg" className="gap-2">
                Scope a Custom Mandate
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5"
              >
                <div className="font-mono-tabular text-xs text-[var(--primary)] mb-2">
                  {pillar.code}
                </div>
                <div className="font-display text-sm font-bold text-[var(--foreground)]">
                  {pillar.title}
                </div>
                <div className="text-xs text-[var(--muted-foreground)] mt-1">
                  {pillar.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;