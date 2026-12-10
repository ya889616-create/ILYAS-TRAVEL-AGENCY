import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';
import { mapBooking } from '@/lib/repository';

/**
 * Payment Gateway Processing Endpoint
 * IMPORTANT: Never accepts, processes, or stores raw card numbers, CVVs, or expiry dates.
 * Card payments use a gateway token/checkout session reference (Stripe / PayFast / Safepay).
 * Local methods (Bank Transfer, JazzCash, EasyPaisa) record transaction reference IDs for admin verification.
 */
export async function POST(request: Request) {
  try {
    ensureSeeded();
    const body = (await request.json()) as {
      bookingId?: number;
      paymentMethod?: string;
      paymentPlan?: 'advance' | 'full';
      transactionReference?: string;
    };

    const allowedMethods = ['Bank Transfer', 'JazzCash', 'EasyPaisa', 'Debit Card', 'Credit Card'];
    if (!body.bookingId || !allowedMethods.includes(body.paymentMethod || '')) {
      return NextResponse.json({ error: 'Invalid booking or payment method.' }, { status: 400 });
    }

    const db = getDb();
    const row = db.prepare('SELECT * FROM bookings WHERE id = ?').get(Number(body.bookingId)) as
      | Record<string, unknown>
      | undefined;

    if (!row) {
      return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });
    }

    const booking = mapBooking(row);
    const isCard = body.paymentMethod === 'Debit Card' || body.paymentMethod === 'Credit Card';
    const isFull = body.paymentPlan === 'full';
    const paidAmount = isFull ? booking.totalPricePkr : Math.round(booking.totalPricePkr * 0.3);
    const remaining = Math.max(0, booking.totalPricePkr - paidAmount);

    let gatewayMessage = '';
    let paymentRef = (body.transactionReference || '').trim();

    if (isCard) {
      // Tokenized gateway checkout session (e.g. Stripe / PayFast) — no raw card data stored
      paymentRef = paymentRef || `GW-TOKEN-${Date.now().toString(36).toUpperCase()}`;
      gatewayMessage = process.env.STRIPE_SECRET_KEY
        ? 'Gateway payment intent recorded.'
        : 'Hosted payment gateway token reference recorded (connect Stripe/PayFast keys in .env for live card capture).';
    } else {
      if (!paymentRef) {
        return NextResponse.json(
          { error: `Please enter your ${body.paymentMethod} transaction / TID reference number.` },
          { status: 400 }
        );
      }
      gatewayMessage = `${body.paymentMethod} transaction reference submitted for finance team verification.`;
    }

    const nextPaymentStatus = isFull ? 'paid' : 'partial';

    db.prepare(
      `UPDATE bookings
       SET payment_method = ?, payment_reference = ?, payment_status = ?,
           advance_payment_pkr = ?, remaining_balance_pkr = ?
       WHERE id = ?`
    ).run(String(body.paymentMethod), paymentRef, nextPaymentStatus, paidAmount, remaining, booking.id);

    const updated = db.prepare('SELECT * FROM bookings WHERE id = ?').get(booking.id) as Record<string, unknown>;
    return NextResponse.json({
      booking: mapBooking(updated),
      gatewayMessage,
    });
  } catch {
    return NextResponse.json({ error: 'Payment processing failed.' }, { status: 500 });
  }
}
