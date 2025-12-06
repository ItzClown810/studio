'use client';

import Link from 'next/link';
import { chats, matches } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquareText } from 'lucide-react';

export default function MessagesPage() {
  const hasChats = Object.keys(chats).length > 0;

  return (
    <div className="container mx-auto px-0 md:px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 px-4 md:px-0">Mensagens</h1>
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
    </div>
  );
}
