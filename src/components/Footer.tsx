'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useApp } from './AppProvider';
import { buildWhatsAppUrl } from '@/lib/format';

export function Footer() {
  const { settings, t } = useApp();
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello ILYAS TRAVEL AGENCY, I would like assistance planning a tour.'
  );

  return (
    <footer className="no-print border-t border-[#D4AF37]/30 bg-[#06101f] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37] bg-[#0A192F] font-serif-display text-lg font-bold text-[#D4AF37]">
              IT
            </div>
            <div>
              <h3 className="font-serif-display text-lg font-bold text-white">{settings.companyName}</h3>
              <p className="text-xs text-[#D4AF37]">{settings.tagline}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Premier national and international travel architects serving Pakistan and global luxury routes with bespoke itineraries, licensed aviation access, and VIP hospitality.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/national-tours" className="hover:text-white transition">{t.nav.national}</Link></li>
            <li><Link href="/international-tours" className="hover:text-white transition">{t.nav.international}</Link></li>
            <li><Link href="/airlines" className="hover:text-white transition">{t.nav.airlines}</Link></li>
            <li><Link href="/private-jets" className="hover:text-white transition">{t.nav.privateJets}</Link></li>
            <li><Link href="/hotels" className="hover:text-white transition">{t.nav.hotels}</Link></li>
            <li><Link href="/packages" className="hover:text-white transition">{t.nav.packages}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Company & Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white transition">{t.nav.about}</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">{t.nav.contact}</Link></li>
            <li><Link href="/booking" className="hover:text-white transition">Complete Booking Checkout</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition">Terms & Conditions</Link></li>
            <li><Link href="/cancellation-policy" className="hover:text-white transition">Cancellation & Refund Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Concierge Desk</h4>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{settings.phone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{settings.email}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{settings.officeAddress}</span>
            </li>
          </ul>
          <div className="mt-4">
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.sections.whatsappBook}</span>
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 px-4 py-2 text-xs font-semibold text-[#E6C86E] hover:bg-[#D4AF37] hover:text-[#0A192F] transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Contact Concierge</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {settings.companyName}. {settings.tagline} All rights reserved.
      </div>
    </footer>
  );
}
