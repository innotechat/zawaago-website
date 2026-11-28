'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data';
import { Button } from '@/components/ui/button';

const ServicesPreview = () => {
  const featuredServices = services.slice(0, 3);
  const secondaryServices = services.slice(3, 6);

  return (
    <section className="py-20 lg:py-28 border-b border-[var(--border)] bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Lead */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
              Core Advisory Practices
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance mb-5">
              Structured capabilities built for measurable P&amp;L impact.
            </h2>
            <p className="text-base text-[var(--muted-foreground)] leading-relaxed mb-8">
              Rather than delivering static slide decks, our partners co-architect execution roadmaps across strategy, plant operations, enterprise technology, and capital discipline.
            </p>

            {/* Compact Index of Remaining Practices */}
            <div className="border-t border-[var(--border)] pt-6 mb-8 space-y-3">
              <p className="text-xs font-semibold text-[var(--foreground)]">
                Additional Specialized Practices
              </p>
              {secondaryServices.map((item) => (
                <Link
                  key={item.id}
                  href={`/services#${item.id}`}
                  className="flex items-center justify-between py-2 border-b border-[var(--border)]/70 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors group"
                >
                  <span>
                    <span className="font-mono-tabular text-xs text-[var(--primary)] mr-2.5">
                      {item.code}.
                    </span>
                    {item.title}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>

            <Link href="/services">
              <Button variant="outline" size="lg" className="gap-2">
                View All Six Practices
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Right Asymmetric Bento Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {featuredServices.map((service, index) => (
              <div
                key={service.id}
                className={`rounded-xl border border-[var(--border)] bg-[var(--card)] p-7 flex flex-col justify-between transition-colors hover:border-[var(--foreground)]/25 ${
                  index === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
                    <span className="font-mono-tabular font-semibold text-[var(--primary)] whitespace-nowrap">
                      {service.code} · {service.category}
                    </span>
                    <span className="font-mono-tabular text-[var(--muted-foreground)] whitespace-nowrap">
                      {service.outcome.split(' ').slice(0, 3).join(' ')}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--foreground)] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul
                    className={`grid gap-2 mb-6 ${
                      index === 0 ? 'sm:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {service.features.slice(0, index === 0 ? 4 : 3).map((feature) => (
                      <li
                        key={feature}
                        className="text-xs text-[var(--foreground)]/85 flex items-center gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1 h-1 rounded-full bg-[var(--primary)] shrink-0"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--border)]">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center text-sm font-semibold text-[var(--primary)] hover:underline underline-offset-4 gap-1.5"
                  >
                    Explore Practice Scope
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;