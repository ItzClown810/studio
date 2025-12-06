import Link from 'next/link';
import { ChevronLeft, Send, Mic } from 'lucide-react';
import { chats, matches } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function ChatPage({ params }: { params: { id: string } }) {
  const matchInfo = matches.find(m => m.id === params.id || `match-${m.id.split('-')[1]}` === params.id) || matches[0];
  const chatHistory = chats[params.id] || [];

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="flex items-center gap-4 p-3 border-b sticky top-0 bg-card z-10">
        <Button asChild variant="ghost" size="icon">
          <Link href="/matches">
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
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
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
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <footer className="sticky bottom-0 bg-card p-3 border-t">
        <div className="relative">
          <Input placeholder="Type a message..." className="pr-20 h-12 rounded-full" />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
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
