'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, Compass, Crown, User, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from './Logo';
import { Button } from './ui/button';

const navItems = [
  { href: '/discover', label: 'Descobrir', icon: Flame },
  { href: '/matches', label: 'Explorar', icon: Compass },
  { href: '/messages', label: 'Mensagens', icon: MessageSquare },
  { href: '/premium', label: 'Premium', icon: Crown, premium: true },
  { href: '/profile', label: 'Perfil', icon: User },
];

export default function SideNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full p-4">
        <div className="px-2 pb-6">
            <Link href="/discover" className="flex items-center gap-2">
                <Logo className="h-10 w-10" />
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Ritmaz</span>
            </Link>
        </div>
        <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
                <Button 
                    asChild 
                    key={item.label}
                    variant={isActive ? 'secondary' : 'ghost'}
                    className="justify-start gap-3"
                >
                    <Link href={item.href}>
                        <Icon className={cn("h-5 w-5", item.premium && 'text-yellow-400')} />
                        <span className="font-semibold">{item.label}</span>
                    </Link>
                </Button>
            );
            })}
      </nav>
    </div>
  );
}
