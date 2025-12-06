'use client';

import { useState, useRef, DragEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, X, Plus, GripVertical, Star, LocateFixed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { currentUser as initialUser, User } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useTranslation } from '@/lib/i18n/context';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const MAX_PHOTOS = 6;

export default function EditProfilePage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [user, setUser] = useState<User>(initialUser);
  const [photos, setPhotos] = useState(user.images);
  const [interests, setInterests] = useState(user.interests);
  const [currentInterest, setCurrentInterest] = useState('');
  const [hobbies, setHobbies] = useState(user.hobbies);
  const [currentHobby, setCurrentHobby] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragPhoto = useRef<number | null>(null);
  const dragOverPhoto = useRef<number | null>(null);

  const handleLocationDetect = () => {
    toast({
        title: t.profile.edit.location.toast.title,
        description: t.profile.edit.location.toast.description
    });
    // In a real app, you'd use navigator.geolocation
    setUser(prev => ({...prev, location: 'San Francisco, CA'}));
  }

  const handleRemovePhoto = (index: number) => {
    if (photos.length > 1) {
      setPhotos(photos.filter((_, i) => i !== index));
    }
  };
  
  const handleAddTag = (
    tag: string,
    setTags: React.Dispatch<React.SetStateAction<string[]>>,
    setCurrentTag: React.Dispatch<React.SetStateAction<string>>,
    max: number,
    currentTags: string[]
    ) => {
    if (tag && !currentTags.includes(tag) && currentTags.length < max) {
        setTags(prev => [...prev, tag]);
    }
    setCurrentTag('');
  };
  
  const handleRemoveTag = (
    tagToRemove: string,
    setTags: React.Dispatch<React.SetStateAction<string[]>>
    ) => {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      const remainingSlots = MAX_PHOTOS - photos.length;
      const filesToProcess = files.slice(0, remainingSlots);

      filesToProcess.forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setPhotos(prevPhotos => [...prevPhotos, event.target.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSaveChanges = () => {
    // Here you would typically send the updated user object to your backend
    console.log("Saving changes:", {...user, images: photos, interests, hobbies});
    toast({
        title: t.profile.edit.saveToast.title,
        description: t.profile.edit.saveToast.description,
    })
  }
  
  const handleSort = () => {
    if (dragPhoto.current === null || dragOverPhoto.current === null) return;
    
    const photosClone = [...photos];
    const temp = photosClone[dragPhoto.current];
    photosClone.splice(dragPhoto.current, 1);
    photosClone.splice(dragOverPhoto.current, 0, temp);
    setPhotos(photosClone);

    dragPhoto.current = null;
    dragOverPhoto.current = null;
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className='flex items-center gap-4'>
            <Button asChild variant="ghost" size="icon">
            <Link href="/profile">
                <ArrowLeft className="w-6 h-6" />
            </Link>
            </Button>
            <h1 className="text-2xl font-bold">{t.profile.edit.title}</h1>
        </div>
        <Button onClick={handleSaveChanges}>{t.profile.edit.saveButton}</Button>
      </div>

      <div className='space-y-6'>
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
                <div 
                    key={index} 
                    className="relative aspect-[3/4] group cursor-grab"
                    draggable
                    onDragStart={() => dragPhoto.current = index}
                    onDragEnter={() => dragOverPhoto.current = index}
                    onDragEnd={handleSort}
                    onDragOver={(e) => e.preventDefault()}
                >
                    <Image
                    src={photo}
                    alt={`User photo ${index + 1}`}
                    fill
                    className="rounded-md object-cover pointer-events-none"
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
                    <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 p-1 rounded-full text-white">
                        <GripVertical className="w-4 h-4" />
                    </div>
                </div>
                ))}
                {photos.length < MAX_PHOTOS && (
                <>
                    <input 
                        type="file" 
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/png, image/jpeg"
                        multiple
                        onChange={handlePhotoUpload}
                    />
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-[3/4] border-2 border-dashed border-muted-foreground rounded-md flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors"
                    >
                        <Plus className="w-8 h-8" />
                        <span className='text-sm font-medium'>{t.profile.edit.photos.addPhoto}</span>
                    </button>
                </>
                )}
            </div>
            <p className="text-xs text-muted-foreground mt-4">
                {t.profile.edit.photos.tip}
            </p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>{t.profile.edit.about.title}</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
                 <div className="space-y-2">
                    <Label htmlFor="bio">{t.profile.edit.about.bio.label}</Label>
                    <Textarea
                        id="bio"
                        value={user.bio}
                        onChange={(e) => setUser({...user, bio: e.target.value})}
                        placeholder={t.profile.edit.about.bio.placeholder}
                        maxLength={200}
                        />
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div className="space-y-2">
                        <Label htmlFor="job">{t.profile.edit.about.job.label}</Label>
                        <Input
                            id="job"
                            value={user.job}
                            onChange={(e) => setUser({...user, job: e.target.value})}
                            placeholder={t.profile.edit.about.job.placeholder}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="location">{t.profile.edit.about.location.label}</Label>
                        <div className="relative">
                            <Input
                                id="location"
                                value={user.location}
                                onChange={(e) => setUser({...user, location: e.target.value})}
                                placeholder={t.profile.edit.about.location.placeholder}
                                className="pr-10"
                            />
                            <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1 h-8 w-8" onClick={handleLocationDetect}>
                                <LocateFixed className="w-5 h-5 text-muted-foreground" />
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>{t.profile.edit.lifestyle.title}</CardTitle>
            </CardHeader>
            <CardContent className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                 <div className="space-y-2">
                    <Label htmlFor="smoking">{t.profile.edit.lifestyle.smoking.label}</Label>
                     <Select value={user.smoking} onValueChange={(value) => setUser({...user, smoking: value as User['smoking']})}>
                        <SelectTrigger id="smoking">
                            <SelectValue placeholder={t.profile.edit.lifestyle.smoking.label} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="non-smoker">{t.profile.edit.lifestyle.smoking.options.nonSmoker}</SelectItem>
                            <SelectItem value="smoker">{t.profile.edit.lifestyle.smoking.options.smoker}</SelectItem>
                            <SelectItem value="trying-to-quit">{t.profile.edit.lifestyle.smoking.options.tryingToQuit}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="gym">{t.profile.edit.lifestyle.gym.label}</Label>
                     <Select value={user.gym} onValueChange={(value) => setUser({...user, gym: value as User['gym']})}>
                        <SelectTrigger id="gym">
                            <SelectValue placeholder={t.profile.edit.lifestyle.gym.label} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="regularly">{t.profile.edit.lifestyle.gym.options.regularly}</SelectItem>
                            <SelectItem value="sometimes">{t.profile.edit.lifestyle.gym.options.sometimes}</SelectItem>
                            <SelectItem value="never">{t.profile.edit.lifestyle.gym.options.never}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="social">{t.profile.edit.lifestyle.social.label}</Label>
                     <Select value={user.social} onValueChange={(value) => setUser({...user, social: value as User['social']})}>
                        <SelectTrigger id="social">
                            <SelectValue placeholder={t.profile.edit.lifestyle.social.label} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="homebody">{t.profile.edit.lifestyle.social.options.homebody}</SelectItem>
                            <SelectItem value="outgoing">{t.profile.edit.lifestyle.social.options.outgoing}</SelectItem>
                            <SelectItem value="both">{t.profile.edit.lifestyle.social.options.both}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>{t.profile.edit.passions.title}</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
                 <div className="space-y-2">
                    <Label htmlFor="interests">{t.profile.interests}</Label>
                    <div className="flex gap-2">
                        <Input
                            id="interests"
                            value={currentInterest}
                            onChange={(e) => setCurrentInterest(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddTag(currentInterest, setInterests, setCurrentInterest, 5, interests)}
                            placeholder={t.profile.edit.passions.interestsPlaceholder}
                            />
                        <Button type="button" onClick={() => handleAddTag(currentInterest, setInterests, setCurrentInterest, 5, interests)}>{t.profile.edit.passions.addButton}</Button>
                    </div>
                     <div className="flex flex-wrap gap-2 pt-2">
                        {interests.map(interest => (
                            <Badge key={interest} variant="secondary" className='text-base'>
                                {interest}
                                <button onClick={() => handleRemoveTag(interest, setInterests)} className="ml-2 rounded-full hover:bg-background/50 p-0.5">
                                    <X className="w-3 h-3"/>
                                </button>
                            </Badge>
                        ))}
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="hobbies">{t.profile.hobbies}</Label>
                    <div className="flex gap-2">
                        <Input
                            id="hobbies"
                            value={currentHobby}
                            onChange={(e) => setCurrentHobby(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddTag(currentHobby, setHobbies, setCurrentHobby, 5, hobbies)}
                            placeholder={t.profile.edit.passions.hobbiesPlaceholder}
                            />
                        <Button type="button" onClick={() => handleAddTag(currentHobby, setHobbies, setCurrentHobby, 5, hobbies)}>{t.profile.edit.passions.addButton}</Button>
                    </div>
                     <div className="flex flex-wrap gap-2 pt-2">
                        {hobbies.map(hobby => (
                            <Badge key={hobby} variant="outline" className='text-base'>
                                {hobby}
                                <button onClick={() => handleRemoveTag(hobby, setHobbies)} className="ml-2 rounded-full hover:bg-muted p-0.5">
                                    <X className="w-3 h-3"/>
                                </button>
                            </Badge>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>{t.profile.edit.music.title}</CardTitle>
            </CardHeader>
             <CardContent className='space-y-4'>
                 <div className="space-y-2">
                    <Label htmlFor="playlist-name-0">{t.profile.edit.music.playlistName}</Label>
                    <Input
                        id="playlist-name-0"
                        value={user.playlists[0]?.name || ''}
                        onChange={(e) => {
                            const newPlaylists = [...user.playlists];
                            newPlaylists[0] = {...(newPlaylists[0] || {url: ''}), name: e.target.value};
                            setUser({...user, playlists: newPlaylists});
                        }}
                    />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="playlist-url-0">{t.profile.edit.music.playlistUrl}</Label>
                    <Input
                        id="playlist-url-0"
                        type="url"
                        value={user.playlists[0]?.url || ''}
                         onChange={(e) => {
                            const newPlaylists = [...user.playlists];
                            newPlaylists[0] = {...(newPlaylists[0] || {name: ''}), url: e.target.value};
                            setUser({...user, playlists: newPlaylists});
                        }}
                    />
                </div>
             </CardContent>
        </Card>

      </div>
    </div>
  );
}
