import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { blogPosts } from '@/data';
import CTA from '@/components/sections/cta';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const post = blogPosts.find((item) => item.id === id);
  if (!post) return { title: 'Briefing Not Found - Zawaago Consulting' };
  return {
    title: `${post.title} - Zawaago Consulting`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = blogPosts.find((item) => item.id === id);
  if (!post) notFound();

  return (
    <div>
      <article>
        <section className="border-b border-[var(--border)] editorial-grid-bg py-14 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Executive Briefings
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)] mb-4">
              <span className="font-semibold text-[var(--primary)]">
                {post.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {new Date(post.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{post.readTime}</span>
            </div>

            <h1 className="font-display text-[clamp(2rem,3.6vw,3.125rem)] font-bold tracking-tight leading-[1.12] text-[var(--foreground)] text-balance mb-6">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed mb-8">
              {post.excerpt}
            </p>

            <div className="text-xs text-[var(--muted-foreground)] pb-8 border-b border-[var(--border)] mb-8">
              By <strong className="text-[var(--foreground)]">{post.author}</strong> — {post.authorRole}
            </div>

            <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[var(--border)] fallback-media">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-[var(--background)] border-b border-[var(--border)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-8 space-y-6 text-base text-[var(--foreground)]/90 leading-relaxed">
              {post.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <aside className="md:col-span-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
                <h2 className="font-display text-sm font-bold text-[var(--foreground)] mb-4">
                  Key Takeaways
                </h2>
                <ul className="space-y-3">
                  {post.keyTakeaways.map((takeaway) => (
                    <li
                      key={takeaway}
                      className="flex items-start gap-2.5 text-xs text-[var(--muted-foreground)] leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </article>

      <CTA />
    </div>
  );
}
