'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SlidersHorizontal, Crown, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { useFilterStore } from '@/hooks/use-filter-store';
import Logo from './Logo';
import { useTranslation } from '@/lib/i18n/context';

export default function Header() {
  const pathname = usePathname();
  const { onOpen } = useFilterStore();
  const { t } = useTranslation();

  const getPageTitle = () => {
    if (pathname.startsWith('/discover')) return t.nav.discover;
    if (pathname.startsWith('/matches')) return t.nav.explore;
    if (pathname.startsWith('/messages')) return t.nav.messages;
    if (pathname.startsWith('/premium')) return t.nav.premium;
    if (pathname.startsWith('/profile/settings')) return t.profile.settingsButton;
    if (pathname.startsWith('/profile/verify')) return t.profile.links.verification;
    if (pathname.startsWith('/profile/notifications')) return t.profile.links.notifications;
    if (pathname.startsWith('/profile/edit')) return t.profile.editButton;
    if (pathname.startsWith('/profile')) return t.nav.profile;
    if (pathname.startsWith('/chat')) return t.chat.title;
    if (pathname.startsWith('/faq')) return t.nav.faq;
    return 'Ritmaz';
  };

  return (
    <header className="sticky top-0 z-10 hidden md:flex items-center justify-between p-4 border-b bg-card">
        <h1 className="text-xl font-bold">{getPageTitle()}</h1>
      <div className="flex items-center gap-4">
        {pathname === '/discover' && (
            <Button variant="outline" size="sm" onClick={onOpen}>
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                {t.filters.title}
            </Button>
        )}
        <Button asChild variant="premium" size="sm">
            <Link href="/premium">
                <Crown className="h-4 w-4 mr-2 text-yellow-400" />
                <span>{t.premium.cta}</span>
            </Link>
        </Button>
      </div>
    </header>
  );
}
