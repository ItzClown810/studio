'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SlidersHorizontal, Crown, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { useFilterStore } from '@/hooks/use-filter-store';
import Logo from './Logo';

export default function DiscoverHeader() {
  const pathname = usePathname();
  const { onOpen } = useFilterStore();

  if (pathname !== '/discover') {
    return null;
  }

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-transparent md:hidden">
      <Link href="/discover">
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
                <Logo className="h-8 w-8"/>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Ritmaz</span>
            </div>
        </div>
      </Link>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onOpen}>
          <SlidersHorizontal className="h-6 w-6 text-muted-foreground" />
        </Button>
      </div>
    </header>
  );
}
