import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';
import { getSessionCookieConfig, hashPassword, isHttpsRequest, sanitizeUser, signSessionToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    ensureSeeded();
    const body = (await request.json()) as {
      fullName?: string;
      email?: string;
      password?: string;
      phone?: string;
      country?: string;
    };

    const fullName = body.fullName?.trim() || '';
    const email = (body.email?.trim() || '').toLowerCase();
    const password = body.password || '';
    const phone = body.phone?.trim() || '';
    const country = body.country?.trim() || 'Pakistan';

    if (fullName.length < 2) {
      return NextResponse.json({ error: 'Full name is required (at least 2 characters).' }, { status: 400 });
    }
    if (!email.includes('@') || email.length < 5) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 });
    }

    const db = getDb();
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const result = db
      .prepare(
        'INSERT INTO users (full_name, email, password_hash, phone, country, role) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .run(fullName, email, passwordHash, phone, country, 'customer');

    const userRow = db
      .prepare('SELECT id, full_name, email, phone, country, role, created_at FROM users WHERE id = ?')
      .get(Number(result.lastInsertRowid)) as {
      id: number;
      full_name: string;
      email: string;
      phone: string;
      country: string;
      role: string;
      created_at: string;
    };

    const user = sanitizeUser(userRow);
    const token = await signSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      fullName: user.fullName,
    });

    const response = NextResponse.json({ user }, { status: 201 });
    response.cookies.set(getSessionCookieConfig(token, isHttpsRequest(request)));
    return response;
  } catch {
    return NextResponse.json({ error: 'Registration failed. Please try again.' }, { status: 500 });
  }
}
