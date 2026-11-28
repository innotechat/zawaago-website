'use client';

import React from 'react';
import Link from 'next/link';
import { Linkedin, Mail, ArrowRight } from 'lucide-react';
import { teamMembers } from '@/data';
import { Button } from '@/components/ui/button';

const Team = () => {
  return (
    <section
      id="team"
      className="py-20 lg:py-28 border-b border-[var(--border)] bg-[var(--secondary)]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
              Managing Leadership
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance">
              Partners leading every engagement directly.
            </h2>
          </div>

          <Link href="/contact" className="shrink-0">
            <Button variant="outline" size="md" className="gap-2">
              Inquire About Advisory Roles
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => {
            const initials = member.name
              .split(' ')
              .map((part) => part[0])
              .join('');

            return (
              <article
                key={member.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5 pb-4 border-b border-[var(--border)]">
                    <div className="w-12 h-12 rounded-lg bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center font-display font-bold text-base shrink-0">
                      {initials}
                    </div>
                    <span className="text-xs text-[var(--muted-foreground)] text-right">
                      {member.office}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[var(--foreground)]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[var(--primary)] mt-1 mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-5">
                    {member.bio}
                  </p>
                </div>

                <div>
                  <div className="text-xs text-[var(--muted-foreground)] mb-4 pt-3 border-t border-[var(--border)]">
                    {member.expertise.join(' · ')}
                  </div>

                  <div className="flex items-center gap-2">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="w-9 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    <Link
                      href={`/contact?partner=${encodeURIComponent(member.name)}`}
                      aria-label={`Contact ${member.name}`}
                      className="w-9 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;