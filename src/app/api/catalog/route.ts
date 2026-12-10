import { NextResponse } from 'next/server';
import {
  getSiteSettings,
  listAirlines,
  listDestinations,
  listFoodItems,
  listHotels,
  listPrivateJets,
  listTourPackages,
  listVehicles,
} from '@/lib/repository';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const scope = searchParams.get('scope') || undefined;
    const search = searchParams.get('search') || undefined;

    return NextResponse.json({
      destinations: listDestinations({ scope, search }),
      vehicles: listVehicles(),
      airlines: listAirlines(),
      privateJets: listPrivateJets(),
      hotels: listHotels(),
      tourPackages: listTourPackages(),
      foodItems: listFoodItems(),
      siteSettings: getSiteSettings(),
    });
  } catch {
    return NextResponse.json({ error: 'Failed to load travel catalog.' }, { status: 500 });
  }
}
