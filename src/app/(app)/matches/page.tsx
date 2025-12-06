'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Send, Plus, Users, Heart, Clock, Check, X } from 'lucide-react';
import { matches, users as allUsers, moments as initialMoments, Moment } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';
import { useFilterStore } from '@/hooks/use-filter-store';
import { parseDistance } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n/context';

type RequestStatus = 'idle' | 'pending' | 'accepted' | 'rejected';

export default function MatchesPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { distance, ageRange, unit } = useFilterStore();
  const [moments, setMoments] = useState<Moment[]>(initialMoments);
  const [chatRequests, setChatRequests] = useState<Record<string, RequestStatus>>({});

  const matchIds = useMemo(() => new Set(matches.map(m => m.id)), []);

  const onlineUsers = useMemo(() => {
    return allUsers
      .filter(user => {
        const userDistance = parseDistance(user.distance).value;
        const isWithinDistance = userDistance <= (unit === 'mi' ? distance * 1.60934 : distance);
        const isWithinAge = user.age >= ageRange[0] && user.age <= ageRange[1];
        return isWithinDistance && isWithinAge;
      })
      .sort((a, b) => parseDistance(a.distance).value - parseDistance(b.distance).value);
  }, [distance, ageRange, unit]);

  const handleLikeMoment = (momentId: string) => {
    setMoments(currentMoments =>
      currentMoments.map(moment => {
        if (moment.id === momentId) {
            // In a real app, you'd handle un-liking as well
            return { ...moment, likes: moment.likes + 1 };
        }
        return moment;
      })
    );
  };
  
  const handleRequestChat = (userId: string, userName: string) => {
    setChatRequests(prev => ({ ...prev, [userId]: 'pending' }));
    toast({
        title: t.explore.toast.requestSent.title,
        description: t.explore.toast.requestSent.description(userName),
    });

    // Simulate a response after a few seconds
    setTimeout(() => {
        const isAccepted = Math.random() > 0.5; // 50% chance of acceptance
        if (isAccepted) {
            setChatRequests(prev => ({ ...prev, [userId]: 'accepted' }));
            toast({
                title: t.explore.toast.requestAccepted.title,
                description: t.explore.toast.requestAccepted.description(userName),
            });
            // Here you would typically add the user to the matches list
        } else {
            setChatRequests(prev => ({ ...prev, [userId]: 'rejected' }));
             toast({
                variant: 'destructive',
                title: t.explore.toast.requestRejected.title,
                description: t.explore.toast.requestRejected.description(userName),
            });
        }
    }, 4000);
  };

  const getButtonForUser = (user: typeof onlineUsers[0]) => {
    const isMatch = matchIds.has(user.id);
    const requestStatus = chatRequests[user.id] || 'idle';

    if (isMatch || requestStatus === 'accepted') {
      return (
        <Button asChild size="sm" className="w-full mt-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <Link href={`/chat/${user.id}`}>
            <Send className="w-4 h-4 mr-2" />
            {t.explore.online.chatButton}
          </Link>
        </Button>
      );
    }
    
    switch (requestStatus) {
        case 'pending':
            return (
                <Button size="sm" className="w-full mt-2" disabled>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    {t.explore.online.requestStatus.pending}
                </Button>
            );
        case 'rejected':
             return (
                <Button size="sm" className="w-full mt-2" disabled variant="destructive">
                    <X className="w-4 h-4 mr-2" />
                    {t.explore.online.requestStatus.rejected}
                </Button>
            );
        case 'idle':
        default:
            return (
                <Button size="sm" className="w-full mt-2" variant="outline" onClick={() => handleRequestChat(user.id, user.name)}>
                    <Send className="w-4 h-4 mr-2" />
                    {t.explore.online.requestToChatButton}
                </Button>
            );
    }
  };


  return (
    <div className="container mx-auto px-0 md:px-4 py-8">
       <h1 className="text-3xl font-bold mb-6 px-4 md:px-0">{t.explore.title}</h1>
      <Tabs defaultValue="online" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="online">
                <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                {t.explore.tabs.online}
            </TabsTrigger>
          <TabsTrigger value="moments">{t.explore.tabs.moments}</TabsTrigger>
        </TabsList>

        <TabsContent value="online" className="mt-6 px-4 md:px-0">
            {onlineUsers.length > 0 ? (
            <Carousel
                opts={{
                align: 'start',
                loop: onlineUsers.length > 3,
                }}
                className="w-full"
            >
                <CarouselContent>
                {onlineUsers.map((user) => (
                    <CarouselItem key={user.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5">
                    <Card className="overflow-hidden">
                        <CardContent className="p-0 flex flex-col items-center text-center">
                        <div className="relative w-full aspect-[3/4]">
                            <Image
                            src={user.images[0]}
                            alt={user.name}
                            fill
                            className="object-cover"
                            data-ai-hint={user.imageHints[0]}
                            />
                        </div>
                        <div className='p-3 w-full'>
                            <p className="font-semibold truncate">{user.name}</p>
                            {getButtonForUser(user)}
                        </div>
                        </CardContent>
                    </Card>
                    </CarouselItem>
                ))}
                </CarouselContent>
                <CarouselPrevious className="ml-12 hidden sm:flex" />
                <CarouselNext className="mr-12 hidden sm:flex" />
            </Carousel>
            ) : (
                <div className="text-center text-foreground/80 flex flex-col items-center gap-6 py-8">
                    <div className="w-24 h-24 bg-pink-100 dark:bg-pink-500/10 rounded-full flex items-center justify-center">
                        <Users className="w-12 h-12 text-pink-500" />
                    </div>
                    <div className='space-y-1'>
                        <h3 className="text-xl font-semibold text-foreground">{t.explore.noOneOnline.title}</h3>
                        <p className="max-w-xs text-sm">{t.explore.noOneOnline.description}</p>
                    </div>
                </div>
            )}
        </TabsContent>
        
        <TabsContent value="moments" className="mt-6 px-2 md:px-0">
          <div className="space-y-6 max-w-lg mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>{t.explore.moments.share.title}</CardTitle>
                    <CardDescription>{t.explore.moments.share.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button className="w-full" variant="outline">
                        <Plus className="w-4 h-4 mr-2"/>
                        {t.explore.moments.share.button}
                    </Button>
                </CardContent>
            </Card>
            {moments.map((moment) => (
              <Card key={moment.id} className="overflow-hidden">
                <CardHeader className="flex flex-row items-center gap-3 p-4">
                    <Avatar>
                        <AvatarImage src={moment.userImage} />
                        <AvatarFallback>{moment.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">{moment.userName}</p>
                        <p className="text-xs text-muted-foreground">{moment.timestamp}</p>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="relative w-full aspect-square">
                        <Image 
                            src={moment.momentImage}
                            alt={`Moment from ${moment.userName}`}
                            fill
                            className="object-cover"
                            data-ai-hint={moment.momentImageHint}
                        />
                    </div>
                </CardContent>
                 <div className="p-2 flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleLikeMoment(moment.id)}>
                        <Heart className="w-6 h-6 text-muted-foreground" />
                    </Button>
                    <span className="text-sm font-semibold">{moment.likes} {t.explore.moments.likes}</span>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
