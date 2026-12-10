import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';
import { mapBooking } from '@/lib/repository';

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  ensureSeeded();
  const session = await getCurrentSession();
  const { id } = await context.params;
  const db = getDb();

  const row = (/^\d+$/.test(id)
    ? db.prepare('SELECT * FROM bookings WHERE id = ?').get(Number(id))
    : db.prepare('SELECT * FROM bookings WHERE booking_ref = ?').get(id)) as Record<string, unknown> | undefined;

  if (!row) {
    return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });
  }

  const booking = mapBooking(row);
  if (booking.userId && (!session || (session.role !== 'admin' && session.userId !== booking.userId))) {
    return NextResponse.json({ error: 'Unauthorized to view this booking.' }, { status: 403 });
  }

  return NextResponse.json({ booking });
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const { id } = await context.params;
  const db = getDb();
  const row = db.prepare('SELECT * FROM bookings WHERE id = ?').get(Number(id)) as Record<string, unknown> | undefined;

  if (!row) {
    return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });
  }

  const booking = mapBooking(row);
  const body = (await request.json()) as {
    action?: 'cancel' | 'admin_update';
    status?: string;
    paymentStatus?: string;
    adminNotes?: string;
  };

  if (body.action === 'cancel') {
    if (session.role !== 'admin' && booking.userId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }
    if (booking.status === 'cancelled') {
      return NextResponse.json({ error: 'Booking is already cancelled.' }, { status: 400 });
    }
    db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(booking.id);
    const updated = db.prepare('SELECT * FROM bookings WHERE id = ?').get(booking.id) as Record<string, unknown>;
    return NextResponse.json({ booking: mapBooking(updated) });
  }

  if (session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin privileges required.' }, { status: 403 });
  }

  const allowedStatuses = ['pending', 'approved', 'confirmed', 'rejected', 'cancelled'];
  const allowedPay = ['unpaid', 'partial', 'paid', 'refunded'];

  const nextStatus = allowedStatuses.includes(body.status || '') ? body.status! : booking.status;
  const nextPay = allowedPay.includes(body.paymentStatus || '') ? body.paymentStatus! : booking.paymentStatus;
  const nextNotes = body.adminNotes !== undefined ? body.adminNotes : booking.adminNotes;

  let nextRemaining = booking.remainingBalancePkr;
  let nextAdvance = booking.advancePaymentPkr;
  if (nextPay === 'paid') {
    nextAdvance = booking.totalPricePkr;
    nextRemaining = 0;
  } else if (nextPay === 'unpaid') {
    nextRemaining = booking.totalPricePkr;
  }

  db.prepare(
    'UPDATE bookings SET status = ?, payment_status = ?, advance_payment_pkr = ?, remaining_balance_pkr = ?, admin_notes = ? WHERE id = ?'
  ).run(nextStatus, nextPay, nextAdvance, nextRemaining, nextNotes, booking.id);

  const updated = db.prepare('SELECT * FROM bookings WHERE id = ?').get(booking.id) as Record<string, unknown>;
  return NextResponse.json({ booking: mapBooking(updated) });
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin privileges required.' }, { status: 403 });
  }
  const { id } = await context.params;
  const db = getDb();
  db.prepare('DELETE FROM bookings WHERE id = ?').run(Number(id));
  return NextResponse.json({ ok: true });
}
