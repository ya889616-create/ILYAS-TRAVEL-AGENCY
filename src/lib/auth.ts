import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import type { User } from '@/types/travel';

const COOKIE_NAME = 'lta_session';

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET || 'login-travel-agency-dev-secret-key-2026-change-in-prod';
  return new TextEncoder().encode(secret);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export interface SessionPayload {
  userId: number;
  email: string;
  role: 'customer' | 'admin';
  fullName: string;
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getJwtSecret());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (
      typeof payload.userId === 'number' &&
      typeof payload.email === 'string' &&
      (payload.role === 'customer' || payload.role === 'admin') &&
      typeof payload.fullName === 'string'
    ) {
      return {
        userId: payload.userId,
        email: payload.email,
        role: payload.role,
        fullName: payload.fullName,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function isHttpsRequest(request?: Request): boolean {
  if (process.env.COOKIE_SECURE === 'true') return true;
  if (!request) return false;
  return (
    request.url.startsWith('https://') ||
    request.headers.get('x-forwarded-proto') === 'https'
  );
}

export function getSessionCookieConfig(token: string, secure = false) {
  return {
    name: COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: 'lax' as const,
    secure,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  };
}

export function getClearCookieConfig(secure = false) {
  return {
    name: COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax' as const,
    secure,
    path: '/',
    maxAge: 0,
  };
}

export function sanitizeUser(row: {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  role: string;
  created_at: string;
}): User {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    country: row.country,
    role: row.role === 'admin' ? 'admin' : 'customer',
    createdAt: row.created_at,
  };
}
