'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Music } from 'lucide-react';
import Logo from '@/components/Logo';
import { TranslationProvider, useTranslation } from '@/lib/i18n/context';

function HomePageContent() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-8 bg-background text-foreground">
      <div className="flex flex-col items-center justify-center flex-1 text-center">
        <div className="mb-4">
          <Logo className="h-32 w-32"/>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
          <span className="bg-gradient-to-r from-accent via-primary to-pink-400 bg-clip-text text-transparent">
            Ritmaz
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          {t.landing.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="bg-gradient-to-r from-accent to-primary text-white font-semibold hover:scale-105 transition-transform duration-200">
            <Link href="/signup">
              <Music className="mr-2 h-5 w-5" /> {t.landing.createAccountButton}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/discover">{t.landing.loginButton}</Link>
          </Button>
        </div>
      </div>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Ritmaz. {t.landing.footer}</p>
      </footer>
    </div>
  );
}

export default function Home() {
    return (
        <TranslationProvider>
            <HomePageContent />
        </TranslationProvider>
    )
}
