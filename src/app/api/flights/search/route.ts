import { NextResponse } from 'next/server';
import { listAirlines } from '@/lib/repository';
import { searchFlightAvailability } from '@/lib/airline-provider';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      origin?: string;
      destination?: string;
      departureDate?: string;
      returnDate?: string;
      adults?: number;
      cabinClass?: 'ECONOMY' | 'BUSINESS' | 'FIRST';
      preferredAirlineCode?: string;
    };

    const origin = (body.origin || 'ISB').trim().toUpperCase();
    const destination = (body.destination || 'DXB').trim().toUpperCase();
    const departureDate = body.departureDate || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
    const adults = Math.max(1, Math.min(20, Number(body.adults || 1)));
    const cabinClass = body.cabinClass || 'ECONOMY';

    const airlines = listAirlines();
    const result = await searchFlightAvailability(
      {
        origin,
        destination,
        departureDate,
        returnDate: body.returnDate,
        adults,
        cabinClass,
        preferredAirlineCode: body.preferredAirlineCode || undefined,
      },
      airlines
    );

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Failed to search flight availability.' }, { status: 500 });
  }
}
