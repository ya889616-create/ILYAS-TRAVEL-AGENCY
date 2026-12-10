export function formatPkr(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function buildWhatsAppUrl(whatsappNumber: string, text: string): string | null {
  const digits = (whatsappNumber || '').replace(/[^\d]/g, '');
  if (!digits || digits.length < 7) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
