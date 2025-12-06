'use client';
import BottomNav from '@/components/BottomNav';
import Header from '@/components/Header';
import FilterSheet from '@/components/FilterSheet';
import SideNav from '@/components/SideNav';
import { TranslationProvider, useTranslation } from '@/lib/i18n/context';
import { useEffect } from 'react';
import DiscoverHeader from '@/components/DiscoverHeader';

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { language, setLanguage } = useTranslation();

  useEffect(() => {
    const storedLanguage = localStorage.getItem('ritmaz-lang');
    if (storedLanguage && storedLanguage !== language) {
      setLanguage(storedLanguage as any);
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
          <DiscoverHeader />
          <main className="pb-16 md:pb-0">{children}</main>
        </div>
      </div>
      <BottomNav />
      <FilterSheet />
    </div>
  );
}


export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TranslationProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </TranslationProvider>
  );
}
