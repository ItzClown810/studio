'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Lock, Sparkles, Send, Music, Heart, Plus, Users } from 'lucide-react';
import { matches, chats, users as allUsers, moments as initialMoments, Moment } from '@/lib/data';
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


export default function MatchesPage() {
  const { toast } = useToast();
  const { distance, ageRange } = useFilterStore();
  const [moments, setMoments] = useState<Moment[]>(initialMoments);

  const onlineUsers = useMemo(() => {
    return allUsers
      .filter(user => {
        const userDistance = parseDistance(user.distance);
        const isWithinDistance = userDistance <= distance;
        const isWithinAge = user.age >= ageRange[0] && user.age <= ageRange[1];
        return isWithinDistance && isWithinAge;
      })
      .sort((a, b) => parseDistance(a.distance) - parseDistance(b.distance));
  }, [distance, ageRange]);

  const handleChatRequest = (name: string) => {
    toast({
      title: 'Pedido de conversa enviado!',
      description: `A sua solicitação foi enviada para ${name}.`,
    });
  };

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

  return (
    <div className="container mx-auto px-0 md:px-4 py-8">
       <h1 className="text-3xl font-bold mb-6 px-4 md:px-0">Explorar</h1>
      <Tabs defaultValue="online" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="online">
                <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Online
            </TabsTrigger>
          <TabsTrigger value="moments">Momentos</TabsTrigger>
          <TabsTrigger value="messages">Mensagens</TabsTrigger>
          <TabsTrigger value="matches">Matches</TabsTrigger>
          <TabsTrigger value="likes">
            <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
            Likes
          </TabsTrigger>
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
                            <Button
                                size="sm"
                                className="w-full mt-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                                onClick={() => handleChatRequest(user.name)}
                            >
                                <Send className="w-4 h-4 mr-2" />
                                Conversar
                            </Button>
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
                        <h3 className="text-xl font-semibold text-foreground">Ninguém online por perto</h3>
                        <p className="max-w-xs text-sm">Tente ajustar os seus filtros para ver mais pessoas.</p>
                    </div>
                </div>
            )}
        </TabsContent>
        
        <TabsContent value="moments" className="mt-6 px-2 md:px-0">
          <div className="space-y-6 max-w-lg mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Partilhar um momento</CardTitle>
                    <CardDescription>Partilhe uma foto do seu dia com os seus matches.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button className="w-full" variant="outline">
                        <Plus className="w-4 h-4 mr-2"/>
                        Adicionar ao seu dia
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
                    <span className="text-sm font-semibold">{moment.likes} likes</span>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="messages" className="mt-6 px-4 md:px-0">
          <div className="space-y-4">
            {Object.entries(chats).map(([matchId, messages]) => {
              const matchInfo =
                matches.find((m) => `match-${m.id.split('-')[1]}` === matchId) ||
                matches.find(m => m.id === matchId) ||
                matches[0];
              const lastMessage = messages[messages.length - 1];
              return (
                <Link href={`/chat/${matchId}`} key={matchId}>
                  <div className="flex items-center gap-4 p-2 rounded-lg hover:bg-secondary transition-colors">
                    <Avatar className="h-14 w-14">
                      <AvatarImage
                        src={matchInfo.images[0]}
                        data-ai-hint={matchInfo.imageHints[0]}
                      />
                      <AvatarFallback>
                        {matchInfo.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold">{matchInfo.name}</h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {lastMessage.text}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {lastMessage.timestamp}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </TabsContent>
        <TabsContent value="matches" className="mt-6 px-4 md:px-0">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {matches.map((match) => (
              <Link href={`/chat/${match.id}`} key={match.id}>
                <div className="relative aspect-[3/4] group">
                  <Image
                    src={match.images[0]}
                    alt={match.name}
                    fill
                    className="rounded-lg object-cover"
                    data-ai-hint={match.imageHints[0]}
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg group-hover:bg-black/20 transition-colors" />
                  <p className="absolute bottom-2 left-2 text-white font-bold">
                    {match.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="likes" className="mt-6 px-4 md:px-0">
          <Card className="relative p-8 overflow-hidden text-center">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 blur-md select-none">
              {matches.map((match, index) => (
                <div key={index} className="relative aspect-[3/4]">
                  <Image
                    src={match.images[0]}
                    alt="Blurred user"
                    fill
                    className="rounded-lg object-cover"
                    data-ai-hint={match.imageHints[0]}
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4">
              <Lock className="w-12 h-12 text-yellow-400" />
              <h3 className="text-xl font-bold mt-4 text-white">
                Veja quem gostou de si
              </h3>
              <p className="text-muted-foreground mt-2">
                Atualize para Premium para ver todos que deslizaram para a direita em si.
              </p>
              <Button
                asChild
                className="mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              >
                <Link href="/premium">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Desbloquear Premium
                </Link>
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
