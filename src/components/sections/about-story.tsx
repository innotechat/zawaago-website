'use client';

import React from 'react';

const AboutStory = () => {
  const timeline = [
    {
      year: '2015',
      title: 'Firm Founding',
      description:
        'Established to bring senior partner-level strategy and unit-economics discipline directly to high-growth mid-market companies.',
    },
    {
      year: '2018',
      title: 'Multi-Hub Expansion',
      description:
        'Opened dedicated operations and supply-chain advisory desks across Mumbai, Delhi NCR, and Bangalore.',
    },
    {
      year: '2020',
      title: 'Digital Architecture Practice',
      description:
        'Launched enterprise cloud and omnichannel transformation teams, guiding 100+ organizations through rapid commerce shifts.',
    },
    {
      year: '2023',
      title: 'Cross-Border Scale',
      description:
        'Expanded delivery across 50+ countries, supporting post-merger integrations and multi-plant Industry 4.0 rollouts.',
    },
    {
      year: '2025',
      title: 'Applied AI & Decision Systems',
      description:
        'Integrated governed enterprise data pipelines and decision automation into core operational turnarounds.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 border-b border-[var(--border)] bg-[var(--secondary)]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
            Ten-Year Progression
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance mb-4">
            A decade of building operational leverage.
          </h2>
          <p className="text-base text-[var(--muted-foreground)] leading-relaxed">
            Our practice evolved alongside the complexity of our clients—moving from advisory blueprints to full-cycle execution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
          {timeline.map((item) => (
            <div
              key={item.year}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono-tabular text-sm font-semibold text-[var(--primary)] pb-3 mb-4 border-b border-[var(--border)]">
                  {item.year}
                </div>
                <h3 className="font-display text-base font-bold text-[var(--foreground)] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutStory;