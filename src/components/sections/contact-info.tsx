'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MapPin, Mail, Phone, Clock, Building2 } from 'lucide-react';

const ContactInfo = () => {
  const [imgError, setImgError] = useState(false);

  const offices = [
    {
      city: 'Mumbai',
      address: '123 Business Park, Andheri East, Mumbai 400069',
      phone: '+91 85338 99999',
      email: 'mumbai@zawaago.com',
    },
    {
      city: 'Delhi NCR',
      address: '456 Connaught Place, New Delhi 110001',
      phone: '+91 85338 99999',
      email: 'delhi@zawaago.com',
    },
    {
      city: 'Bangalore',
      address: '789 Innovation Center, Whitefield, Bangalore 560066',
      phone: '+91 85338 99999',
      email: 'bangalore@zawaago.com',
    },
    {
      city: 'Hyderabad',
      address: '321 Cyber Tower, HITEC City, Hyderabad 500081',
      phone: '+91 85338 99999',
      email: 'hyderabad@zawaago.com',
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[var(--background)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch mb-14">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--primary)] mb-3">
                Regional Hubs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)] text-balance mb-4">
                Four advisory offices with global delivery reach.
              </h2>
              <p className="text-base text-[var(--muted-foreground)] leading-relaxed mb-8">
                Meet our partners in person at our regional hubs or coordinate distributed transformation programs across Americas, EMEA, and APAC time zones.
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-[var(--foreground)] font-semibold">
                <Clock className="w-4 h-4 text-[var(--primary)]" />
                <span>Advisory Desk Hours</span>
              </div>
              <div className="text-xs text-[var(--muted-foreground)] space-y-1 font-mono-tabular">
                <div>Monday – Friday: 11:00 AM – 5:00 PM IST</div>
                <div>Saturday: 11:00 AM – 3:00 PM IST</div>
                <div>Retained Clients: 24/7 Partner Escalation Line</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-[var(--border)] fallback-media">
              {!imgError ? (
                <Image
                  src="/images/editorial/editorial-digital-atrium.jpg"
                  alt="Zawaago architectural corporate advisory atrium"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Building2 className="w-10 h-10 text-[var(--primary)]" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="font-mono-tabular text-xs text-white/80 mb-1">
                  50+ Countries Served · 4 Regional Headquarters
                </div>
                <div className="font-display text-lg font-semibold">
                  On-site operational audits paired with global remote architecture teams.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Office Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offices.map((office) => (
            <div
              key={office.city}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <h3 className="font-display text-lg font-bold text-[var(--foreground)]">
                  {office.city}
                </h3>
                <MapPin className="w-4 h-4 text-[var(--primary)]" />
              </div>

              <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                {office.address}
              </p>

              <div className="space-y-2 text-xs pt-2">
                <a
                  href={`tel:${office.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-[var(--foreground)] hover:text-[var(--primary)] font-mono-tabular"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                  <span>{office.phone}</span>
                </a>
                <a
                  href={`mailto:${office.email}`}
                  className="flex items-center gap-2 text-[var(--foreground)] hover:text-[var(--primary)]"
                >
                  <Mail className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                  <span>{office.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;