'use client';

import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check, Sparkles, X } from 'lucide-react';
import { useUserStore } from '@/hooks/use-user-store';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n/context';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const GooglePayIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.38 8.14C19.38 7.23 19.16 6.38 18.78 5.61L15.3 10.98H6.5V13.02H13.15C12.93 13.93 12.44 14.73 11.75 15.3L14.03 17.58C17.43 15.34 19.38 11.96 19.38 8.14Z" fill="#4285F4"/>
        <path d="M14.03 17.58L16.29 19.83C14.71 21.2 12.63 22 10.42 22C6.1 22 2.4 18.83 1.58 14.89H5.13C5.81 16.92 7.92 18.46 10.42 18.46C11.59 18.46 12.68 18.11 13.56 17.55L14.03 17.58Z" fill="#34A853"/>
        <path d="M5.13 14.89H1.58C1.03 13.43 0.75 11.85 0.75 10.25C0.75 8.65 1.03 7.07 1.58 5.61H5.13C4.85 6.78 4.71 8 4.71 9.25C4.71 10.5 4.85 11.72 5.13 12.89V14.89Z" fill="#FBBC04"/>
        <path d="M10.42 5.54C12.53 5.54 14.34 6.27 15.75 7.6L18.16 5.18C16.32 3.51 13.62 2.5 10.42 2.5C6.1 2.5 2.4 5.67 1.58 9.61H5.13C5.81 7.58 7.92 6.04 10.42 6.04V5.54Z" fill="#EA4335"/>
    </svg>
);

const ApplePayIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.38 18.33C14.54 17.96 14.64 17.56 14.65 17.15C14.65 16.09 13.95 15.52 13.06 15.28C11.89 15 10.53 14.64 9.49 14.64C8.01 14.64 6.36 15.11 5.34 16.49C4.12 18.15 4.67 20.84 6.01 22.47C6.73 23.33 7.62 24 8.78 24C9.86 24 10.39 23.58 11.53 23.58C12.69 23.58 13.15 24 14.28 24C15.42 24 16.31 23.33 17.03 22.47C18.02 21.36 18.36 19.86 18.38 19.81C17.2 19.18 16.03 18.42 15.65 17.51C15.2 16.44 15.93 15.82 16.92 15.82C17.39 15.82 17.84 15.94 18.25 16.14C17.53 18.06 15.95 19.23 14.38 18.33ZM12.01 13.92C13.2 13.93 14.58 13.25 15.21 12.07C15.86 10.84 15.38 9.27 14.16 8.35C13.56 7.94 12.72 7.67 11.85 7.67C10.58 7.66 9.35 8.35 8.74 9.53C8.12 10.72 8.64 12.28 9.87 13.2C10.46 13.62 11.23 13.91 12.01 13.92Z" fill="currentColor"/>
    </svg>
);

export default function PremiumPage() {
    const { isPremium, setPremium } = useUserStore();
    const { toast } = useToast();
    const { t } = useTranslation();

    const comparisonFeatures = [
        {
            feature: t.premium.comparison.likes,
            free: t.premium.comparison.likes_free,
            premium: t.premium.comparison.likes_premium
        },
        {
            feature: t.premium.comparison.see_likes,
            free: <X className="w-5 h-5 text-red-500 mx-auto" />,
            premium: <Check className="w-5 h-5 text-green-500 mx-auto" />
        },
        {
            feature: t.premium.comparison.rewinds,
            free: t.premium.comparison.rewinds_free,
            premium: t.premium.comparison.rewinds_premium
        },
        {
            feature: t.premium.comparison.archived,
            free: <X className="w-5 h-5 text-red-500 mx-auto" />,
            premium: <Check className="w-5 h-5 text-green-500 mx-auto" />
        },
        {
            feature: t.premium.comparison.boost,
            free: t.premium.comparison.boost_free,
            premium: t.premium.comparison.boost_premium
        },
        {
            feature: t.premium.comparison.ads,
            free: t.premium.comparison.ads_free,
            premium: t.premium.comparison.ads_premium
        }
    ];

    const handleSubscribe = () => {
        setPremium(true);
        toast({
            title: t.premium.toast.welcome.title,
            description: t.premium.toast.welcome.description,
        });
    };

  return (
    <div className="flex flex-col min-h-screen container mx-auto px-4 py-8">
        <div className="text-center mb-12">
            <div className="inline-block mb-4">
                <Sparkles className="w-16 h-16 text-yellow-400"/>
            </div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {t.premium.title}
            </h1>
            <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
                {t.premium.description}
            </p>
        </div>

        <div className="w-full max-w-4xl mx-auto space-y-12">
            <Card>
                <CardHeader>
                    <CardTitle className='text-center'>{t.premium.comparison.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className='text-lg'>{t.premium.comparison.feature}</TableHead>
                                <TableHead className="text-center text-lg">{t.premium.comparison.free}</TableHead>
                                <TableHead className="text-center text-lg">{t.premium.comparison.premium}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {comparisonFeatures.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell className='font-semibold'>{item.feature}</TableCell>
                                    <TableCell className="text-center text-muted-foreground">{item.free}</TableCell>
                                    <TableCell className="text-center font-bold text-primary">{item.premium}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card className="w-full max-w-md mx-auto shadow-2xl">
                <CardHeader className='text-center'>
                    <CardTitle>{t.premium.cta}</CardTitle>
                    <CardDescription>{t.premium.card.description}</CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-4">
                    {isPremium ? (
                        <div className="text-center text-green-500 font-bold flex items-center gap-2">
                            <Check className="w-5 h-5" />
                            <span>{t.premium.alreadyMember}</span>
                        </div>
                    ) : (
                        <div className="w-full space-y-3">
                            <Button 
                                size="lg" 
                                className="w-full font-bold bg-gray-800 text-white hover:bg-gray-700 flex items-center gap-2"
                                onClick={handleSubscribe}
                            >
                                <GooglePayIcon /> <span>{t.premium.payment.google}</span>
                            </Button>
                            <Button 
                                size="lg" 
                                className="w-full font-bold bg-black text-white border border-white/20 hover:bg-gray-900 flex items-center gap-2"
                                onClick={handleSubscribe}
                            >
                                <ApplePayIcon /> <span>{t.premium.payment.apple}</span>
                            </Button>
                        </div>
                    )}
                    <p className="text-xs text-muted-foreground pt-3 text-center">{t.premium.terms}</p>
                    <Link href="/discover" className={cn(buttonVariants({ variant: 'link' }), 'mt-2')}>
                        {t.premium.backButton}
                    </Link>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
