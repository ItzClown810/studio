'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SlidersHorizontal, Crown, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { useFilterStore } from '@/hooks/use-filter-store';

export default function DiscoverHeader() {
  const pathname = usePathname();
  const { onOpen } = useFilterStore();

  if (pathname !== '/discover') {
    return null;
  }

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-transparent md:hidden">
      <Link href="/">
        <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-1.5 rounded-lg">
                <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
            </div>
          <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Ritmaz</span>
        </div>
      </Link>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onOpen}>
          <SlidersHorizontal className="h-6 w-6 text-muted-foreground" />
        </Button>
        <Link href="/premium">
            <div className="flex items-center gap-2 rounded-full bg-card p-1.5 pr-3 shadow">
                <Crown className="h-5 w-5 text-yellow-400" />
                <Heart className="h-5 w-5 text-pink-500" />
                <span className="font-bold text-sm">0</span>
            </div>
        </Link>
      </div>
    </header>
  );
}
