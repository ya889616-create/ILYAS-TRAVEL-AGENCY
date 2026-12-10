import { NextResponse } from 'next/server';
import { getCurrentSession, sanitizeUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';

export async function GET() {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ user: null });
  }
  const db = getDb();
  const row = db
    .prepare('SELECT id, full_name, email, phone, country, role, created_at FROM users WHERE id = ?')
    .get(session.userId) as
    | {
        id: number;
        full_name: string;
        email: string;
        phone: string;
        country: string;
        role: string;
        created_at: string;
      }
    | undefined;

  if (!row) {
    return NextResponse.json({ user: null });
  }
  return NextResponse.json({ user: sanitizeUser(row) });
}

export async function PATCH(request: Request) {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const body = (await request.json()) as {
    fullName?: string;
    phone?: string;
    country?: string;
  };

  const fullName = body.fullName?.trim();
  if (!fullName || fullName.length < 2) {
    return NextResponse.json({ error: 'Full name must be at least 2 characters.' }, { status: 400 });
  }

  const db = getDb();
  db.prepare('UPDATE users SET full_name = ?, phone = ?, country = ? WHERE id = ?').run(
    fullName,
    body.phone?.trim() || '',
    body.country?.trim() || 'Pakistan',
    session.userId
  );

  const row = db
    .prepare('SELECT id, full_name, email, phone, country, role, created_at FROM users WHERE id = ?')
    .get(session.userId) as {
    id: number;
    full_name: string;
    email: string;
    phone: string;
    country: string;
    role: string;
    created_at: string;
  };

  return NextResponse.json({ user: sanitizeUser(row) });
}
