import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { caseStudies } from '@/data';
import { Button } from '@/components/ui/button';
import CTA from '@/components/sections/cta';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ id: study.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const study = caseStudies.find((item) => item.id === id);
  if (!study) return { title: 'Case Study Not Found - Zawaago Consulting' };
  return {
    title: `${study.title} - Zawaago Consulting`,
    description: study.challenge,
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { id } = await params;
  const study = caseStudies.find((item) => item.id === id);
  if (!study) notFound();

  return (
    <div>
      <section className="border-b border-[var(--border)] editorial-grid-bg py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Case Studies
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)] mb-4">
            <span className="font-semibold text-[var(--primary)]">{study.industry}</span>
            <span aria-hidden="true">·</span>
            <span>{study.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{study.timeframe}</span>
          </div>

          <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold tracking-tight leading-[1.1] text-[var(--foreground)] text-balance mb-8">
            {study.title}
          </h1>

          <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[var(--border)] fallback-media mb-10">
            <Image
              src={study.image}
              alt={study.title}
              fill
              priority
              referrerPolicy="no-referrer"
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 p-6 rounded-xl border border-[var(--border)] bg-[var(--card)]">
            {Object.entries(study.metrics).map(([key, value]) => (
              <div key={key}>
                <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
                  {value}
                </div>
                <div className="text-xs text-[var(--muted-foreground)] capitalize mt-1">
                  {key}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[var(--background)] border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7 space-y-10">
            <div>
              <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
                01. Operational Challenge
              </h2>
              <p className="text-base text-[var(--muted-foreground)] leading-relaxed">
                {study.challenge}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[var(--foreground)] mb-3">
                02. Architecture &amp; Execution
              </h2>
              <p className="text-base text-[var(--muted-foreground)] leading-relaxed">
                {study.solution}
              </p>
            </div>

            {study.testimonial && (
              <blockquote className="rounded-xl border border-[var(--border)] bg-[var(--secondary)]/50 p-7">
                <p className="text-base text-[var(--foreground)] leading-relaxed mb-4">
                  &ldquo;{study.testimonial.quote}&rdquo;
                </p>
                <footer className="text-xs text-[var(--muted-foreground)]">
                  <strong className="text-[var(--foreground)]">
                    {study.testimonial.author}
                  </strong>{' '}
                  — {study.testimonial.role}
                </footer>
              </blockquote>
            )}
          </div>

          <div className="md:col-span-5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-7">
              <h2 className="font-display text-lg font-bold text-[var(--foreground)] mb-5">
                Verified Outcomes
              </h2>
              <ul className="space-y-3.5 mb-7">
                {study.results.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-2.5 text-sm text-[var(--foreground)]/90"
                  >
                    <Check className="w-4 h-4 text-[var(--primary)] mt-0.5 shrink-0" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="block">
                <Button variant="gradient" size="lg" className="w-full gap-2">
                  Scope a Similar Mandate
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
