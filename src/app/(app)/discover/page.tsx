'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Heart, X, Music, Rewind, RefreshCw, Info, XCircle, Sparkles, Tv, PlayCircle, MessageSquare } from 'lucide-react';
import { users as initialUsers, User as UserType } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn, parseDistance, calculateMusicCompatibility, MI_TO_KM } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useFilterStore } from '@/hooks/use-filter-store';
import { useUserStore } from '@/hooks/use-user-store';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useTranslation } from '@/lib/i18n/context';


export type UserWithCompatibility = UserType & { compatibility: number };

export function ProfileDetailView({ user, onClose }: { user: UserWithCompatibility, onClose: () => void }) {
    const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
    const { t } = useTranslation();

    return (
        <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in-0"
            onClick={onClose}
        >
            <div 
                className="bg-card w-full max-w-md h-[90vh] rounded-2xl overflow-y-auto relative"
                onClick={(e) => e.stopPropagation()}
            >
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-20 bg-black/50 hover:bg-black/70 rounded-full text-white" onClick={onClose}>
                    <X className="w-5 h-5" />
                </Button>

                <Carousel className="w-full">
                    <CarouselContent>
                        {user.images.map((img, index) => (
                            <CarouselItem key={index}>
                                <div className="relative w-full h-[50vh] md:h-[60vh] cursor-pointer" onClick={() => setFullscreenImage(img)}>
                                    <Image src={img} alt={`${user.name}'s photo ${index + 1}`} fill className="object-cover" data-ai-hint={user.imageHints[index]} />
                                    <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/50 to-transparent" />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                     {user.images.length > 1 && (
                        <>
                            <CarouselPrevious className="left-4" />
                            <CarouselNext className="right-4" />
                        </>
                    )}
                </Carousel>
                
                <div className="p-6 space-y-6">
                     <div className='flex justify-between items-start'>
                        <div>
                            <h2 className="text-3xl font-bold">{user.name}, {user.age}</h2>
                            <p className="text-md text-slate-300 mt-1">{user.distance}</p>
                        </div>
                        <Button asChild className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                            <Link href={`/chat/${user.id}`}>
                                <MessageSquare className="w-4 h-4 mr-2" />
                                {t.discover.profile.chatButton}
                            </Link>
                        </Button>
                    </div>
                    <p className="text-slate-200">{user.bio}</p>
                     <div>
                        <h3 className="font-semibold text-lg mb-3">{t.discover.profile.lookingFor}</h3>
                        <div className="flex flex-wrap gap-2">
                            {user.relationshipGoals.map(goal => (
                                <Badge key={goal} variant="secondary" className="bg-white/20 text-white backdrop-blur-sm border-0">{t.filters.relationship.options[goal as keyof typeof t.filters.relationship.options]}</Badge>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg mb-3">{t.discover.profile.interestsTitle}</h3>
                        <div className="flex flex-wrap gap-2">
                            {user.interests.map(interest => (
                                <Badge key={interest} variant="secondary" className="bg-white/20 text-white backdrop-blur-sm border-0">{interest}</Badge>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg mb-3">{t.discover.profile.playlistsTitle}</h3>
                        {user.playlists.map((playlist) => (
                            <a key={playlist.name} href={playlist.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors mt-2">
                                <Music className="w-5 h-5 text-primary"/>
                                <span className="font-medium">{playlist.name}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {fullscreenImage && (
                <div 
                    className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center animate-in fade-in-0"
                    onClick={() => setFullscreenImage(null)}
                >
                    <Button variant="ghost" size="icon" className="absolute top-4 right-4 z-20 text-white" onClick={() => setFullscreenImage(null)}>
                        <XCircle className="w-8 h-8" />
                    </Button>
                    <div className="relative w-full h-full">
                        <Image src={fullscreenImage} alt="Fullscreen" fill className="object-contain" />
                    </div>
                </div>
            )}
        </div>
    );
}

export default function DiscoverPage() {
  const [swipeState, setSwipeState] = useState<'left' | 'right' | null>(null);
  const { toast } = useToast();
  const { distance, ageRange, unit, gender, orientation, relationshipGoals } = useFilterStore();
  const { isPremium, likes, useLike } = useUserStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [detailedViewUser, setDetailedViewUser] = useState<UserWithCompatibility | null>(null);
  const [showLikeLimitModal, setShowLikeLimitModal] = useState(false);
  const [showAdModal, setShowAdModal] = useState(false);
  const { t } = useTranslation();

  // Swipe gesture states
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  const sortedAndFilteredUsers = useMemo(() => {
    return initialUsers
      .map(user => {
        const parsedDist = parseDistance(user.distance);
        let distanceInKm = parsedDist.value;
        if (parsedDist.unit === 'mi') {
            distanceInKm = parsedDist.value * MI_TO_KM;
        }

        const maxDistanceInKm = unit === 'mi' ? distance * MI_TO_KM : distance;

        const isWithinDistance = distanceInKm <= maxDistanceInKm;
        const isWithinAge = user.age >= ageRange[0] && user.age <= ageRange[1];
        const isMatchingGender = gender === 'all' || user.gender === gender;
        const isMatchingOrientation = orientation === 'all' || user.orientation === orientation;
        const isMatchingGoals = relationshipGoals.length === 0 || user.relationshipGoals.some(goal => relationshipGoals.includes(goal));


        let displayDistance: string;
        if (unit === 'km') {
            displayDistance = `${Math.round(distanceInKm)} km ${t.discover.distance.away}`;
        } else {
            const distanceInMi = distanceInKm / MI_TO_KM;
            displayDistance = `${Math.round(distanceInMi)} miles ${t.discover.distance.away}`;
        }

        if (isWithinDistance && isWithinAge && isMatchingGender && isMatchingOrientation && isMatchingGoals) {
          return {
            ...user,
            distance: displayDistance,
            compatibility: calculateMusicCompatibility(user),
          };
        }
        return null;
      })
      .filter((user): user is UserType & { compatibility: number } => user !== null)
      .sort((a, b) => b.compatibility - a.compatibility);
  }, [distance, ageRange, unit, gender, orientation, relationshipGoals, t]);

  const [displayedUsers, setDisplayedUsers] = useState<UserWithCompatibility[]>(sortedAndFilteredUsers);

  useEffect(() => {
    setDisplayedUsers(sortedAndFilteredUsers);
    setCurrentIndex(0);
  }, [sortedAndFilteredUsers]);
  
  const handlePlayPreview = () => {
    toast({
      title: t.discover.toast.featureComingSoon.title,
      description: t.discover.toast.featureComingSoon.description,
    });
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    if (currentIndex >= displayedUsers.length) return;

    if (direction === 'right') {
        if (!isPremium && likes >= 40) {
            setShowLikeLimitModal(true);
            resetCardPosition();
            return;
        }
        
        if (!isPremium && (likes + 1) % 10 === 0 && likes > 0) {
            setShowAdModal(true);
        }

        useLike();
    }

    setSwipeState(direction);

    if (displayedUsers[currentIndex].name === 'Chloe' && direction === 'right') {
        setTimeout(() => {
             toast({
                title: t.discover.toast.itsAMatch.title,
                description: t.discover.toast.itsAMatch.description,
                action: <Button asChild variant="outline"><Link href="/matches">{t.discover.toast.itsAMatch.action}</Link></Button>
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
    if (!cardRef.current || detailedViewUser) return;
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
    if(cardRef.current) cardRef.current.style.transition = 'none';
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
    // Do not reset dragOffset here to check it in handleClick
  };
  
  const handleClick = () => {
    // Only open detail view if not dragging and card has barely moved
    if (!isDragging && Math.abs(dragOffset) < 5) {
      setDetailedViewUser(currentUser);
    }
    // Reset drag offset after click/drag end is fully processed
    setDragOffset(0);
  };

  const reloadUsers = () => {
    setDisplayedUsers(sortedAndFilteredUsers);
    setCurrentIndex(0);
  }
  
  const currentUser = displayedUsers[currentIndex];

  const cardStyle = swipeState ? {} : { transform: `translateX(${dragOffset}px) rotate(${dragOffset/20}deg)`, transition: isDragging ? 'none' : 'transform 0.3s ease-out' };

  return (
    <>
    <AlertDialog open={showLikeLimitModal} onOpenChange={setShowLikeLimitModal}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <div className="flex justify-center">
                <Sparkles className="w-12 h-12 text-yellow-400" />
            </div>
            <AlertDialogTitle className="text-center">{t.discover.likeLimitModal.title}</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
                {t.discover.likeLimitModal.description}
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className='flex-col gap-2'>
            <AlertDialogAction asChild>
                <Link href="/premium" className={cn(buttonVariants({ size: 'lg' }), 'w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white')}>
                    {t.discover.likeLimitModal.upgradeButton}
                </Link>
            </AlertDialogAction>
            <AlertDialogCancel>{t.discover.likeLimitModal.cancelButton}</AlertDialogCancel>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>

    <AlertDialog open={showAdModal} onOpenChange={setShowAdModal}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <div className="flex justify-center">
                <Tv className="w-12 h-12 text-muted-foreground" />
            </div>
            <AlertDialogTitle className="text-center">{t.discover.adModal.title}</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
                {t.discover.adModal.description}
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowAdModal(false)}>{t.discover.adModal.closeButton}</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>


    <div 
        className={cn("flex flex-col h-screen overflow-hidden", currentUser ? "bg-[#4F4F4F]" : "bg-gradient-to-b from-rose-50 to-white dark:from-rose-950/20 dark:to-background")}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
    >
        <div className="flex-grow flex items-center justify-center p-4 relative select-none overflow-hidden">
            {currentUser ? (
                 <div
                    ref={cardRef}
                    className={cn(
                        "w-full max-w-sm h-full relative cursor-pointer",
                        isDragging && "cursor-grabbing",
                        swipeState === 'right' && 'animate-swipe-out-right',
                        swipeState === 'left' && 'animate-swipe-out-left',
                    )}
                    onMouseDown={handleDragStart}
                    onTouchStart={handleDragStart}
                    onClick={handleClick}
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
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/10 to-transparent" />


                        {(swipeState === 'right' || (isDragging && dragOffset > 0)) && (
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform -rotate-12" style={{opacity: Math.abs(dragOffset) / (cardRef.current?.offsetWidth ?? 1 / 3)}}>
                                <div className="border-4 border-green-400 text-green-400 rounded-lg p-4">
                                    <h2 className="text-4xl font-bold uppercase tracking-widest">{t.discover.swipeLabels.like}</h2>
                                </div>
                            </div>
                        )}
                        {(swipeState === 'left' || (isDragging && dragOffset < 0)) && (
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform rotate-12" style={{opacity: Math.abs(dragOffset) / (cardRef.current?.offsetWidth ?? 1 / 3)}}>
                                <div className="border-4 border-red-500 text-red-500 rounded-lg p-4">
                                    <h2 className="text-4xl font-bold uppercase tracking-widest">{t.discover.swipeLabels.nope}</h2>
                                </div>
                            </div>
                        )}
                        
                        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm p-3 rounded-xl text-center">
                            <div className="text-pink-400 font-bold text-3xl">{currentUser.compatibility}</div>
                            <div className="text-white text-xs uppercase tracking-wider">{t.discover.musicScore}</div>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-4">
                            <div>
                                <h2 className="text-3xl font-bold">{currentUser.name}, {currentUser.age}</h2>
                                <p className="text-md text-slate-300 mt-1">{currentUser.distance}</p>
                            </div>
                            
                            {currentUser.favoriteSong && (
                            <div className="bg-white/10 backdrop-blur-md p-3 rounded-lg flex items-center gap-3">
                                <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0" onClick={handlePlayPreview}>
                                    <PlayCircle className="w-8 h-8" />
                                </Button>
                                <div>
                                    <p className="font-semibold text-sm leading-tight">{currentUser.favoriteSong.title}</p>
                                    <p className="text-xs text-slate-300">{currentUser.favoriteSong.artist}</p>
                                </div>
                            </div>
                            )}

                            <p className="mt-2 text-slate-200 line-clamp-2">{currentUser.bio}</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center text-foreground/80 flex flex-col items-center gap-6">
                    <div className="w-32 h-32 bg-pink-100 dark:bg-pink-500/10 rounded-full flex items-center justify-center">
                        <Music className="w-16 h-16 text-pink-500" />
                    </div>
                    <div className='space-y-2'>
                        <h3 className="text-2xl font-semibold text-foreground">{t.discover.noMoreProfiles.title}</h3>
                        <p className="max-w-xs">{t.discover.noMoreProfiles.description}</p>
                    </div>
                    <Button onClick={reloadUsers} size="lg" className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold">
                        <RefreshCw className="mr-2 h-4 w-4" />
                        {t.discover.noMoreProfiles.searchAgainButton}
                    </Button>
                </div>
            )}
        </div>
      
        {currentUser && (
            <div className="fixed bottom-0 left-0 right-0 z-20 flex justify-center items-center gap-4 py-4 md:py-6 bg-black/50 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none md:relative">
                <Button variant="outline" size="icon" className="w-16 h-16 rounded-full bg-card/80 border-yellow-500/50 hover:bg-card text-yellow-500" disabled={!currentUser || isDragging}>
                    <Rewind className="w-7 h-7" />
                </Button>
                <Button onClick={() => handleSwipe('left')} variant="outline" size="icon" className="w-20 h-20 rounded-full bg-card/80 border-red-500/50 hover:bg-card text-red-500" disabled={!currentUser || isDragging}>
                    <X className="w-10 h-10" />
                </Button>
                <Button onClick={() => handleSwipe('right')} variant="outline" size="icon" className="w-20 h-20 rounded-full bg-card/80 border-green-500/50 hover:bg-card text-green-500" disabled={!currentUser || isDragging}>
                    <Heart className="w-10 h-10" />
                </Button>
                <Button onClick={() => setDetailedViewUser(currentUser)} variant="outline" size="icon" className="w-16 h-16 rounded-full bg-card/80 border-purple-500/50 hover:bg-card text-purple-500" disabled={!currentUser || isDragging}>
                    <Info className="w-7 h-7" />
                </Button>
            </div>
        )}
    </div>

    {detailedViewUser && <ProfileDetailView user={detailedViewUser} onClose={() => setDetailedViewUser(null)} />}
    </>
  );
}
