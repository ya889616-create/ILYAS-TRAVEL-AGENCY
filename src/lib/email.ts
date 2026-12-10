export async function sendBookingNotificationEmail(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ sent: boolean; provider: string }> {
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'bookings@logintravel.example';

  if (resendKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [params.to],
          subject: params.subject,
          html: params.html,
        }),
      });
      if (res.ok) {
        return { sent: true, provider: 'resend' };
      }
    } catch {
      // Fall through cleanly without crashing booking creation
    }
  }

  return { sent: false, provider: 'not_configured' };
}
