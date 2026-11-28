'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Process = () => {
  const steps = [
    {
      phase: '01',
      window: 'Weeks 1–2',
      title: 'Diagnostic & Baseline',
      description:
        'Audit unit economics, system logs, and stakeholder workflows to isolate the exact constraints limiting margin or velocity.',
      deliverables: [
        'Executive & operator interviews',
        'P&L and cohort unit-economics audit',
        'Bottleneck & risk register',
      ],
    },
    {
      phase: '02',
      window: 'Weeks 3–4',
      title: 'Architecture & Roadmap',
      description:
        'Design the target operating model, sequence capital investments, and lock measurable 90-day governance milestones.',
      deliverables: [
        'Target operating model blueprint',
        'Sequenced 12-week execution plan',
        'Owner-assigned KPI scorecard',
      ],
    },
    {
      phase: '03',
      window: 'Weeks 5–8',
      title: 'Embedded Execution',
      description:
        'Work directly alongside engineering, plant, or commercial leads to deploy process automation and team cadences.',
      deliverables: [
        'Workflow & system implementation',
        'Cross-functional team enablement',
        'Weekly milestone governance',
      ],
    },
    {
      phase: '04',
      window: 'Weeks 9–12',
      title: 'Verification & Handover',
      description:
        'Validate realized financial gains against baseline metrics and transition full ownership to internal leadership.',
      deliverables: [
        'Post-launch KPI verification',
        'Internal playbook documentation',
        'Quarterly board review cadence',
      ],
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
            Engagement Methodology
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance mb-4">
            A 12-week cadence from diagnostic to verified handover.
          </h2>
          <p className="text-base text-[var(--muted-foreground)] leading-relaxed">
            Every mandate follows four disciplined phases designed to minimize operational disruption while locking in measurable outcomes early.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {steps.map((step) => (
            <div
              key={step.phase}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4 pb-3 border-b border-[var(--border)]">
                  <span className="font-mono-tabular font-semibold text-[var(--primary)]">
                    Phase {step.phase}
                  </span>
                  <span className="font-mono-tabular text-[var(--muted-foreground)]">
                    {step.window}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--foreground)] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-5">
                  {step.description}
                </p>
              </div>

              <ul className="space-y-2 border-t border-[var(--border)] pt-4">
                {step.deliverables.map((item) => (
                  <li
                    key={item}
                    className="text-xs text-[var(--foreground)]/85 flex items-center gap-2"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-[var(--primary)] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--secondary)]/60 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-[var(--foreground)] mb-1">
              Ready to schedule your 2-week diagnostic?
            </h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              Share your mandate scope and receive a structured timeline within one business day.
            </p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button variant="gradient" size="lg" className="gap-2">
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Process;