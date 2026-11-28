'use client';

import React from 'react';
import { caseStudies } from '@/data';

const Results = () => {
  const metrics = [
    {
      value: '$50M+',
      label: 'Client Revenue & Capital Impact',
      description: 'Audited commercial expansion and working capital unlocked.',
    },
    {
      value: '500+',
      label: 'Global Mandates Delivered',
      description: 'Cross-border programs across Americas, EMEA, and APAC.',
    },
    {
      value: '300%',
      label: 'Top-Quartile Growth ROI',
      description: 'Measured within 18 months of engagement launch.',
    },
    {
      value: '25',
      label: 'Industry Recognitions',
      description: 'Operational and digital excellence citations.',
    },
    {
      value: '50%',
      label: 'Median Cycle-Time Reduction',
      description: 'Across automated intake, fulfillment, and treasury workflows.',
    },
    {
      value: '98%',
      label: 'Target Attainment Rate',
      description: 'Engagements meeting or exceeding board-approved KPIs.',
    },
  ];

  const testimonials = caseStudies
    .filter((study) => study.testimonial)
    .slice(0, 3);

  return (
    <section className="py-20 lg:py-28 bg-[var(--background)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
            Audited Impact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance mb-4">
            Verified numbers and executive references.
          </h2>
          <p className="text-base text-[var(--muted-foreground)] leading-relaxed">
            Every engagement is measured against an explicit baseline agreed upon before implementation begins.
          </p>
        </div>

        {/* 6-Cell Benchmark Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-7"
            >
              <div className="font-mono-tabular text-3xl font-bold text-[var(--foreground)] mb-2">
                {metric.value}
              </div>
              <div className="font-display text-base font-semibold text-[var(--foreground)] mb-1.5">
                {metric.label}
              </div>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                {metric.description}
              </p>
            </div>
          ))}
        </div>

        {/* Attributable Executive References */}
        <div className="mb-10">
          <h3 className="font-display text-2xl font-bold text-[var(--foreground)] mb-2">
            Client Leadership Perspectives
          </h3>
          <p className="text-sm text-[var(--muted-foreground)]">
            Direct commentary from operating executives on post-engagement performance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((study) => (
            <blockquote
              key={study.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-7 flex flex-col justify-between"
            >
              <p className="text-sm text-[var(--foreground)]/90 leading-relaxed mb-6">
                &ldquo;{study.testimonial?.quote}&rdquo;
              </p>
              <footer className="pt-4 border-t border-[var(--border)] flex items-end justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-[var(--foreground)]">
                    {study.testimonial?.author}
                  </div>
                  <div className="text-xs text-[var(--muted-foreground)]">
                    {study.testimonial?.role}
                  </div>
                </div>
                <div className="font-mono-tabular text-xs font-semibold text-[var(--primary)] shrink-0">
                  {study.metrics.revenue}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;