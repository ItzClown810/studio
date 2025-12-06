'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Heart, X, Music, Rewind, RefreshCw } from 'lucide-react';
import { users as initialUsers, User as UserType } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn, parseDistance, calculateMusicCompatibility } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useFilterStore } from '@/hooks/use-filter-store';

type UserWithCompatibility = UserType & { compatibility: number };

export default function DiscoverPage() {
  const [swipeState, setSwipeState] = useState<'left' | 'right' | null>(null);
  const { toast } = useToast();
  const { distance, ageRange } = useFilterStore();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Swipe gesture states
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  const sortedAndFilteredUsers = useMemo(() => {
    return initialUsers
      .map(user => ({
        ...user,
        compatibility: calculateMusicCompatibility(user),
      }))
      .filter(user => {
        const userDistance = parseDistance(user.distance);
        const isWithinDistance = userDistance <= distance;
        const isWithinAge = user.age >= ageRange[0] && user.age <= ageRange[1];
        return isWithinDistance && isWithinAge;
      })
      .sort((a, b) => b.compatibility - a.compatibility);
  }, [distance, ageRange]);

  const [displayedUsers, setDisplayedUsers] = useState<UserWithCompatibility[]>(sortedAndFilteredUsers);

  useEffect(() => {
    setDisplayedUsers(sortedAndFilteredUsers);
    setCurrentIndex(0);
  }, [sortedAndFilteredUsers]);

  const handleSwipe = (direction: 'left' | 'right') => {
    if (currentIndex >= displayedUsers.length) return;
    setSwipeState(direction);

    if (displayedUsers[currentIndex].name === 'Chloe' && direction === 'right') {
        setTimeout(() => {
             toast({
                title: "It's a Match! 🎶",
                description: "You and Chloe have liked each other. Start a conversation!",
                action: <Button asChild variant="outline"><Link href="/matches">Go to Matches</Link></Button>
            });
        }, 600);
    }
    
    setTimeout(() => {
      setCurrentIndex(prevIndex => prevIndex + 1);
      setSwipeState(null);
    }, 500);
  };
  
  const resetCardPosition = () => {
    setIsDragging(false);
    setDragOffset(0);
    if(cardRef.current) {
      cardRef.current.style.transition = 'transform 0.3s ease-out';
      cardRef.current.style.transform = `translateX(0px) rotate(0deg)`;
    }
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (!cardRef.current) return;
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
    cardRef.current.style.transition = 'none';
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !cardRef.current) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const offset = clientX - startX;
    setDragOffset(offset);
    const rotation = offset / 20; // rotation effect
    cardRef.current.style.transform = `translateX(${offset}px) rotate(${rotation}deg)`;
  };

  const handleDragEnd = () => {
    if (!isDragging || !cardRef.current) return;
    
    const swipeThreshold = cardRef.current.offsetWidth / 3;

    if (dragOffset > swipeThreshold) {
      handleSwipe('right');
    } else if (dragOffset < -swipeThreshold) {
      handleSwipe('left');
    } else {
      resetCardPosition();
    }
    setIsDragging(false);
    setDragOffset(0);
  };

  const reloadUsers = () => {
    setDisplayedUsers(sortedAndFilteredUsers);
    setCurrentIndex(0);
  }
  
  const currentUser = displayedUsers[currentIndex];

  const cardStyle = swipeState ? {} : { transform: `translateX(${dragOffset}px) rotate(${dragOffset/20}deg)`, transition: isDragging ? 'none' : 'transform 0.3s ease-out' };

  return (
    <div 
        className={cn("flex flex-col h-screen overflow-hidden", currentUser ? "bg-black" : "bg-gradient-to-b from-rose-50 to-white dark:from-rose-950/20 dark:to-background")}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
    >
        <div className="flex-grow flex items-center justify-center p-4 relative select-none">
            {currentUser ? (
                 <div
                    ref={cardRef}
                    className={cn(
                        "w-full max-w-sm h-[80vh] max-h-[700px] relative cursor-grab",
                        isDragging && "cursor-grabbing",
                        swipeState === 'right' && 'animate-swipe-out-right',
                        swipeState === 'left' && 'animate-swipe-out-left',
                    )}
                    onMouseDown={handleDragStart}
                    onTouchStart={handleDragStart}
                    style={cardStyle}
                 >
                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-card">
                        <Image
                            src={currentUser.images[0]}
                            alt={currentUser.name}
                            fill
                            className="object-cover pointer-events-none"
                            data-ai-hint={currentUser.imageHints[0]}
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {(swipeState === 'right' || (isDragging && dragOffset > 0)) && (
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform -rotate-12" style={{opacity: Math.abs(dragOffset) / (cardRef.current?.offsetWidth ?? 1 / 3)}}>
                                <div className="border-4 border-green-400 text-green-400 rounded-lg p-4">
                                    <h2 className="text-4xl font-bold uppercase tracking-widest">Like</h2>
                                </div>
                            </div>
                        )}
                        {(swipeState === 'left' || (isDragging && dragOffset < 0)) && (
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform rotate-12" style={{opacity: Math.abs(dragOffset) / (cardRef.current?.offsetWidth ?? 1 / 3)}}>
                                <div className="border-4 border-red-500 text-red-500 rounded-lg p-4">
                                    <h2 className="text-4xl font-bold uppercase tracking-widest">Nope</h2>
                                </div>
                            </div>
                        )}
                        
                        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm p-3 rounded-xl text-center">
                            <div className="text-pink-400 font-bold text-3xl">{currentUser.compatibility}</div>
                            <div className="text-white text-xs uppercase tracking-wider">Music Score</div>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                            <h2 className="text-3xl font-bold">{currentUser.name}, {currentUser.age}</h2>
                            <p className="text-md text-slate-300 mt-1">{currentUser.distance}</p>
                            <p className="mt-2 text-slate-200 line-clamp-2">{currentUser.bio}</p>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {currentUser.interests.map(interest => (
                                    <Badge key={interest} variant="secondary" className="bg-white/20 text-white backdrop-blur-sm border-0">{interest}</Badge>
                                ))}
                            </div>
                             {currentUser.playlists.map((playlist) => (
                                <a key={playlist.name} href={playlist.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mt-4 text-pink-400 font-semibold hover:text-pink-300 transition-colors">
                                    <Music className="w-5 h-5"/>
                                    <span>{playlist.name}</span>
                                </a>
                            ))}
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
                        <p className="max-w-xs">Tenta ajustar os teus filtros ou volta mais tarde!</p>
                    </div>
                    <Button onClick={reloadUsers} size="lg" className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Procurar novamente
                    </Button>
                </div>
            )}
        </div>
      
        {currentUser && (
            <div className="pb-24 md:pb-4 flex justify-center items-center gap-4">
                <Button variant="outline" size="icon" className="w-16 h-16 rounded-full bg-card/80 border-yellow-500/50 hover:bg-card text-yellow-500" disabled={!currentUser || isDragging}>
                    <Rewind className="w-7 h-7" />
                </Button>
                <Button onClick={() => handleSwipe('left')} variant="outline" size="icon" className="w-20 h-20 rounded-full bg-card/80 border-red-500/50 hover:bg-card text-red-500" disabled={!currentUser || isDragging}>
                    <X className="w-10 h-10" />
                </Button>
                <Button onClick={() => handleSwipe('right')} variant="outline" size="icon" className="w-20 h-20 rounded-full bg-card/80 border-green-500/50 hover:bg-card text-green-500" disabled={!currentUser || isDragging}>
                    <Heart className="w-10 h-10" />
                </Button>
                <Button variant="outline" size="icon" className="w-16 h-16 rounded-full bg-card/80 border-purple-500/50 hover:bg-card text-purple-500" disabled={!currentUser || isDragging}>
                    <span className="font-bold text-lg">i</span>
                </Button>
            </div>
        )}
    </div>
  );
