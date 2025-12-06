import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check, Sparkles, Heart, Rewind } from 'lucide-react';
import Logo from '@/components/Logo';

const premiumFeatures = [
    {
        icon: Heart,
        title: "See Who Likes You",
        description: "Get a head start by seeing everyone who's already swiped right on your profile.",
    },
    {
        icon: Sparkles,
        title: "Unlimited Swipes",
        description: "Never run out of potential matches. Swipe to your heart's content.",
    },
    {
        icon: Rewind,
        title: "Unlimited Rewinds",
        description: "Accidentally swiped left? No problem. Go back and reconsider your last swipe.",
    },
];

export default function PremiumPage() {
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
                Unlock your full musical matching potential. Supercharge your experience with exclusive features.
            </p>
        </div>

        <Card className="w-full max-w-md shadow-2xl">
            <CardHeader>
                <CardTitle>Premium Features</CardTitle>
                <CardDescription>Everything you need to find your perfect harmony.</CardDescription>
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
                <Button size="lg" className="w-full font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105 transition-transform duration-200">
                    Subscribe Now - 4.99€/month
                </Button>
                <p className="text-xs text-muted-foreground">Cancel anytime. Terms and conditions apply.</p>
            </CardFooter>
        </Card>
    </div>
  );
}
