import React from 'react';
import type { Metadata } from 'next';
import { listFoodItems, listPrivateJets } from '@/lib/repository';
import { PrivateJetsClient } from '@/components/PrivateJetsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Private Jet Charters | ILYAS TRAVEL AGENCY',
  description:
    'Charter Very Light Jets, Light Jets, Midsize, Super Midsize, and Heavy Gulfstream G450 private jets with bespoke inflight dining.',
};

export default function PrivateJetsPage() {
  const jets = listPrivateJets();
  const foodItems = listFoodItems();
  return <PrivateJetsClient jets={jets} foodItems={foodItems} />;
}
