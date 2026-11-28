'use client';

import React from 'react';

const Values = () => {
  const values = [
    {
      code: '01',
      title: 'Empirical Rigor',
      description:
        'Every recommendation is grounded in primary customer economics, operational telemetry, and verifiable financial models.',
    },
    {
      code: '02',
      title: 'Principal Ownership',
      description:
        'Senior partners remain directly accountable from initial diagnostic through final board handover—never handed off to junior teams.',
    },
    {
      code: '03',
      title: 'Intellectual Honesty',
      description:
        'We surface uncomfortable trade-offs early and measure success strictly by income-statement outcomes, not slide volume.',
    },
    {
      code: '04',
      title: 'Pragmatic Modernization',
      description:
        'We deploy proven cloud, automation, and AI systems only where unit economics and team adoption justify the capital.',
    },
    {
      code: '05',
      title: 'Cross-Border Perspective',
      description:
        'Lessons drawn from 50+ global markets inform local execution across manufacturing, SaaS, retail, and financial services.',
    },
    {
      code: '06',
      title: 'Capability Transfer',
      description:
        'We leave client leadership teams stronger, self-sufficient, and equipped with repeatable operating cadences.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 border-b border-[var(--border)] bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
            Operating Principles
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance mb-4">
            Standards that govern every client mandate.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value.code}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-7"
            >
              <div className="font-mono-tabular text-xs font-semibold text-[var(--primary)] mb-3">
                {value.code}
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--foreground)] mb-2.5">
                {value.title}
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;