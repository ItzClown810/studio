'use client';

import Image from 'next/image';
import { Edit, Music, Settings, Bell, ShieldCheck, MapPin, Briefcase, Cigarette, Dumbbell, Users, House, Mountain, Eye, Crown } from 'lucide-react';
import { currentUser } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import { useState } from 'react';
import { ProfileDetailView, UserWithCompatibility } from '@/app/(app)/discover/page';
import { calculateMusicCompatibility, cn } from '@/lib/utils';
import { useUserStore } from '@/hooks/use-user-store';

const lifestyleIcons = {
    smoking: Cigarette,
    gym: Dumbbell,
    social: Users
}

export default function ProfilePage() {
    const { t } = useTranslation();
    const [isPreviewing, setIsPreviewing] = useState(false);
    const { isPremium } = useUserStore();

    const userWithCompatibility: UserWithCompatibility = {
        ...currentUser,
        id: currentUser.id,
        compatibility: 100, // Self-compatibility is 100 or could be calculated differently
        distance: '0 miles away',
    }

    const lifestyleInfo = [
        {
            icon: lifestyleIcons.smoking,
            label: t.profile.lifestyle.smoking.label,
            value: t.profile.lifestyle.smoking.options[currentUser.smoking]
        },
        {
            icon: lifestyleIcons.gym,
            label: t.profile.lifestyle.gym.label,
            value: t.profile.lifestyle.gym.options[currentUser.gym]
        },
        {
            icon: lifestyleIcons.social,
            label: t.profile.lifestyle.social.label,
            value: t.profile.lifestyle.social.options[currentUser.social]
        }
    ]

  return (
    <>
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
                 {isPremium && <Crown className="h-7 w-7 text-yellow-400" />}
            </div>
            <div className='flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-muted-foreground pt-2'>
                <div className='flex items-center gap-1.5'>
                    <Briefcase className="w-4 h-4" />
                    <span>{currentUser.job}</span>
                </div>
                 <div className='flex items-center gap-1.5'>
                    <MapPin className="w-4 h-4" />
                    <span>{currentUser.location}</span>
                </div>
            </div>
          <p className="text-foreground pt-4">{currentUser.bio}</p>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex justify-center gap-2">
                <Button asChild>
                    <Link href="/profile/edit">
                    <Edit className="mr-2 h-4 w-4" /> {t.profile.editButton}
                    </Link>
                </Button>
                <Button variant="secondary" onClick={() => setIsPreviewing(true)}>
                    <Eye className="mr-2 h-4 w-4" />
                    {t.profile.previewButton}
                </Button>
                 <Button asChild variant="outline">
                    <Link href="/profile/settings">
                        <Settings className="mr-2 h-4 w-4" /> {t.profile.settingsButton}
                    </Link>
                </Button>
            </div>
            <div>
            <h3 className="font-semibold text-lg mb-3">{t.profile.lifestyle.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                    {lifestyleInfo.map(item => {
                        const Icon = item.icon;
                        return (
                        <div key={item.label} className="p-3 bg-secondary rounded-lg">
                            <Icon className="w-6 h-6 mx-auto text-muted-foreground mb-1" />
                            <p className="text-sm font-semibold">{item.value}</p>
                        </div>
                        )
                    })}
                </div>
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
            <h3 className="font-semibold text-lg mb-3">{t.profile.hobbies}</h3>
            <div className="flex flex-wrap gap-2">
              {currentUser.hobbies.map((hobby) => (
                <Badge key={hobby} variant="outline" className="bg-secondary">{hobby}</Badge>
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
    {isPreviewing && <ProfileDetailView user={userWithCompatibility} onClose={() => setIsPreviewing(false)} />}
    </>
  );
}
