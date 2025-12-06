'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Users, User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/discover', label: 'Discover', icon: Compass },
  { href: '/matches', label: 'Matches', icon: Users },
  { href: '/premium', label: 'Premium', icon: Sparkles, premium: true },
  { href: '/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/80 shadow-t-lg z-50 md:hidden">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link href={item.href} key={item.label}>
              <div
                className={cn(
                  'flex flex-col items-center justify-center gap-1 transition-colors duration-200',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.premium ? (
                   <span className="relative">
                    <Icon className="h-6 w-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full p-0.5" strokeWidth={2}/>
                  </span>
                ) : (
                  <Icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} />
                )
                }
                <span className="text-xs font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
