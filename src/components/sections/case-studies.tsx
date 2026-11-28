'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { caseStudies } from '@/data';
import { Button } from '@/components/ui/button';

const CaseStudies = () => {
  const featuredCaseStudies = caseStudies.slice(0, 3);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="py-20 lg:py-28 border-b border-[var(--border)] bg-[var(--secondary)]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
              Verified Client Outcomes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance">
              Mandates measured by revenue, throughput, and margin.
            </h2>
          </div>

          <Link href="/case-studies" className="shrink-0">
            <Button variant="outline" size="md" className="gap-2">
              View All Case Studies
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredCaseStudies.map((study) => (
            <article
              key={study.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden flex flex-col justify-between group hover:border-[var(--foreground)]/25 transition-colors"
            >
              <div>
                {/* 4:3 Editorial Image Frame */}
                <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--border)] fallback-media">
                  {!failedImages[study.id] ? (
                    <Image
                      src={study.image}
                      alt={`${study.title} — ${study.client}`}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [study.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <TrendingUp className="w-8 h-8 text-[var(--primary)]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                    <span className="font-medium">{study.industry}</span>
                    <span className="font-mono-tabular">{study.timeframe}</span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs text-[var(--muted-foreground)] mb-2">
                    {study.client}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[var(--foreground)] leading-snug mb-3 group-hover:text-[var(--primary)] transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed line-clamp-2 mb-6">
                    {study.challenge}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                {/* Quantified Tabular Strip */}
                <div className="grid grid-cols-3 gap-2 py-3.5 px-3 rounded-lg bg-[var(--secondary)]/70 border border-[var(--border)] mb-5">
                  {Object.entries(study.metrics).map(([key, value]) => {
                    const parts = String(value).split(' ');
                    const primaryNum = parts[0];
                    const unit = parts.slice(1).join(' ') || key;
                    return (
                      <div key={key} className="min-w-0">
                        <div className="font-mono-tabular text-sm font-semibold text-[var(--foreground)] whitespace-nowrap">
                          {primaryNum}
                        </div>
                        <div className="text-[11px] text-[var(--muted-foreground)] capitalize truncate">
                          {unit}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Link href={`/case-studies/${study.id}`} className="block">
                  <Button variant="outline" size="sm" className="w-full justify-between">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;