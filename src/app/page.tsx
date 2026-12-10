import React from 'react';
import {
  listAirlines,
  listDestinations,
  listFoodItems,
  listHotels,
  listPrivateJets,
  listTourPackages,
  listVehicles,
} from '@/lib/repository';
import { HomeClient } from '@/components/HomeClient';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const national = listDestinations({ scope: 'national' });
  const international = listDestinations({ scope: 'international' });
  const packages = listTourPackages();
  const jets = listPrivateJets();
  const airlines = listAirlines();
  const hotels = listHotels();
  const vehicles = listVehicles();
  const foodItems = listFoodItems();

  return (
    <HomeClient
      national={national}
      international={international}
      packages={packages}
      jets={jets}
      airlines={airlines}
      hotels={hotels}
      vehicles={vehicles}
      foodItems={foodItems}
    />
  );
}
