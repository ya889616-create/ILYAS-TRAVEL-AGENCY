import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';
import { getSessionCookieConfig, isHttpsRequest, sanitizeUser, signSessionToken, verifyPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    ensureSeeded();
    const body = (await request.json()) as { email?: string; password?: string };
    const email = (body.email?.trim() || '').toLowerCase();
    const password = body.password || '';

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const db = getDb();
    const row = db
      .prepare('SELECT id, full_name, email, password_hash, phone, country, role, created_at FROM users WHERE email = ?')
      .get(email) as
      | {
          id: number;
          full_name: string;
          email: string;
          password_hash: string;
          phone: string;
          country: string;
          role: string;
          created_at: string;
        }
      | undefined;

    if (!row) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const valid = await verifyPassword(password, row.password_hash);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const user = sanitizeUser(row);
    const token = await signSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      fullName: user.fullName,
    });

    const response = NextResponse.json({ user });
    response.cookies.set(getSessionCookieConfig(token, isHttpsRequest(request)));
    return response;
  } catch {
    return NextResponse.json({ error: 'Login failed. Please try again.' }, { status: 500 });
  }
}
