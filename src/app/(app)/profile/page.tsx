'use client';

import Image from 'next/image';
import { Edit, Music, Settings, Bell, ShieldCheck } from 'lucide-react';
import { currentUser } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';

export default function ProfilePage() {
    const { t } = useTranslation();

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <Card>
        <CardHeader className="text-center">
            <div className="relative h-32 w-32 mx-auto rounded-full overflow-hidden border-4 border-primary">
                <Image
                src={currentUser.images[0]}
                alt={currentUser.name}
                fill
                className="object-cover"
                data-ai-hint={currentUser.imageHints[0]}
                />
            </div>
            <div className="flex items-center gap-2 justify-center pt-4">
                <CardTitle className="text-3xl font-bold">{currentUser.name}, {currentUser.age}</CardTitle>
                 <ShieldCheck className="h-7 w-7 text-blue-500" /> 
            </div>
          <p className="text-muted-foreground pt-2">{currentUser.bio}</p>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex justify-center gap-2">
                <Button asChild>
                    <Link href="/profile/edit">
                    <Edit className="mr-2 h-4 w-4" /> {t.profile.editButton}
                    </Link>
                </Button>
                 <Button asChild variant="outline">
                    <Link href="/profile/settings">
                        <Settings className="mr-2 h-4 w-4" /> {t.profile.settingsButton}
                    </Link>
                </Button>
            </div>
          <div>
            <h3 className="font-semibold text-lg mb-3">{t.profile.interests}</h3>
            <div className="flex flex-wrap gap-2">
              {currentUser.interests.map((interest) => (
                <Badge key={interest} variant="secondary">{interest}</Badge>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-3">{t.profile.playlists}</h3>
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
                        {t.profile.links.verification}
                    </Link>
                </Button>
                <Button asChild variant="ghost" className="w-full justify-start text-muted-foreground">
                    <Link href="/profile/notifications">
                        <Bell className="mr-2 h-4 w-4" />
                        {t.profile.links.notifications}
                    </Link>
                </Button>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
