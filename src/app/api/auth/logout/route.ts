import { NextResponse } from 'next/server';
import { getClearCookieConfig, isHttpsRequest } from '@/lib/auth';

export async function POST(request: Request) {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(getClearCookieConfig(isHttpsRequest(request)));
  return response;
}
