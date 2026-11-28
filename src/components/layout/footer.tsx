'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';
import { footerLinks, socialLinks } from '@/data';

const Footer = () => {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--secondary)]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Firm Summary */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-5 whitespace-nowrap"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  width="28"
                  height="28"
                  rx="6"
                  className="fill-[var(--foreground)]"
                />
                <path
                  d="M8 9H20L10.5 19H20"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  className="text-[var(--background)]"
                />
              </svg>
              <span className="font-display text-lg font-bold tracking-tight text-[var(--foreground)]">
                Zawaago
              </span>
            </Link>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-6 max-w-sm">
              Strategic management and operational advisory helping leadership teams architect durable growth across global markets.
            </p>

            <div className="space-y-2.5 text-sm text-[var(--muted-foreground)]">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <a
                  href="mailto:info@zawaago.com"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  info@zawaago.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <a
                  href="tel:+918533899999"
                  className="font-mono-tabular hover:text-[var(--foreground)] transition-colors"
                >
                  +91 85338 99999
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <span>Mumbai · Delhi NCR · Bangalore · Hyderabad</span>
              </div>
            </div>
          </div>

          {/* Firm Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-[var(--foreground)] mb-4">
              Firm
            </h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practices Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-[var(--foreground)] mb-4">
              Practices
            </h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Insights & Proof */}
          <div>
            <h3 className="font-display text-sm font-semibold text-[var(--foreground)] mb-4">
              Client Proof
            </h3>
            <ul className="space-y-3 text-sm">
              {footerLinks.resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border)] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--muted-foreground)]">
            © {new Date().getFullYear()} Zawaago Consulting. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-xs">
            {footerLinks.legal.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-9 h-9 rounded-lg border border-[var(--border)] bg-[var(--card)] flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/30 transition-colors"
              >
                {social.icon === 'linkedin' && <Linkedin className="w-4 h-4" />}
                {social.icon === 'twitter' && <Twitter className="w-4 h-4" />}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;