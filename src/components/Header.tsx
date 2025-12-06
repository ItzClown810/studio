'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SlidersHorizontal, Crown, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { useFilterStore } from '@/hooks/use-filter-store';
import Logo from './Logo';

export default function Header() {
  const pathname = usePathname();
  const { onOpen } = useFilterStore();

  const getPageTitle = () => {
    if (pathname.startsWith('/discover')) return 'Discover';
    if (pathname.startsWith('/matches')) return 'Explore';
    if (pathname.startsWith('/messages')) return 'Messages';
    if (pathname.startsWith('/premium')) return 'Premium';
    if (pathname.startsWith('/profile/settings')) return 'Settings';
    if (pathname.startsWith('/profile')) return 'Profile';
    if (pathname.startsWith('/chat')) return 'Chat';
    return 'Ritmaz';
  };

  return (
    <header className="sticky top-0 z-10 hidden md:flex items-center justify-between p-4 border-b bg-card">
        <h1 className="text-xl font-bold">{getPageTitle()}</h1>
      <div className="flex items-center gap-4">
        {pathname === '/discover' && (
            <Button variant="outline" size="sm" onClick={onOpen}>
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
            </Button>
        )}
        <Button asChild variant="premium" size="sm">
            <Link href="/premium">
                <Crown className="h-4 w-4 mr-2 text-yellow-400" />
                <span>Go Premium</span>
            </Link>
        </Button>
      </div>
    </header>
  );
}
