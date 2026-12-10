import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { listDestinations, listVehicles } from '@/lib/repository';
import { NationalToursClient } from '@/components/NationalToursClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'National Tours – Explore Pakistan | ILYAS TRAVEL AGENCY',
  description:
    'Book curated tours across 15 Pakistani destinations including Hunza, Skardu, Fairy Meadows, Naran Kaghan, Swat, Neelum Valley, Gwadar, and Pakistan vehicle rentals.',
};

export default function NationalToursPage() {
  const destinations = listDestinations({ scope: 'national' });
  const vehicles = listVehicles();

  return (
    <Suspense fallback={<div className="p-12 text-center">Loading National Tours...</div>}>
      <NationalToursClient destinations={destinations} vehicles={vehicles} />
    </Suspense>
  );
}
