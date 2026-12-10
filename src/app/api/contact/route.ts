import { NextResponse } from 'next/server';
import { getCurrentSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { ensureSeeded } from '@/lib/seed';
import { listContactInquiries } from '@/lib/repository';

export async function GET() {
  ensureSeeded();
  const session = await getCurrentSession();
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Admin privileges required.' }, { status: 403 });
  }
  return NextResponse.json({ inquiries: listContactInquiries() });
}

export async function POST(request: Request) {
  try {
    ensureSeeded();
    const body = (await request.json()) as {
      fullName?: string;
      email?: string;
      phone?: string;
      subject?: string;
      message?: string;
    };

    const fullName = body.fullName?.trim() || '';
    const email = body.email?.trim() || '';
    const subject = body.subject?.trim() || 'General Travel Inquiry';
    const message = body.message?.trim() || '';

    if (!fullName || !email.includes('@') || message.length < 5) {
      return NextResponse.json(
        { error: 'Please provide your name, valid email address, and inquiry message.' },
        { status: 400 }
      );
    }

    const db = getDb();
    db.prepare('INSERT INTO contact_inquiries (full_name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)').run(
      fullName,
      email,
      body.phone?.trim() || '',
      subject,
      message
    );

    return NextResponse.json({ ok: true, message: 'Thank you! Your inquiry has been received by our support desk.' });
  } catch {
    return NextResponse.json({ error: 'Failed to submit inquiry.' }, { status: 500 });
  }
}
