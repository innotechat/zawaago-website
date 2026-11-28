'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/data';
import { filterServices } from '@/lib/filters';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const AllServices = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Strategy', 'Operations', 'Technology', 'People', 'Finance', 'Growth'];
  const filteredServices = filterServices(services, activeCategory);

  return (
    <section className="py-16 lg:py-24 border-b border-[var(--border)] bg-[var(--secondary)]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-2">
              Practice Catalog
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Select a domain to review deliverables
            </h2>
          </div>

          {/* Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter consulting practices by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[var(--border)] bg-[var(--card)]"
          >
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  activeCategory === category
                    ? 'bg-[var(--foreground)] text-[var(--background)]'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-7 flex flex-col justify-between hover:border-[var(--foreground)]/25 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 text-xs">
                  <span className="font-mono-tabular font-semibold text-[var(--primary)]">
                    {service.code} · {service.category}
                  </span>
                  <span className="font-mono-tabular text-[var(--muted-foreground)]">
                    {service.outcome}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-7 border-t border-[var(--border)] pt-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[var(--foreground)]/85"
                    >
                      <Check className="w-4 h-4 text-[var(--primary)] mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="block"
              >
                <Button variant="outline" size="md" className="w-full justify-between">
                  <span>Inquire About {service.category}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllServices;