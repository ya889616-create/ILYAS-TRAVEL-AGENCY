import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';

export async function POST(request: Request) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as { entity: string; payload: Record<string, unknown> };
    const db = getDb();
    const p = body.payload || {};

    if (body.entity === 'vehicle') {
      const res = db
        .prepare(
          `INSERT INTO vehicles (name, model, category, capacity, ac_available, driver_available, price_per_day_pkr, image_url, available_dates, features_json, active)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
        )
        .run(
          String(p.name || 'New Vehicle'),
          String(p.model || '2025 Model'),
          String(p.category || 'Small Vehicles'),
          Number(p.capacity || 4),
          p.acAvailable !== false ? 1 : 0,
          p.driverAvailable !== false ? 1 : 0,
          Number(p.pricePerDayPkr || 25000),
          String(p.imageUrl || '/images/vehicle-sedan.svg'),
          String(p.availableDates || 'Year-round'),
          JSON.stringify(Array.isArray(p.features) ? p.features : ['Air Conditioning', 'Verified Driver'])
        );
      return NextResponse.json({ id: Number(res.lastInsertRowid) }, { status: 201 });
    }

    if (body.entity === 'hotel') {
      const res = db
        .prepare(
          `INSERT INTO hotels (name, city, country, star_rating, description, image_url, facilities_json, available_dates, rooms_json, active)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
        )
        .run(
          String(p.name || 'New Partner Hotel'),
          String(p.city || 'Islamabad'),
          String(p.country || 'Pakistan'),
          Number(p.starRating || 5),
          String(p.description || 'Luxury hospitality property.'),
          String(p.imageUrl || '/images/hotel-luxury.jpg'),
          JSON.stringify(['Air Conditioning', 'Free Wi-Fi', 'Daily Room Cleaning', 'Breakfast', '24/7 Reception']),
          String(p.availableDates || 'Year-round'),
          JSON.stringify([
            { type: 'Standard', pricePerNightPkr: Number(p.standardPrice || 25000), capacity: 2, description: 'Standard room with AC & Wi-Fi.', imageUrl: '/images/hotel-deluxe.svg' },
            { type: 'Deluxe', pricePerNightPkr: Number(p.deluxePrice || 38000), capacity: 2, description: 'Deluxe room with breakfast.', imageUrl: '/images/hotel-deluxe.svg' },
            { type: 'Luxury', pricePerNightPkr: Number(p.luxuryPrice || 60000), capacity: 3, description: 'Luxury suite with panoramic views.', imageUrl: '/images/hotel-luxury.jpg' },
            { type: 'Family', pricePerNightPkr: Number(p.familyPrice || 75000), capacity: 4, description: 'Family suite for up to 4 guests.', imageUrl: '/images/hotel-luxury.jpg' },
          ])
        );
      return NextResponse.json({ id: Number(res.lastInsertRowid) }, { status: 201 });
    }

    return NextResponse.json({ error: 'Unsupported entity for creation.' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Failed to create item.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as { entity: string; id: number; updates: Record<string, unknown> };
    const db = getDb();
    const u = body.updates || {};
    const id = Number(body.id);

    if (body.entity === 'vehicle') {
      db.prepare(
        'UPDATE vehicles SET name = COALESCE(?, name), price_per_day_pkr = COALESCE(?, price_per_day_pkr), available_dates = COALESCE(?, available_dates), active = COALESCE(?, active) WHERE id = ?'
      ).run(
        u.name ? String(u.name) : null,
        u.pricePerDayPkr !== undefined ? Number(u.pricePerDayPkr) : null,
        u.availableDates ? String(u.availableDates) : null,
        u.active !== undefined ? (u.active ? 1 : 0) : null,
        id
      );
      return NextResponse.json({ ok: true });
    }

    if (body.entity === 'jet') {
      db.prepare(
        'UPDATE private_jets SET estimated_price_pkr = COALESCE(?, estimated_price_pkr), flight_duration_estimate = COALESCE(?, flight_duration_estimate), active = COALESCE(?, active) WHERE id = ?'
      ).run(
        u.estimatedHourlyOrTripPkr !== undefined ? Number(u.estimatedHourlyOrTripPkr) : null,
        u.flightDurationEstimate ? String(u.flightDurationEstimate) : null,
        u.active !== undefined ? (u.active ? 1 : 0) : null,
        id
      );
      return NextResponse.json({ ok: true });
    }

    if (body.entity === 'airline') {
      db.prepare(
        'UPDATE airlines SET base_estimate_pkr = COALESCE(?, base_estimate_pkr), estimated_fare_range_pkr = COALESCE(?, estimated_fare_range_pkr), active = COALESCE(?, active) WHERE id = ?'
      ).run(
        u.baseEstimatePkr !== undefined ? Number(u.baseEstimatePkr) : null,
        u.estimatedFareRangePkr ? String(u.estimatedFareRangePkr) : null,
        u.active !== undefined ? (u.active ? 1 : 0) : null,
        id
      );
      return NextResponse.json({ ok: true });
    }

    if (body.entity === 'package') {
      db.prepare(
        'UPDATE tour_packages SET name = COALESCE(?, name), starting_price_pkr = COALESCE(?, starting_price_pkr), description = COALESCE(?, description), active = COALESCE(?, active) WHERE id = ?'
      ).run(
        u.name ? String(u.name) : null,
        u.startingPricePkr !== undefined ? Number(u.startingPricePkr) : null,
        u.description ? String(u.description) : null,
        u.active !== undefined ? (u.active ? 1 : 0) : null,
        id
      );
      return NextResponse.json({ ok: true });
    }

    if (body.entity === 'hotel') {
      if (u.rooms) {
        db.prepare('UPDATE hotels SET rooms_json = ? WHERE id = ?').run(JSON.stringify(u.rooms), id);
      }
      if (u.name || u.availableDates !== undefined || u.active !== undefined) {
        db.prepare(
          'UPDATE hotels SET name = COALESCE(?, name), available_dates = COALESCE(?, available_dates), active = COALESCE(?, active) WHERE id = ?'
        ).run(
          u.name ? String(u.name) : null,
          u.availableDates ? String(u.availableDates) : null,
          u.active !== undefined ? (u.active ? 1 : 0) : null,
          id
        );
      }
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: 'Unknown entity type.' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Failed to update entity.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }
  const { searchParams } = new URL(request.url);
  const entity = searchParams.get('entity');
  const id = Number(searchParams.get('id'));
  if (!entity || !id) return NextResponse.json({ error: 'Missing entity or id.' }, { status: 400 });

  const tableMap: Record<string, string> = {
    vehicle: 'vehicles',
    hotel: 'hotels',
    airline: 'airlines',
    jet: 'private_jets',
    package: 'tour_packages',
  };
  const table = tableMap[entity];
  if (!table) return NextResponse.json({ error: 'Invalid entity.' }, { status: 400 });

  const db = getDb();
  db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
  return NextResponse.json({ ok: true });
}
