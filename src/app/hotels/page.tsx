import React from 'react';
import type { Metadata } from 'next';
import { listHotels } from '@/lib/repository';
import { HotelsClient } from '@/components/HotelsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Luxury Hotels & Suites | ILYAS TRAVEL AGENCY',
  description:
    'Book Standard, Deluxe, Luxury, and Family suites across Pakistan and global destinations with 24/7 reception, breakfast, Wi-Fi, and concierge care.',
};

export default function HotelsPage() {
  const hotels = listHotels();
  return <HotelsClient hotels={hotels} />;
}
