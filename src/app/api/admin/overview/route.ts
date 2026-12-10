import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import {
  getAdminStats,
  getSiteSettings,
  listAirlines,
  listBookings,
  listContactInquiries,
  listDestinations,
  listHotels,
  listPrivateJets,
  listTourPackages,
  listUsers,
  listVehicles,
} from '@/lib/repository';

export async function GET() {
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }

  return NextResponse.json({
    stats: getAdminStats(),
    bookings: listBookings(),
    customers: listUsers(),
    inquiries: listContactInquiries(),
    destinations: listDestinations({ includeInactive: true }),
    vehicles: listVehicles(true),
    airlines: listAirlines(true),
    privateJets: listPrivateJets(true),
    hotels: listHotels(true),
    tourPackages: listTourPackages(true),
    siteSettings: getSiteSettings(),
  });
}
