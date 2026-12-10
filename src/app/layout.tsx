import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/AppProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppWidget } from '@/components/WhatsAppWidget';
import { getSiteSettings } from '@/lib/repository';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'ILYAS TRAVEL AGENCY | Explore the World, Travel Without Limits',
  description:
    'Luxury national tours across Pakistan, 10 premium international destinations, airline reservations, private jet charters, 5-star hotels, and bespoke travel packages.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const settings = getSiteSettings();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <AppProvider initialSettings={settings}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppWidget />
        </AppProvider>
      </body>
    </html>
  );
}
