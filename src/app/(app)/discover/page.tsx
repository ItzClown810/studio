'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, X, Music, User, Info, Rewind, RefreshCw } from 'lucide-react';
import { users as initialUsers, User as UserType } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function DiscoverPage() {
  const [users, setUsers] = useState(initialUsers);
  const [swipeState, setSwipeState] = useState<'left' | 'right' | null>(null);
  const { toast } = useToast();

  const handleSwipe = (direction: 'left' | 'right') => {
    if (users.length === 0) return;
    setSwipeState(direction);

    // It's a match with Chloe!
    if (users[0].name === 'Chloe' && direction === 'right') {
        setTimeout(() => {
             toast({
                title: "It's a Match! 🎶",
                description: "You and Chloe have liked each other. Start a conversation!",
                action: <Button asChild variant="outline"><Link href="/matches">Go to Matches</Link></Button>
            });
        }, 600);
    }
    
    setTimeout(() => {
      setUsers((prevUsers) => prevUsers.slice(1));
      setSwipeState(null);
    }, 500);
  };

  const reloadUsers = () => {
    setUsers(initialUsers);
  }
  
  const currentUser = users[0];

  return (
    <div className={cn("flex flex-col h-screen overflow-hidden", currentUser ? "bg-black" : "bg-gradient-to-b from-rose-50 to-white dark:from-rose-950/20 dark:to-background")}>
        <div className="flex-grow flex items-center justify-center p-4 relative">
            {currentUser ? (
                 <div
                    className={cn(
                        "w-full max-w-sm h-[80vh] max-h-[700px] relative transition-all duration-500 ease-out",
                        swipeState === 'right' && 'animate-swipe-out-right',
                        swipeState === 'left' && 'animate-swipe-out-left',
                    )}
                 >
                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-card">
                        <Image
                            src={currentUser.images[0]}
                            alt={currentUser.name}
                            fill
                            className="object-cover"
                            data-ai-hint={currentUser.imageHints[0]}
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                            <h2 className="text-3xl font-bold">{currentUser.name}, {currentUser.age}</h2>
                            <p className="text-md text-slate-300 mt-1">{currentUser.distance}</p>
                            <p className="mt-2 text-slate-200 line-clamp-2">{currentUser.bio}</p>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {currentUser.interests.map(interest => (
                                    <Badge key={interest} variant="secondary" className="bg-white/20 text-white backdrop-blur-sm border-0">{interest}</Badge>
                                ))}
                            </div>
                             <a href={currentUser.playlists[0].url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mt-4 text-pink-400 font-semibold hover:text-pink-300 transition-colors">
                                <Music className="w-5 h-5"/>
                                <span>{currentUser.playlists[0].name}</span>
                            </a>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center text-foreground/80 flex flex-col items-center gap-6">
                    <div className="w-32 h-32 bg-pink-100 dark:bg-pink-500/10 rounded-full flex items-center justify-center">
                        <Music className="w-16 h-16 text-pink-500" />
                    </div>
                    <div className='space-y-2'>
                        <h3 className="text-2xl font-semibold text-foreground">Sem mais perfis por agora</h3>
                        <p className="max-w-xs">Volta mais tarde para descobrir novas pessoas com a tua vibe musical!</p>
                    </div>
                    <Button onClick={reloadUsers} size="lg" className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Atualizar
                    </Button>
                </div>
            )}
        </div>
      
        {currentUser && (
            <div className="pb-24 md:pb-4 flex justify-center items-center gap-4">
                <Button variant="outline" size="icon" className="w-16 h-16 rounded-full bg-card/80 border-yellow-500/50 hover:bg-card text-yellow-500" disabled={!currentUser}>
                    <Rewind className="w-7 h-7" />
                </Button>
                <Button onClick={() => handleSwipe('left')} variant="outline" size="icon" className="w-20 h-20 rounded-full bg-card/80 border-red-500/50 hover:bg-card text-red-500" disabled={!currentUser}>
                    <X className="w-10 h-10" />
                </Button>
                <Button onClick={() => handleSwipe('right')} variant="outline" size="icon" className="w-20 h-20 rounded-full bg-card/80 border-green-500/50 hover:bg-card text-green-500" disabled={!currentUser}>
                    <Heart className="w-10 h-10" />
                </Button>
                <Button variant="outline" size="icon" className="w-16 h-16 rounded-full bg-card/80 border-purple-500/50 hover:bg-card text-purple-500" disabled={!currentUser}>
                    <Info className="w-7 h-7" />
                </Button>
            </div>
        )}
    </div>
  );
}
