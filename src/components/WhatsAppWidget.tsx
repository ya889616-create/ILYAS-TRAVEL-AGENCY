'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { useApp } from './AppProvider';
import { buildWhatsAppUrl } from '@/lib/format';

export function WhatsAppWidget() {
  const { settings } = useApp();
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello ILYAS TRAVEL AGENCY! I would like to book a national or international tour.'
  );

  if (waUrl) {
    return (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="no-print fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-2xl ring-2 ring-white/30 hover:bg-emerald-500 transition"
        aria-label="WhatsApp Booking Concierge"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Booking</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact"
      className="no-print fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#0A192F] border border-[#D4AF37] px-4 py-3 text-sm font-bold text-[#E6C86E] shadow-2xl hover:bg-[#D4AF37] hover:text-[#0A192F] transition"
      aria-label="Travel Concierge Support"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Concierge & WhatsApp</span>
    </Link>
  );
}
