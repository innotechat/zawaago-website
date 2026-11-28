'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BlogHero = () => {
  const topics = [
    { name: 'Technology & AI Architecture', count: 'Enterprise Systems' },
    { name: 'Capital & Operating Cadence', count: 'Board Governance' },
    { name: 'Margin & Supply Chain Audits', count: 'Operational Rigor' },
  ];

  return (
    <section className="border-b border-[var(--border)] editorial-grid-bg py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
              Executive Briefings
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[var(--foreground)] text-balance mb-5">
              Field research and operational analysis.
            </h1>
            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mb-8">
              Quarterly memos and diagnostic playbooks written directly by our managing partners across technology, operations, and corporate finance.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a href="#articles">
                <Button variant="gradient" size="lg" className="gap-2">
                  Browse Briefings
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <a href="#newsletter">
                <Button variant="outline" size="lg">
                  Subscribe to Quarterly Memo
                </Button>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            {topics.map((topic, index) => (
              <div
                key={topic.name}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 py-4 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-display text-sm font-bold text-[var(--foreground)]">
                    {topic.name}
                  </div>
                  <div className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    {topic.count}
                  </div>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-[var(--primary)]">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;