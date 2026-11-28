'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Building2 } from 'lucide-react';
import { industries } from '@/data';
import { Button } from '@/components/ui/button';

const AllIndustries = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="industries"
      className="py-16 lg:py-24 border-b border-[var(--border)] bg-[var(--secondary)]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-2">
            Industry Practices
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
            Tailored transformation mandates by vertical
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-7 mb-16">
          {industries.map((industry, index) => (
            <article
              key={industry.id}
              id={industry.id}
              className={`rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden flex flex-col justify-between ${
                index === industries.length - 1 && industries.length % 2 === 1
                  ? 'lg:col-span-2'
                  : ''
              }`}
            >
              <div
                className={
                  index === industries.length - 1 && industries.length % 2 === 1
                    ? 'grid lg:grid-cols-12'
                    : ''
                }
              >
                <div
                  className={`relative overflow-hidden border-b border-[var(--border)] fallback-media ${
                    index === industries.length - 1 && industries.length % 2 === 1
                      ? 'lg:col-span-5 lg:border-b-0 lg:border-r aspect-[16/10] lg:aspect-auto min-h-[240px]'
                      : 'aspect-[16/9]'
                  }`}
                >
                  {!failedImages[industry.id] ? (
                    <Image
                      src={industry.image}
                      alt={industry.name}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [industry.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-[var(--primary)]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="absolute bottom-3.5 left-5 font-mono-tabular text-xs font-medium text-white">
                    {industry.benchmark}
                  </div>
                </div>

                <div
                  className={`p-7 flex flex-col justify-between ${
                    index === industries.length - 1 && industries.length % 2 === 1
                      ? 'lg:col-span-7'
                      : ''
                  }`}
                >
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[var(--foreground)] mb-3">
                      {industry.name}
                    </h3>
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-5">
                      {industry.description}
                    </p>

                    <div className="text-xs text-[var(--foreground)]/85 pb-5 mb-5 border-b border-[var(--border)]">
                      <span className="font-semibold text-[var(--foreground)] mr-2">
                        Core Scope:
                      </span>
                      <span>{industry.services.join(' · ')}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {industry.caseStudies[0] && (
                      <Link href={`/case-studies/${industry.caseStudies[0]}`}>
                        <Button variant="outline" size="sm" className="gap-1.5">
                          View Case Study
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    )}
                    <Link
                      href={`/contact?service=${encodeURIComponent(industry.name)}`}
                    >
                      <Button variant="ghost" size="sm">
                        Speak With Sector Lead
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Cross-Sector Mandate Banner */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-[var(--foreground)] mb-1">
              Operating in an adjacent or specialized sector?
            </h3>
            <p className="text-sm text-[var(--muted-foreground)] max-w-2xl">
              Our cross-functional methodologies adapt across energy, logistics, media, and B2B industrial distribution.
            </p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button variant="gradient" size="lg" className="gap-2">
              Discuss Your Sector
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AllIndustries;