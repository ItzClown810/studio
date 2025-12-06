'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, Send, Mic, Sparkles, Check, CheckCheck } from 'lucide-react';
import { chats, matches, currentUser } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { getIcebreaker } from '@/ai/flows/icebreaker-flow';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/lib/i18n/context';
import { useUserStore } from '@/hooks/use-user-store';


export default function ChatPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { toast } = useToast();
  const { t } = useTranslation();
  const { isPremium } = useUserStore();
  const matchInfo = matches.find(m => m.id === id || `match-${m.id.split('-')[1]}` === id) || matches[0];
  const chatHistory = chats[id]?.messages || [];
  const [message, setMessage] = useState('');
  const [loadingIcebreaker, setLoadingIcebreaker] = useState(false);

  const handleGetIcebreaker = async () => {
    setLoadingIcebreaker(true);
    try {
      const icebreakerMessage = await getIcebreaker({
        user1: { name: currentUser.name, interests: currentUser.interests, bio: currentUser.bio },
        user2: { name: matchInfo.name, interests: matchInfo.interests, bio: matchInfo.bio },
      });
      setMessage(icebreakerMessage);
    } catch (error) {
      console.error('Error fetching icebreaker:', error);
      toast({
        variant: 'destructive',
        title: t.chat.toast.icebreakerError.title,
        description: t.chat.toast.icebreakerError.description,
      });
    } finally {
      setLoadingIcebreaker(false);
    }
  };
  
  const ReadReceipt = ({ isRead }: { isRead?: boolean }) => {
    if (isPremium) {
      return isRead ? <CheckCheck className="h-4 w-4 text-blue-500" /> : <Check className="h-4 w-4 text-muted-foreground" />;
    }
    return <Check className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="flex items-center gap-4 p-3 border-b sticky top-0 bg-card z-10">
        <Button asChild variant="ghost" size="icon">
          <Link href="/messages">
            <ChevronLeft className="w-6 h-6" />
          </Link>
        </Button>
        <Avatar>
          <AvatarImage src={matchInfo.images[0]} data-ai-hint={matchInfo.imageHints[0]} />
          <AvatarFallback>{matchInfo.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h2 className="font-semibold text-lg">{matchInfo.name}</h2>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {chatHistory.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex items-end gap-2 max-w-[80%]",
              message.senderId === 'current-user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
            )}
          >
            <div
              className={cn(
                "p-3 rounded-2xl",
                message.senderId === 'current-user'
                  ? 'bg-primary text-primary-foreground rounded-br-none'
                  : 'bg-secondary text-secondary-foreground rounded-bl-none'
              )}
            >
              <p>{message.text}</p>
                 <div className="flex items-center justify-end gap-1.5 mt-1.5">
                    <span className={cn(
                        "text-xs",
                         message.senderId === 'current-user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                    )}>
                        {message.timestamp}
                    </span>
                    {message.senderId === 'current-user' && <ReadReceipt isRead={message.read} />}
                </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <footer className="sticky bottom-0 bg-card p-3 border-t">
        <div className="relative">
          <Input 
            placeholder={t.chat.inputPlaceholder}
            className="pr-28 h-12 rounded-full"
            value={message}
            onChange={(e) => setMessage(e.target.value)} 
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
             <Button variant="ghost" size="icon" className="rounded-full" onClick={handleGetIcebreaker} disabled={loadingIcebreaker}>
                <Sparkles className={cn("w-5 h-5 text-yellow-400", loadingIcebreaker && "animate-spin")} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
                <Mic className="w-5 h-5 text-muted-foreground" />
            </Button>
            <Button size="icon" className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
