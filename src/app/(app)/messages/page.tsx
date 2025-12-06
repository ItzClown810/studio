'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { chats, matches, User, users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquareText, Lock, Sparkles, Archive } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { ProfileDetailView, UserWithCompatibility } from '@/app/(app)/discover/page';
import { calculateMusicCompatibility } from '@/lib/utils';
import { useUserStore } from '@/hooks/use-user-store';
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
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n/context';

export default function MessagesPage() {
  const { t } = useTranslation();
  const [detailedViewUser, setDetailedViewUser] = useState<UserWithCompatibility | null>(null);
  const [showArchivePremiumModal, setShowArchivePremiumModal] = useState(false);
  const { isPremium } = useUserStore();
  
  const [activeChats, setActiveChats] = useState<[string, any][]>([]);
  const [archivedChats, setArchivedChats] = useState<[string, any][]>([]);

  useEffect(() => {
    const now = new Date();
    const active: [string, any][] = [];
    const archived: [string, any][] = [];

    Object.entries(chats).forEach(([matchId, chatThread]) => {
      const hoursDiff = (now.getTime() - new Date(chatThread.lastMessageAt).getTime()) / (1000 * 60 * 60);
      if (hoursDiff > 24) {
        archived.push([matchId, chatThread]);
      } else {
        active.push([matchId, chatThread]);
      }
    });

    setActiveChats(active);
    setArchivedChats(archived);
  }, []);

  const handleOpenProfile = (user: User) => {
    const userWithCompatibility = {
        ...user,
        compatibility: calculateMusicCompatibility(user),
    };
    setDetailedViewUser(userWithCompatibility);
  };

  const hasChats = activeChats.length > 0;

  const handleArchivedChatClick = (e: React.MouseEvent, matchId: string) => {
      if (!isPremium) {
          e.preventDefault();
          setShowArchivePremiumModal(true);
      }
  }

  const usersWhoLiked = useMemo(() => users.slice(0, 4), []);


  return (
    <>
      <AlertDialog open={showArchivePremiumModal} onOpenChange={setShowArchivePremiumModal}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <div className="flex justify-center">
                <Archive className="w-12 h-12 text-primary" />
            </div>
            <AlertDialogTitle className="text-center">{t.inbox.archiveModal.title}</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
                {t.inbox.archiveModal.description}
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className='flex-col gap-2'>
            <AlertDialogAction asChild>
                <Link href="/premium" className={cn(buttonVariants({ size: 'lg' }), 'w-full bg-gradient-to-r from-accent to-primary text-white')}>
                    {t.inbox.archiveModal.upgradeButton}
                </Link>
            </AlertDialogAction>
            <AlertDialogCancel>{t.inbox.archiveModal.cancelButton}</AlertDialogCancel>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>


      <div className="container mx-auto px-0 md:px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 px-4 md:px-0">{t.inbox.title}</h1>
        <Tabs defaultValue="messages" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="messages">{t.inbox.tabs.messages}</TabsTrigger>
            <TabsTrigger value="matches">{t.inbox.tabs.matches}</TabsTrigger>
            <TabsTrigger value="likes">
              <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
              {t.inbox.tabs.likes}
            </TabsTrigger>
             <TabsTrigger value="archived">{t.inbox.tabs.archived}</TabsTrigger>
          </TabsList>

          <TabsContent value="messages" className="mt-6">
            {hasChats ? (
              <div className="space-y-4">
                {activeChats.map(([matchId, chatThread]) => {
                  const matchInfo =
                    matches.find((m) => `match-${m.id.split('-')[1]}` === matchId) ||
                    matches.find((m) => m.id === matchId) ||
                    matches[0];
                  const lastMessage = chatThread.messages[chatThread.messages.length - 1];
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
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                      <MessageSquareText className="w-12 h-12 text-primary" />
                  </div>
                  <div className='space-y-1'>
                      <h3 className="text-xl font-semibold text-foreground">{t.inbox.noMessages.title}</h3>
                      <p className="max-w-xs text-sm">{t.inbox.noMessages.description}</p>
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
             {isPremium ? (
                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {usersWhoLiked.map((user) => (
                        <div key={user.id} onClick={() => handleOpenProfile(user)} className="cursor-pointer">
                            <div className="relative aspect-[3/4] group">
                                <Image
                                    src={user.images[0]}
                                    alt={user.name}
                                    fill
                                    className="rounded-lg object-cover"
                                    data-ai-hint={user.imageHints[0]}
                                />
                                <div className="absolute inset-0 bg-black/40 rounded-lg group-hover:bg-black/20 transition-colors" />
                                <p className="absolute bottom-2 left-2 text-white font-bold">
                                    {user.name}
                                </p>
                            </div>
                        </div>
                    ))}
                 </div>
            ) : (
                <Card className="relative p-8 overflow-hidden text-center">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 blur-md select-none">
                        {usersWhoLiked.map((user, index) => (
                        <div key={index} className="relative aspect-[3/4]">
                            <Image
                            src={user.images[0]}
                            alt="Blurred user"
                            fill
                            className="rounded-lg object-cover"
                            data-ai-hint={user.imageHints[0]}
                            />
                        </div>
                        ))}
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4">
                        <Lock className="w-12 h-12 text-yellow-400" />
                        <h3 className="text-xl font-bold mt-4 text-white">
                        {t.inbox.likes.title}
                        </h3>
                        <p className="text-muted-foreground mt-2">
                        {t.inbox.likes.description}
                        </p>
                        <Button
                        asChild
                        className="mt-6 bg-gradient-to-r from-accent to-primary text-white"
                        >
                        <Link href="/premium">
                            <Sparkles className="w-4 h-4 mr-2" />
                            {t.inbox.likes.unlockButton}
                        </Link>
                        </Button>
                    </div>
                </Card>
            )}
          </TabsContent>

          <TabsContent value="archived" className="mt-6">
            {archivedChats.length > 0 ? (
              <div className="space-y-4">
                {archivedChats.map(([matchId, chatThread]) => {
                  const matchInfo =
                    matches.find((m) => `match-${m.id.split('-')[1]}` === matchId) ||
                    matches.find((m) => m.id === matchId) ||
                    matches[0];
                  const lastMessage = chatThread.messages[chatThread.messages.length - 1];
                  return (
                    <Link href={`/chat/${matchId}`} key={matchId} onClick={(e) => handleArchivedChatClick(e, matchId)}>
                      <div className={cn("flex items-center gap-4 p-2 mx-4 md:mx-0 rounded-lg hover:bg-secondary transition-colors", !isPremium && "opacity-60")}>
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
                         <div className='flex flex-col items-end gap-1'>
                            <span className="text-xs text-muted-foreground self-start">
                                {lastMessage.timestamp}
                            </span>
                           {!isPremium && <Lock className="w-4 h-4 text-yellow-500" />}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center text-foreground/80 flex flex-col items-center gap-6 py-16">
                  <div className="w-24 h-24 bg-blue-100 dark:bg-blue-500/10 rounded-full flex items-center justify-center">
                      <Archive className="w-12 h-12 text-blue-500" />
                  </div>
                  <div className='space-y-1'>
                      <h3 className="text-xl font-semibold text-foreground">{t.inbox.noArchived.title}</h3>
                      <p className="max-w-xs text-sm">{t.inbox.noArchived.description}</p>
                  </div>
              </div>
            )}
          </TabsContent>

        </Tabs>
      </div>
      {detailedViewUser && <ProfileDetailView user={detailedViewUser} onClose={() => setDetailedViewUser(null)} />}
    </>
  );
}
