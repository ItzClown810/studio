'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, Compass, Crown, User, MessageSquare, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n/context';

export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    { href: '/discover', label: t.nav.discover, icon: Flame },
    { href: '/matches', label: t.nav.explore, icon: Compass },
    { href: '/messages', label: t.nav.messages, icon: MessageSquare },
    { href: '/premium', label: t.nav.premium, icon: Crown, premium: true },
    { href: '/profile', label: t.nav.profile, icon: User },
    { href: '/faq', label: t.nav.faq, icon: Info },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/80 shadow-t-lg z-50 md:hidden">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link href={item.href} key={item.label}>
              <div
                className={cn(
                  'flex flex-col items-center justify-center gap-1 transition-colors duration-200 w-20',
                   isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className={cn(
                    "h-6 w-6", 
                    isActive && (item.href === '/discover' || item.href === '/messages') && 'fill-current',
                    item.premium && 'text-yellow-400'
                )} />
                <span className={cn("text-xs font-medium text-center", isActive ? "text-primary" : "text-muted-foreground")}>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
