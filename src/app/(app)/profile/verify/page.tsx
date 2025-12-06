'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Camera, RefreshCw, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { useTranslation } from '@/lib/i18n/context';

const poses = [
  '✌️', '👍', '👋', '🤘', '👌'
];

export default function VerifyProfilePage() {
  const { t } = useTranslation();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [randomPose, setRandomPose] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const getRandomPose = () => {
    const pose = poses[Math.floor(Math.random() * poses.length)];
    setRandomPose(pose);
  }

  useEffect(() => {
    getRandomPose();
    
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: t.profile.verify.toast.notSupported.title,
          description: t.profile.verify.toast.notSupported.description,
        });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: t.profile.verify.toast.denied.title,
          description: t.profile.verify.toast.denied.description,
        });
      }
    };

    getCameraPermission();

    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast, t]);

  const handleVerify = () => {
    // In a real app, you would capture a frame from the video
    // and send it to a backend service for AI verification.
    toast({
      title: t.profile.verify.toast.submitted.title,
      description: t.profile.verify.toast.submitted.description,
    });
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="icon">
          <Link href="/profile">
            <ArrowLeft className="w-6 h-6" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">{t.profile.verify.title}</h1>
      </div>

      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-blue-500" />
                {t.profile.verify.cardTitle}
            </CardTitle>
          <CardDescription>
            {t.profile.verify.cardDescription}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div 
              className="text-6xl bg-secondary p-4 rounded-full"
              aria-live="polite"
            >
              {randomPose}
            </div>
            <Button variant="outline" size="sm" onClick={getRandomPose}>
                <RefreshCw className="w-4 h-4 mr-2"/>
                {t.profile.verify.anotherPoseButton}
            </Button>
          </div>

          <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            {hasCameraPermission === false && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <Camera className="w-12 h-12 text-muted-foreground mb-4" />
                <Alert variant="destructive">
                  <AlertTitle>{t.profile.verify.camera.requiredTitle}</AlertTitle>
                  <AlertDescription>
                    {t.profile.verify.camera.requiredDescription}
                  </AlertDescription>
                </Alert>
              </div>
            )}
             {hasCameraPermission === null && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <p>{t.profile.verify.camera.requesting}</p>
                </div>
            )}
          </div>
          
          <Button onClick={handleVerify} disabled={!hasCameraPermission} size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            {t.profile.verify.verifyButton}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
