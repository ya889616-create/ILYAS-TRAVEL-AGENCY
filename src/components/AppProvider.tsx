'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language, SiteSettings, User } from '@/types/travel';
import { TRANSLATIONS } from '@/lib/i18n';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof TRANSLATIONS)['en'];
  user: User | null;
  setUser: (user: User | null) => void;
  refreshUser: () => Promise<void>;
  settings: SiteSettings;
  refreshSettings: () => Promise<void>;
}

const DEFAULT_SETTINGS: SiteSettings = {
  companyName: 'ILYAS TRAVEL AGENCY',
  tagline: 'Explore the World, Travel Without Limits.',
  phone: '03165535235',
  whatsappNumber: '923165535235',
  email: 'ya889616@gmail.com',
  officeAddress: 'Islamabad, Pakistan',
  supportHours: '24/7',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Islamabad,Pakistan&z=12&output=embed',
  bankDetails: 'Configure in Admin Dashboard',
  jazzCashDetails: 'Configure in Admin Dashboard',
  easyPaisaDetails: 'Configure in Admin Dashboard',
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({
  children,
  initialSettings,
}: {
  children: React.ReactNode;
  initialSettings?: SiteSettings;
}) {
  const [lang, setLangState] = useState<Language>('en');
  const [user, setUser] = useState<User | null>(null);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings || DEFAULT_SETTINGS);

  const setLang = (next: Language) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('lta_lang', next);
      document.documentElement.dir = next === 'ur' ? 'rtl' : 'ltr';
      document.documentElement.lang = next;
    }
  };

  const refreshUser = async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { user: User | null };
        setUser(data.user);
      }
    } catch {
      // ignore network error
    }
  };

  const refreshSettings = async () => {
    try {
      const res = await fetch('/api/catalog', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { siteSettings?: SiteSettings };
        if (data.siteSettings) setSettings(data.siteSettings);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('lta_lang') : null;
    if (saved === 'ur' || saved === 'en') {
      setLang(saved);
    }
    void refreshUser();
    void refreshSettings();
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        user,
        setUser,
        refreshUser,
        settings,
        refreshSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
