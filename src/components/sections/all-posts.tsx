'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen } from 'lucide-react';
import { blogPosts } from '@/data';
import { filterBlogPosts } from '@/lib/filters';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const AllPosts = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = ['All', 'Technology', 'Leadership', 'Operations', 'Growth'];
  const filteredPosts = filterBlogPosts(blogPosts, activeFilter);

  return (
    <section
      id="articles"
      className="py-16 lg:py-24 border-b border-[var(--border)] bg-[var(--secondary)]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-2">
              Published Briefings
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Filter by practice area
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter briefings by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[var(--border)] bg-[var(--card)]"
          >
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeFilter === category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={cn(
                  'px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  activeFilter === category
                    ? 'bg-[var(--foreground)] text-[var(--background)]'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden flex flex-col justify-between group hover:border-[var(--foreground)]/25 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--border)] fallback-media">
                  {!failedImages[post.id] ? (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-[var(--primary)]" />
                    </div>
                  )}
                </div>

                <div className="p-7">
                  {/* Unboxed Typographic Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)] mb-3">
                    <span className="font-semibold text-[var(--primary)]">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{post.readTime}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[var(--foreground)] leading-snug mb-3 group-hover:text-[var(--primary)] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-7 pb-7 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-4">
                <div className="text-xs">
                  <div className="font-semibold text-[var(--foreground)]">
                    {post.author}
                  </div>
                  <div className="text-[var(--muted-foreground)]">
                    {post.authorRole}
                  </div>
                </div>

                <Link href={`/blog/${post.id}`} className="shrink-0">
                  <Button variant="outline" size="sm" className="gap-1.5">
                    Read Briefing
                    <ArrowRight className="w-3.5 h-3.5" />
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

export default AllPosts;