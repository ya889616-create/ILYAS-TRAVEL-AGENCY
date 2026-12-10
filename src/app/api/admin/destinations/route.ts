import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';
import { mapDestination } from '@/lib/repository';

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function POST(request: Request) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      name: string;
      country: string;
      scope: 'national' | 'international';
      region: string;
      tagline: string;
      description: string;
      duration: string;
      pricePkr: number;
      imageUrl?: string;
      hotelOptions?: string[];
      availableTransport?: string[];
      foodFacilities?: string[];
      tourGuideInfo?: string;
      attractions?: string[];
      visaInfo?: string;
      airlineOptions?: string[];
      featured?: boolean;
    };

    if (!body.name?.trim() || !body.country?.trim()) {
      return NextResponse.json({ error: 'Destination name and country are required.' }, { status: 400 });
    }

    const db = getDb();
    const slug = toSlug(body.name) + '-' + Math.floor(100 + Math.random() * 900);
    const img =
      body.imageUrl?.trim() ||
      (body.scope === 'national' ? '/images/pakistan-hunza.jpg' : '/images/intl-europe.svg');

    const res = db
      .prepare(`
        INSERT INTO destinations (
          slug, name, country, scope, region, tagline, description, duration, price_pkr,
          image_url, gallery_json, hotel_options_json, available_transport_json,
          food_facilities_json, tour_guide_info, attractions_json, visa_info,
          airline_options_json, departure_hubs_json, itinerary_json, featured, active
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
      `)
      .run(
        slug,
        body.name.trim(),
        body.country.trim(),
        body.scope === 'national' ? 'national' : 'international',
        body.region?.trim() || 'Featured Region',
        body.tagline?.trim() || 'Luxury Curated Journey',
        body.description?.trim() || 'Tailored travel itinerary with VIP hospitality.',
        body.duration?.trim() || '7 Days / 6 Nights',
        Math.max(0, Math.round(Number(body.pricePkr || 100000))),
        img,
        JSON.stringify([img]),
        JSON.stringify(body.hotelOptions || ['5-Star Partner Hotel', 'Deluxe Suite']),
        JSON.stringify(body.availableTransport || ['Private Chauffeur Vehicle']),
        JSON.stringify(body.foodFacilities || ['Daily Breakfast & Curated Dining']),
        body.tourGuideInfo?.trim() || 'Certified bilingual tour guide.',
        JSON.stringify(body.attractions || ['Signature City & Nature Landmarks']),
        body.visaInfo?.trim() || 'Agency visa consultation available.',
        JSON.stringify(body.airlineOptions || ['Qatar Airways', 'Emirates']),
        JSON.stringify(['Islamabad', 'Lahore', 'Karachi']),
        JSON.stringify([
          { day: 'Day 1', title: 'Arrival & VIP Welcome', details: 'Airport transfer and hotel check-in.' },
          { day: 'Day 2-6', title: 'Guided Touring', details: 'Curated sightseeing, meals, and leisure.' },
        ]),
        body.featured ? 1 : 0
      );

    const row = db.prepare('SELECT * FROM destinations WHERE id = ?').get(Number(res.lastInsertRowid)) as Record<
      string,
      unknown
    >;
    return NextResponse.json({ destination: mapDestination(row) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create destination.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      id: number;
      name?: string;
      country?: string;
      region?: string;
      tagline?: string;
      description?: string;
      duration?: string;
      pricePkr?: number;
      imageUrl?: string;
      visaInfo?: string;
      tourGuideInfo?: string;
      featured?: boolean;
      active?: boolean;
    };

    const db = getDb();
    const existing = db.prepare('SELECT * FROM destinations WHERE id = ?').get(Number(body.id)) as
      | Record<string, unknown>
      | undefined;
    if (!existing) {
      return NextResponse.json({ error: 'Destination not found.' }, { status: 404 });
    }

    db.prepare(`
      UPDATE destinations
      SET name = ?, country = ?, region = ?, tagline = ?, description = ?, duration = ?,
          price_pkr = ?, image_url = ?, visa_info = ?, tour_guide_info = ?, featured = ?, active = ?
      WHERE id = ?
    `).run(
      body.name ?? String(existing.name),
      body.country ?? String(existing.country),
      body.region ?? String(existing.region),
      body.tagline ?? String(existing.tagline),
      body.description ?? String(existing.description),
      body.duration ?? String(existing.duration),
      body.pricePkr !== undefined ? Math.max(0, Math.round(Number(body.pricePkr))) : Number(existing.price_pkr),
      body.imageUrl ?? String(existing.image_url),
      body.visaInfo ?? String(existing.visa_info),
      body.tourGuideInfo ?? String(existing.tour_guide_info),
      body.featured !== undefined ? (body.featured ? 1 : 0) : Number(existing.featured),
      body.active !== undefined ? (body.active ? 1 : 0) : Number(existing.active),
      Number(body.id)
    );

    const updated = db.prepare('SELECT * FROM destinations WHERE id = ?').get(Number(body.id)) as Record<string, unknown>;
    return NextResponse.json({ destination: mapDestination(updated) });
  } catch {
    return NextResponse.json({ error: 'Failed to update destination.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get('id'));
  if (!id) return NextResponse.json({ error: 'Missing destination ID.' }, { status: 400 });

  const db = getDb();
  db.prepare('DELETE FROM destinations WHERE id = ?').run(id);
  return NextResponse.json({ ok: true });
}
