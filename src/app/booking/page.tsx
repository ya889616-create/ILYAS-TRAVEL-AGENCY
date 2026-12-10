import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  listAirlines,
  listDestinations,
  listHotels,
  listPrivateJets,
  listTourPackages,
  listVehicles,
} from '@/lib/repository';
import { BookingClient } from '@/components/BookingClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Booking Checkout & Payment | ILYAS TRAVEL AGENCY',
  description:
    'Complete your national or international tour, airline, private jet, hotel, or Pakistan transport booking with dynamic PKR pricing and secure payment options.',
};

export default function BookingPage() {
  const national = listDestinations({ scope: 'national' });
  const international = listDestinations({ scope: 'international' });
  const packages = listTourPackages();
  const vehicles = listVehicles();
  const airlines = listAirlines();
  const jets = listPrivateJets();
  const hotels = listHotels();

  return (
    <Suspense fallback={<div className="p-12 text-center">Loading Booking Engine...</div>}>
      <BookingClient
        national={national}
        international={international}
        packages={packages}
        vehicles={vehicles}
        airlines={airlines}
        jets={jets}
        hotels={hotels}
      />
    </Suspense>
  );
}
