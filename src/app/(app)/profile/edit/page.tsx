'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, X, Plus, GripVertical, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { currentUser as initialUser } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useTranslation } from '@/lib/i18n/context';

const MAX_PHOTOS = 5;

export default function EditProfilePage() {
  const { t } = useTranslation();
  const [user, setUser] = useState(initialUser);
  const [photos, setPhotos] = useState(user.images);

  const handleRemovePhoto = (index: number) => {
    if (photos.length > 1) {
      setPhotos(photos.filter((_, i) => i !== index));
    }
  };

  const handleAddPhoto = () => {
    if (photos.length < MAX_PHOTOS) {
      // In a real app, this would open a file picker
      const newPhoto = `https://picsum.photos/seed/new${photos.length + 1}/800/1200`;
      setPhotos([...photos, newPhoto]);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="icon">
          <Link href="/profile">
            <ArrowLeft className="w-6 h-6" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">{t.profile.edit.title}</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.profile.edit.photos.title}</CardTitle>
          <CardDescription>
            {t.profile.edit.photos.description(MAX_PHOTOS)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {photos.length < MAX_PHOTOS && (
            <Alert className="mb-4">
              <AlertTitle>{t.profile.edit.photos.addMore.title}</AlertTitle>
              <AlertDescription>
                {t.profile.edit.photos.addMore.description(MAX_PHOTOS - photos.length)}
              </AlertDescription>
            </Alert>
          )}
          <div className="grid grid-cols-3 gap-2">
            {photos.map((photo, index) => (
              <div key={index} className="relative aspect-[3/4] group">
                <Image
                  src={photo}
                  alt={`User photo ${index + 1}`}
                  fill
                  className="rounded-md object-cover"
                />
                {index === 0 && (
                  <div className="absolute top-1 left-1 bg-black/50 p-1 rounded-full text-white">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  </div>
                )}
                {photos.length > 1 && (
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute bottom-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleRemovePhoto(index)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
                <div className="absolute top-1 right-1 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 p-1 rounded-full text-white">
                    <GripVertical className="w-4 h-4" />
                </div>
              </div>
            ))}
            {photos.length < MAX_PHOTOS && (
              <button
                onClick={handleAddPhoto}
                className="aspect-[3/4] border-2 border-dashed border-muted-foreground rounded-md flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors"
              >
                <Plus className="w-8 h-8" />
                <span className='text-sm font-medium'>{t.profile.edit.photos.addPhoto}</span>
              </button>
            )}
          </div>
           <p className="text-xs text-muted-foreground mt-4">
            {t.profile.edit.photos.tip}
          </p>
        </CardContent>
      </Card>
      
      {/* Other profile editing sections can be added here */}
    </div>
  );
}
