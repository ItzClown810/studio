'use client';
import BottomNav from '@/components/BottomNav';
import Header from '@/components/Header';
import FilterSheet from '@/components/FilterSheet';
import SideNav from '@/components/SideNav';
import { TranslationProvider } from '@/lib/i18n/use-translation';
import { useTranslation } from '@/lib/i18n/use-translation';
import { useEffect } from 'react';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t, language, setLanguage } = useTranslation();

  useEffect(() => {
    // This effect ensures that the language is set on the client side
    // after hydration, and persists across reloads.
    const storedLanguage = localStorage.getItem('ritmaz-lang');
    if (storedLanguage && storedLanguage !== language) {
      setLanguage(storedLanguage);
    }
  }, [language, setLanguage]);

  return (
    <div className="min-h-screen bg-background">
      <div className="md:grid md:grid-cols-[240px_1fr]">
        <aside className="hidden md:block border-r">
          <SideNav />
        </aside>
        <div className="flex flex-col">
          <Header />
          <main className="pb-16 md:pb-0">{children}</main>
        </div>
      </div>
      <BottomNav />
      <FilterSheet />
    </div>
  );
}
