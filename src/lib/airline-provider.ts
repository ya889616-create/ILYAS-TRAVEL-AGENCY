/**
 * Authorized Airline Booking Provider Integration
 * Supports Amadeus Self-Service Flight Offers API or Duffel API when credentials are configured.
 * When live GDS credentials are not present in environment variables, returns clearly labeled
 * indicative estimates only — NEVER generates fake confirmed PNRs or tickets.
 */

export interface FlightSearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  cabinClass: 'ECONOMY' | 'BUSINESS' | 'FIRST';
  preferredAirlineCode?: string;
}

export interface FlightOfferEstimate {
  id: string;
  airlineCode: string;
  airlineName: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  cabinClass: string;
  estimatedTotalPkr: number;
  isLiveApiQuote: boolean;
  providerLabel: string;
  disclaimer: string;
  stopsSummary: string;
}

async function searchAmadeusFlights(params: FlightSearchParams): Promise<FlightOfferEstimate[] | null> {
  const clientId = process.env.AMADEUS_CLIENT_ID;
  const clientSecret = process.env.AMADEUS_CLIENT_SECRET;
  const baseUrl = process.env.AMADEUS_BASE_URL || 'https://test.api.amadeus.com';

  if (!clientId || !clientSecret) return null;

  try {
    const tokenRes = await fetch(`${baseUrl}/v1/security/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: clientId,
        client_secret: clientSecret,
      }),
    });

    if (!tokenRes.ok) return null;
    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) return null;

    const query = new URLSearchParams({
      originLocationCode: params.origin.slice(0, 3).toUpperCase(),
      destinationLocationCode: params.destination.slice(0, 3).toUpperCase(),
      departureDate: params.departureDate,
      adults: String(params.adults),
      travelClass: params.cabinClass,
      currencyCode: 'PKR',
      max: '6',
    });
    if (params.returnDate) query.set('returnDate', params.returnDate);
    if (params.preferredAirlineCode) query.set('includedAirlineCodes', params.preferredAirlineCode);

    const offersRes = await fetch(`${baseUrl}/v2/shopping/flight-offers?${query.toString()}`, {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` },
    });

    if (!offersRes.ok) return null;
    const offersJson = (await offersRes.json()) as {
      data?: Array<{
        id: string;
        validatingAirlineCodes?: string[];
        price?: { total?: string };
        itineraries?: Array<{ segments?: Array<unknown> }>;
      }>;
    };

    const items = offersJson.data || [];
    return items.map((offer) => ({
      id: offer.id,
      airlineCode: offer.validatingAirlineCodes?.[0] || params.preferredAirlineCode || 'MULTI',
      airlineName: offer.validatingAirlineCodes?.[0] || 'Authorized Carrier',
      origin: params.origin,
      destination: params.destination,
      departureDate: params.departureDate,
      returnDate: params.returnDate || '',
      cabinClass: params.cabinClass,
      estimatedTotalPkr: Math.round(Number(offer.price?.total || 0)),
      isLiveApiQuote: true,
      providerLabel: 'Amadeus GDS Live API',
      disclaimer: 'Live GDS fare offer — subject to ticketing issuance by licensed IATA agent.',
      stopsSummary: `${Math.max(0, (offer.itineraries?.[0]?.segments?.length || 1) - 1)} stop(s)`,
    }));
  } catch {
    return null;
  }
}

export async function searchFlightAvailability(
  params: FlightSearchParams,
  airlinesCatalog: Array<{
    code: string;
    name: string;
    baseEstimatePkr: number;
    firstClass: string | null;
  }>
): Promise<{ mode: 'live_gds' | 'indicative_estimate'; offers: FlightOfferEstimate[] }> {
  const liveOffers = await searchAmadeusFlights(params);
  if (liveOffers && liveOffers.length > 0) {
    return { mode: 'live_gds', offers: liveOffers };
  }

  const classMultiplier =
    params.cabinClass === 'FIRST' ? 3.2 : params.cabinClass === 'BUSINESS' ? 2.15 : 1.0;

  const filtered = params.preferredAirlineCode
    ? airlinesCatalog.filter((a) => a.code === params.preferredAirlineCode)
    : airlinesCatalog;

  const offers: FlightOfferEstimate[] = filtered
    .filter((a) => !(params.cabinClass === 'FIRST' && !a.firstClass))
    .map((airline) => {
      const perPassenger = Math.round(airline.baseEstimatePkr * classMultiplier);
      return {
        id: `EST-${airline.code}-${params.cabinClass}`,
        airlineCode: airline.code,
        airlineName: airline.name,
        origin: params.origin,
        destination: params.destination,
        departureDate: params.departureDate,
        returnDate: params.returnDate || '',
        cabinClass: params.cabinClass,
        estimatedTotalPkr: perPassenger * Math.max(1, params.adults),
        isLiveApiQuote: false,
        providerLabel: 'Indicative Estimate (Live GDS API Key Not Configured)',
        disclaimer:
          'Estimated fare range only — not a live ticket or confirmed PNR. Submit a booking request for real-time GDS ticketing confirmation by our travel desk.',
        stopsSummary: airline.code === 'PK' || airline.code === 'BA' ? 'Direct / 1 Stop' : '1 Hub Connection',
      };
    });

  return { mode: 'indicative_estimate', offers };
}
