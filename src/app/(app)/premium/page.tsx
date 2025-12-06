'use client';

import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check, Sparkles, Heart, Rewind, Star, CreditCard } from 'lucide-react';
import { useUserStore } from '@/hooks/use-user-store';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const premiumFeatures = [
    {
        icon: Heart,
        title: "Likes Ilimitados",
        description: "Nunca fique sem potenciais matches. Deslize o quanto quiser.",
    },
    {
        icon: Star,
        title: "Veja Quem Gostou de Si",
        description: "Comece com vantagem vendo todos que já deslizaram para a direita no seu perfil.",
    },
    {
        icon: Rewind,
        title: "Rewinds Ilimitados",
        description: "Deslizou para a esquerda acidentalmente? Não há problema. Volte atrás e reconsidere.",
    },
];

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

    const handleSubscribe = () => {
        setPremium(true);
        toast({
            title: '🎉 Bem-vindo ao Premium!',
            description: 'Você desbloqueou todas as funcionalidades exclusivas do Ritmaz.',
        });
    };


  return (
    <div className="flex flex-col items-center justify-center min-h-screen container mx-auto px-4 py-8">
        <div className="text-center mb-8">
            <div className="inline-block mb-4">
                <Sparkles className="w-16 h-16 text-yellow-400"/>
            </div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
                Ritmaz Premium
            </h1>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                Desbloqueie todo o seu potencial de correspondência musical. Potencie a sua experiência com funcionalidades exclusivas.
            </p>
        </div>

        <Card className="w-full max-w-md shadow-2xl">
            <CardHeader>
                <CardTitle>Funcionalidades Premium</CardTitle>
                <CardDescription>Tudo o que precisa para encontrar a sua harmonia perfeita.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <ul className="space-y-4">
                    {premiumFeatures.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <li key={index} className="flex items-start gap-4">
                                <div className="p-2 bg-primary/10 rounded-full">
                                    <Icon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">{feature.title}</h4>
                                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </CardContent>
            <CardFooter className="flex-col gap-4">
                 {isPremium ? (
                    <div className="text-center text-green-500 font-bold flex items-center gap-2">
                        <Check className="w-5 h-5" />
                        <span>Você já é um membro Premium!</span>
                    </div>
                ) : (
                    <>
                        <div className="w-full space-y-3">
                            <Button 
                                size="lg" 
                                className="w-full font-bold bg-gray-800 text-white hover:bg-gray-700"
                                onClick={handleSubscribe}
                            >
                                <CreditCard className="mr-2 h-5 w-5" /> Pagar com Cartão
                            </Button>
                             <Button 
                                size="lg" 
                                className="w-full font-bold bg-black text-white border border-white/20 hover:bg-gray-900"
                                onClick={handleSubscribe}
                            >
                                <GooglePayIcon /> <span className="ml-2">Pagar</span>
                            </Button>
                             <Button 
                                size="lg" 
                                className="w-full font-bold bg-white text-black hover:bg-gray-200"
                                onClick={handleSubscribe}
                            >
                                <ApplePayIcon /> <span className="ml-1">Pagar</span>
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground pt-3">4.99€/mês. Cancele a qualquer momento. Aplicam-se os termos e condições.</p>
                    </>
                )}
                 <Link href="/discover" className={cn(buttonVariants({ variant: 'link' }), 'mt-2')}>
                    Voltar a Descobrir
                </Link>
            </CardFooter>
        </Card>
    </div>
  );
}

    