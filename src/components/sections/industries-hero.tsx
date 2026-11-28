'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { industries } from '@/data';
import { Button } from '@/components/ui/button';

const IndustriesHero = () => {
  return (
    <section className="border-b border-[var(--border)] editorial-grid-bg py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
            Sector Expertise
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[var(--foreground)] text-balance mb-5">
            Specialized domain depth across five core industries.
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed mb-8">
            Generic playbooks fail when regulatory rules, unit economics, and capital cycles differ by sector. Our practices pair functional rigor with deep industry operating benchmarks.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="#industries">
              <Button variant="gradient" size="lg" className="gap-2">
                Explore Sector Practices
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <Link href="/case-studies">
              <Button variant="outline" size="lg">
                View Sector Outcomes
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {industries.map((industry) => (
            <a
              key={industry.id}
              href={`#${industry.id}`}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 hover:border-[var(--foreground)]/25 transition-colors block"
            >
              <div className="font-display text-base font-bold text-[var(--foreground)] mb-1">
                {industry.name}
              </div>
              <div className="font-mono-tabular text-xs text-[var(--primary)]">
                {industry.benchmark}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;