'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutHero = () => {
  const [imgError, setImgError] = useState(false);

  const stats = [
    { value: '2015', label: 'Founded' },
    { value: '500+', label: 'Client Mandates' },
    { value: '98%', label: 'Target Attainment' },
    { value: '50+', label: 'Countries Served' },
  ];

  return (
    <section className="border-b border-[var(--border)] editorial-grid-bg py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-14">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
                About Zawaago Consulting
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[var(--foreground)] text-balance mb-5">
                Independent advisory anchored in operational truth.
              </h1>
              <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed max-w-xl mb-8">
                Founded in 2015, Zawaago unites former strategy principals, industrial engineers, and enterprise software architects to help boards and executives build durable competitive advantages.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5">
                <a href="#team">
                  <Button variant="gradient" size="lg" className="w-full sm:w-auto gap-2">
                    Meet Managing Partners
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
                <Link href="/case-studies">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Review Track Record
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-88 lg:h-full min-h-[320px] rounded-xl overflow-hidden border border-[var(--border)] fallback-media">
              {!imgError ? (
                <Image
                  src="/images/editorial/about-leadership-studio.jpg"
                  alt="Zawaago managing partners reviewing strategic blueprints"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Users className="w-10 h-10 text-[var(--primary)]" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border)] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
                {stat.value}
              </div>
              <div className="text-xs text-[var(--muted-foreground)] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutHero;