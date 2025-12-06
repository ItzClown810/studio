'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TranslationProvider, useTranslation } from '@/lib/i18n/context';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function TermsPageContent() {
  const { t } = useTranslation();

  const sections = [
    t.terms.sections.eligibility,
    t.terms.sections.userAccounts,
    t.terms.sections.userConduct,
    t.terms.sections.contentOwnership,
    t.terms.sections.privacy,
    t.terms.sections.termination,
    t.terms.sections.disclaimers,
    t.terms.sections.limitationOfLiability,
    t.terms.sections.governingLaw,
    t.terms.sections.changesToTerms,
  ];

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="icon">
          <Link href="/signup">
            <ArrowLeft className="w-6 h-6" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">{t.terms.title}</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-8">{t.terms.lastUpdated}</p>

      <Card>
        <CardContent className="p-6 space-y-6">
          <p className="text-muted-foreground">{t.terms.introduction}</p>

          {sections.map((section, index) => (
            <div key={index}>
              <h2 className="text-xl font-semibold mb-2">{section.title}</h2>
              <p className="text-muted-foreground whitespace-pre-line">
                {section.content}
              </p>
            </div>
          ))}

          <p className="text-muted-foreground pt-4 border-t border-border">
            {t.terms.contact}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function TermsPage() {
    return (
        <TranslationProvider>
            <TermsPageContent />
        </TranslationProvider>
    )
}
