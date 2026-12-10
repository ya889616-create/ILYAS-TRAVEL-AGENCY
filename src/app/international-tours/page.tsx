import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { listDestinations } from '@/lib/repository';
import { InternationalToursClient } from '@/components/InternationalToursClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'International Tours – 10 Premium Countries | ILYAS TRAVEL AGENCY',
  description:
    'Luxury international tour packages from Pakistan to Switzerland, UK, USA, France, Japan, Maldives, UAE, Qatar, Saudi Arabia, and Turkey.',
};

export default function InternationalToursPage() {
  const countries = listDestinations({ scope: 'international' });
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading International Tours...</div>}>
      <InternationalToursClient countries={countries} />
    </Suspense>
  );
}
