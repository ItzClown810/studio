'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTranslation } from '@/lib/i18n/context';
import { Locale } from '@/lib/i18n';

export default function SettingsPage() {
  const { t, language, setLanguage } = useTranslation();

  const languageOptions: { value: Locale; label: string }[] = [
    { value: 'en-US', label: '🇺🇸 English (US)' },
    { value: 'es', label: '🇪🇸 Español' },
    { value: 'fr', label: '🇫🇷 Français' },
    { value: 'de', label: '🇩🇪 Deutsch' },
    { value: 'pt-PT', label: '🇵🇹 Português (Portugal)' },
    { value: 'pt-BR', label: '🇧🇷 Português (Brasil)' },
    { value: 'hi', label: '🇮🇳 हिन्दी' },
    { value: 'zh', label: '🇨🇳 中文' },
    { value: 'ru', label: '🇷🇺 Русский' },
  ];

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="icon">
          <Link href="/profile">
            <ArrowLeft className="w-6 h-6" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">{t.settings.title}</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Languages className="w-6 h-6 text-primary" />
            {t.settings.language.title}
          </CardTitle>
          <CardDescription>
            {t.settings.language.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <Label htmlFor="language-select">{t.settings.language.selectLabel}</Label>
            <Select
              value={language}
              onValueChange={(value: Locale) => setLanguage(value)}
            >
              <SelectTrigger id="language-select">
                <SelectValue placeholder={t.settings.language.selectPlaceholder} />
              </SelectTrigger>
              <SelectContent>
                {languageOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
