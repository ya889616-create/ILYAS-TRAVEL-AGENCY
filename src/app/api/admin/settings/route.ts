import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';
import { getSiteSettings } from '@/lib/repository';
import type { SiteSettings } from '@/types/travel';

export async function PUT(request: Request) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const current = getSiteSettings();
    const db = getDb();

    db.prepare(`
      UPDATE site_settings
      SET company_name = ?, tagline = ?, phone = ?, whatsapp_number = ?, email = ?,
          office_address = ?, support_hours = ?, google_maps_embed_url = ?,
          bank_details = ?, jazz_cash_details = ?, easy_paisa_details = ?
      WHERE id = 1
    `).run(
      body.companyName ?? current.companyName,
      body.tagline ?? current.tagline,
      body.phone ?? current.phone,
      body.whatsappNumber ?? current.whatsappNumber,
      body.email ?? current.email,
      body.officeAddress ?? current.officeAddress,
      body.supportHours ?? current.supportHours,
      body.googleMapsEmbedUrl ?? current.googleMapsEmbedUrl,
      body.bankDetails ?? current.bankDetails,
      body.jazzCashDetails ?? current.jazzCashDetails,
      body.easyPaisaDetails ?? current.easyPaisaDetails
    );

    return NextResponse.json({ siteSettings: getSiteSettings() });
  } catch {
    return NextResponse.json({ error: 'Failed to update site settings.' }, { status: 500 });
  }
}
