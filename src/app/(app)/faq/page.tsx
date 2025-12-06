'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n/context";
import { AlertTriangle } from "lucide-react";


export default function FAQPage() {
    const { t } = useTranslation();

    const faqItems = [
        t.faq.questions.q1,
        t.faq.questions.q2,
        t.faq.questions.q3,
        t.faq.questions.q4,
    ]

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">{t.faq.title}</h1>
        <p className="text-muted-foreground mt-2">{t.faq.description}</p>
      </div>

      <Card>
        <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                    <AccordionItem value={`item-${index + 1}`} key={index}>
                        <AccordionTrigger className="text-lg text-left">{item.question}</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground">
                        {item.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
      </Card>

      <Card className="mt-8 border-destructive">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="text-destructive" />
                {t.faq.disclaimer.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{t.faq.disclaimer.content}</p>
          </CardContent>
      </Card>
    </div>
  );
}
