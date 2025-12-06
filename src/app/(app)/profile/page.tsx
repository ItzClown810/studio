import Image from 'next/image';
import { Edit, Music, Settings, Bell, ShieldCheck } from 'lucide-react';
import { currentUser } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="relative h-48 w-full">
        <Image
          src={currentUser.images[0]}
          alt={currentUser.name}
          fill
          className="object-cover rounded-t-lg"
          data-ai-hint={currentUser.imageHints[0]}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-4 right-4">
          <Button asChild size="sm">
            <Link href="/profile/edit">
              <Edit className="mr-2 h-4 w-4" /> Edit Profile
            </Link>
          </Button>
        </div>
      </div>
      <Card className="rounded-t-none border-t-0">
        <CardHeader className="pt-8">
            <div className="flex items-center gap-2">
                <CardTitle className="text-3xl font-bold">{currentUser.name}, {currentUser.age}</CardTitle>
                {/* Placeholder for verification badge */}
                {/* <ShieldCheck className="h-7 w-7 text-blue-500" /> */}
            </div>
          <p className="text-muted-foreground pt-2">{currentUser.bio}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-3">My Interests</h3>
            <div className="flex flex-wrap gap-2">
              {currentUser.interests.map((interest) => (
                <Badge key={interest} variant="secondary">{interest}</Badge>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-3">My Playlists</h3>
            <div className='space-y-2'>
            {currentUser.playlists.map((playlist) => (
              <a
                href={playlist.url}
                key={playlist.name}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <Music className="mr-3 h-5 w-5 text-primary" />
                <span className="font-medium">{playlist.name}</span>
              </a>
            ))}
            </div>
          </div>
           <div className="border-t pt-6 space-y-2">
                <Button asChild variant="ghost" className="w-full justify-start text-muted-foreground">
                    <Link href="/profile/verify">
                        <ShieldCheck className="mr-2 h-4 w-4" />
                        Verificação
                    </Link>
                </Button>
                <Button asChild variant="ghost" className="w-full justify-start text-muted-foreground">
                    <Link href="/profile/notifications">
                        <Bell className="mr-2 h-4 w-4" />
                        Notificações
                    </Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start text-muted-foreground">
                    <Settings className="mr-2 h-4 w-4" />
                    Definições e Preferências
                </Button>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}