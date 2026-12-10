import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';
import { listBookings, mapBooking } from '@/lib/repository';
import { sendBookingNotificationEmail } from '@/lib/email';

export async function GET() {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: 'Please sign in to view bookings.' }, { status: 401 });
  }

  const bookings = session.role === 'admin' ? listBookings() : listBookings(session.userId);
  return NextResponse.json({ bookings });
}

export async function POST(request: Request) {
  try {
    ensureSeeded();
    const session = await getCurrentSession();
    const body = (await request.json()) as {
      bookingType?: string;
      fullName?: string;
      email?: string;
      phone?: string;
      country?: string;
      destination?: string;
      passengers?: number;
      travelDate?: string;
      returnDate?: string;
      packageSelection?: string;
      transportSelection?: string;
      airlineOrJetSelection?: string;
      accommodationSelection?: string;
      foodPreference?: string;
      specialRequests?: string;
      packagePricePkr?: number;
      additionalServicesPkr?: number;
    };

    const fullName = body.fullName?.trim() || '';
    const email = body.email?.trim() || '';
    const phone = body.phone?.trim() || '';
    const country = body.country?.trim() || 'Pakistan';
    const destination = body.destination?.trim() || '';
    const passengers = Math.max(1, Number(body.passengers || 1));
    const travelDate = body.travelDate?.trim() || '';
    const returnDate = body.returnDate?.trim() || '';

    if (!fullName || !email.includes('@') || !phone || !destination || !travelDate) {
      return NextResponse.json(
        { error: 'Please complete all required fields: full name, valid email, phone, destination, and travel date.' },
        { status: 400 }
      );
    }

    const packagePricePkr = Math.max(0, Math.round(Number(body.packagePricePkr || 0)));
    const additionalServicesPkr = Math.max(0, Math.round(Number(body.additionalServicesPkr || 0)));
    const subtotal = packagePricePkr + additionalServicesPkr;
    const taxesAndFeesPkr = Math.round(subtotal * 0.05);
    const totalPricePkr = subtotal + taxesAndFeesPkr;
    const advancePaymentPkr = Math.round(totalPricePkr * 0.3);
    const remainingBalancePkr = Math.max(0, totalPricePkr - advancePaymentPkr);

    const bookingRef = `LTA-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const validType = [
      'national',
      'international',
      'airline',
      'private_jet',
      'hotel',
      'package',
      'transport',
    ].includes(body.bookingType || '')
      ? String(body.bookingType)
      : 'international';

    const db = getDb();
    const res = db
      .prepare(`
        INSERT INTO bookings (
          booking_ref, user_id, booking_type, full_name, email, phone, country, destination,
          passengers, travel_date, return_date, package_selection, transport_selection,
          airline_or_jet_selection, accommodation_selection, food_preference, special_requests,
          package_price_pkr, additional_services_pkr, taxes_and_fees_pkr, total_price_pkr,
          advance_payment_pkr, remaining_balance_pkr, status, payment_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'unpaid')
      `)
      .run(
        bookingRef,
        session?.userId ?? null,
        validType,
        fullName,
        email,
        phone,
        country,
        destination,
        passengers,
        travelDate,
        returnDate || travelDate,
        body.packageSelection?.trim() || '',
        body.transportSelection?.trim() || '',
        body.airlineOrJetSelection?.trim() || '',
        body.accommodationSelection?.trim() || '',
        body.foodPreference?.trim() || '',
        body.specialRequests?.trim() || '',
        packagePricePkr,
        additionalServicesPkr,
        taxesAndFeesPkr,
        totalPricePkr,
        advancePaymentPkr,
        remainingBalancePkr
      );

    const row = db.prepare('SELECT * FROM bookings WHERE id = ?').get(Number(res.lastInsertRowid)) as Record<
      string,
      unknown
    >;
    const booking = mapBooking(row);

    await sendBookingNotificationEmail({
      to: email,
      subject: `Booking Request Received – ${bookingRef} | ILYAS TRAVEL AGENCY`,
      html: `<p>Dear ${fullName},</p><p>Your travel booking request <strong>${bookingRef}</strong> for <strong>${destination}</strong> has been received and is pending verification by our travel desk.</p>`,
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to submit booking request.' }, { status: 500 });
  }
}
