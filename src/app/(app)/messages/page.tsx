'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { chats, matches, User } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquareText, Lock, Sparkles } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProfileDetailView, UserWithCompatibility } from '@/app/(app)/discover/page';
import { calculateMusicCompatibility } from '@/lib/utils';

export default function MessagesPage() {
  const hasChats = Object.keys(chats).length > 0;
  const [detailedViewUser, setDetailedViewUser] = useState<UserWithCompatibility | null>(null);

  const handleOpenProfile = (user: User) => {
    const userWithCompatibility = {
        ...user,
        compatibility: calculateMusicCompatibility(user),
    };
    setDetailedViewUser(userWithCompatibility);
  };

  return (
    <>
      <div className="container mx-auto px-0 md:px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 px-4 md:px-0">Caixa de Entrada</h1>
        <Tabs defaultValue="messages" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="messages">Mensagens</TabsTrigger>
            <TabsTrigger value="matches">Matches</TabsTrigger>
            <TabsTrigger value="likes">
              <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
              Likes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="messages" className="mt-6">
            {hasChats ? (
              <div className="space-y-4">
                {Object.entries(chats).map(([matchId, messages]) => {
                  const matchInfo =
                    matches.find((m) => `match-${m.id.split('-')[1]}` === matchId) ||
                    matches.find((m) => m.id === matchId) ||
                    matches[0];
                  const lastMessage = messages[messages.length - 1];
                  return (
                    <Link href={`/chat/${matchId}`} key={matchId}>
                      <div className="flex items-center gap-4 p-2 mx-4 md:mx-0 rounded-lg hover:bg-secondary transition-colors">
                        <Avatar className="h-14 w-14">
                          <AvatarImage
                            src={matchInfo.images[0]}
                            data-ai-hint={matchInfo.imageHints[0]}
                          />
                          <AvatarFallback>
                            {matchInfo.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                          <h3 className="font-semibold">{matchInfo.name}</h3>
                          <p className="text-sm text-muted-foreground truncate">
                            {lastMessage.text}
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground self-start mt-1">
                          {lastMessage.timestamp}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center text-foreground/80 flex flex-col items-center gap-6 py-16">
                  <div className="w-24 h-24 bg-pink-100 dark:bg-pink-500/10 rounded-full flex items-center justify-center">
                      <MessageSquareText className="w-12 h-12 text-pink-500" />
                  </div>
                  <div className='space-y-1'>
                      <h3 className="text-xl font-semibold text-foreground">Sem mensagens ainda</h3>
                      <p className="max-w-xs text-sm">Quando encontrar um match, as suas conversas aparecerão aqui.</p>
                  </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="matches" className="mt-6 px-4 md:px-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {matches.map((match) => (
                  <div key={match.id} onClick={() => handleOpenProfile(match)} className="cursor-pointer">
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
                  </div>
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
      {detailedViewUser && <ProfileDetailView user={detailedViewUser} onClose={() => setDetailedViewUser(null)} />}
    </>
  );
}
