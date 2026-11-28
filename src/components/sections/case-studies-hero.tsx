'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CaseStudiesHero = () => {
  const stats = [
    { value: '+300%', label: 'Peak Client ARR Growth' },
    { value: '98%', label: 'Mandate Target Attainment' },
    { value: '500+', label: 'Transformations Completed' },
  ];

  return (
    <section className="border-b border-[var(--border)] editorial-grid-bg py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
              Client Case Studies
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[var(--foreground)] text-balance mb-5">
              Documented impact across five core industries.
            </h1>
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mb-8">
              Examine how leadership teams across technology, manufacturing, retail, healthcare, and financial services resolved structural bottlenecks.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a href="#case-studies">
                <Button variant="gradient" size="lg" className="gap-2">
                  Browse Portfolio
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  Discuss Your Mandate
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5"
              >
                <div className="font-mono-tabular text-2xl font-bold text-[var(--foreground)] mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-[var(--muted-foreground)] leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesHero;