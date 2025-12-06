'use client';

import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check, Sparkles, Heart, Rewind, Star } from 'lucide-react';
import Logo from '@/components/Logo';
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
                        <Button 
                            size="lg" 
                            className="w-full font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105 transition-transform duration-200"
                            onClick={handleSubscribe}
                        >
                            Subscrever Agora - 4.99€/mês
                        </Button>
                        <p className="text-xs text-muted-foreground">Cancele a qualquer momento. Aplicam-se os termos e condições.</p>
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

    