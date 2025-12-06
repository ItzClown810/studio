'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SlidersHorizontal, Zap, Timer } from 'lucide-react';
import { Button } from './ui/button';
import { useFilterStore } from '@/hooks/use-filter-store';
import { useUserStore } from '@/hooks/use-user-store';
import { useToast } from '@/hooks/use-toast';
import Logo from './Logo';
import { useEffect, useState } from 'react';
import { useTranslation } from '@/lib/i18n/context';

const BoostTimer = () => {
  const { boostEndTime } = useUserStore();
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!boostEndTime) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const end = new Date(boostEndTime).getTime();
      const distance = end - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft('00:00');
        return;
      }

      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      setTimeLeft(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [boostEndTime]);

  return (
    <div className="flex items-center gap-2 text-primary font-bold">
        <Timer className="h-5 w-5" />
        <span>{timeLeft}</span>
    </div>
  )
}

export default function DiscoverHeader() {
  const pathname = usePathname();
  const { onOpen } = useFilterStore();
  const { isPremium, isBoostActive, startBoost } = useUserStore();
  const { toast } = useToast();
  const { t } = useTranslation();

  if (pathname !== '/discover') {
    return null;
  }
  
  const handleBoost = () => {
    startBoost();
    toast({
        title: t.premium.boost.toast.title,
        description: t.premium.boost.toast.description,
    })
  }

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-transparent md:hidden">
      <Link href="/discover">
        <div className="flex items-center gap-1">
            <Logo className="h-8 w-8"/>
            <span className="text-xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Ritmaz</span>
        </div>
      </Link>
      <div className="flex items-center gap-2">
        {isPremium && (
            isBoostActive ? (
                <BoostTimer />
            ) : (
                <Button variant="ghost" size="icon" onClick={handleBoost}>
                    <Zap className="h-6 w-6 text-purple-500" />
                </Button>
            )
        )}
        <Button variant="ghost" size="icon" onClick={onOpen}>
          <SlidersHorizontal className="h-6 w-6 text-muted-foreground" />
        </Button>
      </div>
    </header>
  );
}

    