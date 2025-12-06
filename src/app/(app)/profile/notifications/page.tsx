'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Bell } from 'lucide-react';
import Link from 'next/link';

export default function NotificationsPage() {
  const [isPushEnabled, setIsPushEnabled] = useState(false);
  const [newMatches, setNewMatches] = useState(true);
  const [newMessages, setNewMessages] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if ('Notification' in window && 'serviceWorker' in navigator) {
      if (Notification.permission === 'granted') {
        setIsPushEnabled(true);
      }
    }
  }, []);

  const handlePushToggle = async () => {
    if (isPushEnabled) {
      // Logic to unsubscribe from push notifications
      console.log('Disabling push notifications');
      setIsPushEnabled(false);
      toast({ title: 'Notificações push desativadas.' });
    } else {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        navigator.serviceWorker.ready.then(registration => {
          console.log('Service Worker ready, subscribing for push...');
          // Here you would typically get the subscription object and send it to your server
          setIsPushEnabled(true);
          toast({ title: 'Notificações push ativadas!' });
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Permissão de notificação negada.',
          description: 'Por favor, ative as notificações nas configurações do seu navegador.',
        });
      }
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
        <h1 className="text-2xl font-bold">Notificações</h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Notificações Push</CardTitle>
          <CardDescription>Receba alertas diretamente no seu dispositivo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
            <Label htmlFor="push-notifications" className="font-semibold flex items-center gap-2">
                <Bell className="w-5 h-5"/>
                Ativar Notificações Push
            </Label>
            <Switch
              id="push-notifications"
              checked={isPushEnabled}
              onCheckedChange={handlePushToggle}
            />
          </div>

          {isPushEnabled && (
            <div className="space-y-4 pt-4 border-t">
                 <h4 className="font-semibold text-lg">Gerir Notificações</h4>
              <div className="flex items-center justify-between">
                <Label htmlFor="new-matches">Novos Matches</Label>
                <Switch
                  id="new-matches"
                  checked={newMatches}
                  onCheckedChange={setNewMatches}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="new-messages">Novas Mensagens</Label>
                <Switch
                  id="new-messages"
                  checked={newMessages}
                  onCheckedChange={setNewMessages}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
