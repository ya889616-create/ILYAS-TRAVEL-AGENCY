import React from 'react';
import type { Metadata } from 'next';
import { listAirlines, listFoodItems } from '@/lib/repository';
import { AirlinesClient } from '@/components/AirlinesClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'International Airlines Booking | ILYAS TRAVEL AGENCY',
  description:
    'Book Economy, Business, and First Class flight requests with Qatar Airways, PIA, Emirates, Etihad, Turkish Airlines, Saudia, and British Airways.',
};

export default function AirlinesPage() {
  const airlines = listAirlines();
  const foodItems = listFoodItems();
  return <AirlinesClient airlines={airlines} foodItems={foodItems} />;
}
