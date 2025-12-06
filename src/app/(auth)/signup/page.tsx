'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from '@/lib/utils';
import { CalendarIcon, Languages } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import Logo from '@/components/Logo';
import { TranslationProvider, useTranslation } from '@/lib/i18n/context';
import { Locale } from '@/lib/i18n';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
    name: z.string().min(2, {
        message: 'Name must be at least 2 characters.',
    }),
    email: z.string().email({
        message: 'Please enter a valid email.',
    }),
    password: z.string().min(8, {
        message: 'Password must be at least 8 characters.',
    }),
    dob: z.date().refine((date) => {
        const today = new Date();
        const eighteenYearsAgo = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
        return date <= eighteenYearsAgo;
    }, { message: 'You must be at least 18 years old.' }),
    gender: z.string({
        required_error: "Please select a gender."
    }),
    orientation: z.string({
        required_error: "Please select a sexual orientation."
    }),
     relationshipGoals: z.array(z.string()).refine((value) => value.some((item) => item), {
        message: "You have to select at least one item.",
    }).refine((value) => value.length <= 2, {
        message: "You can select up to two items.",
    }),
    playlistUrl: z.string().url({ message: "Please enter a valid URL." }).refine(
        (url) => url.includes('spotify.com') || url.includes('music.youtube.com'),
        "URL must be from Spotify or YouTube Music."
    ),
    favoriteSong: z.string().min(2, {
        message: "Please enter your favorite song."
    }),
    acceptTerms: z.boolean().refine((val) => val === true, {
        message: 'You must accept the terms and conditions.',
    }),
});

function SignupPageContent() {
    const { toast } = useToast();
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

    const faqItems = [
        t.faq.questions.q1,
        t.faq.questions.q2,
        t.faq.questions.q3,
        t.faq.questions.q4,
    ]

     const translatedRelationshipGoals = [
        { id: 'long-term', label: t.signup.form.relationship.options.longTerm },
        { id: 'short-term', label: t.signup.form.relationship.options.shortTerm },
        { id: 'friendship', label: t.signup.form.relationship.options.friendship },
        { id: 'casual', label: t.signup.form.relationship.options.casual },
    ] as const;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      relationshipGoals: [],
      acceptTerms: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
        title: t.signup.toast.title,
        description: t.signup.toast.description,
    });
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center md:justify-end mb-8">
             <div className="w-full max-w-xs">
                <Label htmlFor="language-select" className="flex items-center gap-2 mb-2 text-sm font-medium text-muted-foreground">
                    <Languages className='w-4 h-4'/>
                    {t.settings.language.selectLabel}
                </Label>
                <Select
                value={language}
                onValueChange={(value: Locale) => setLanguage(value)}
                >
                <SelectTrigger id="language-select" className="w-full">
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
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="w-full">
                <div className="text-center md:text-left mb-8">
                    <Link href="/" className='inline-block'>
                       <div className="flex items-center gap-2">
                           <Logo className="h-10 w-10" />
                       </div>
                    </Link>
                    <h1 className="text-4xl font-bold tracking-tight mt-4">{t.signup.title}</h1>
                    <p className="text-muted-foreground mt-2">
                        {t.signup.description}
                    </p>
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t.signup.form.name.label}</FormLabel>
                                <FormControl>
                                <Input placeholder={t.signup.form.name.placeholder} {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t.signup.form.email.label}</FormLabel>
                                <FormControl>
                                <Input type="email" placeholder="email@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t.signup.form.password.label}</FormLabel>
                                <FormControl>
                                <Input type="password" placeholder="********" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="dob"
                            render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>{t.signup.form.dob.label}</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                            "w-full pl-3 text-left font-normal",
                                            !field.value && "text-muted-foreground"
                                            )}
                                        >
                                            {field.value ? (
                                            format(field.value, "PPP")
                                            ) : (
                                            <span>{t.signup.form.dob.placeholder}</span>
                                            )}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                        disabled={(date) =>
                                            date > new Date() || date < new Date("1900-01-01")
                                        }
                                        initialFocus
                                        captionLayout="dropdown-buttons"
                                        fromYear={1960}
                                        toYear={new Date().getFullYear()}
                                        />
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="gender"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>{t.signup.form.gender.label}</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder={t.signup.form.gender.placeholder} />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="man">{t.signup.form.gender.options.man}</SelectItem>
                                        <SelectItem value="woman">{t.signup.form.gender.options.woman}</SelectItem>
                                        <SelectItem value="non-binary">{t.signup.form.gender.options.nonBinary}</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="orientation"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>{t.signup.form.orientation.label}</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder={t.signup.form.orientation.placeholder} />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="straight">{t.signup.form.orientation.options.straight}</SelectItem>
                                        <SelectItem value="gay">{t.signup.form.orientation.options.gay}</SelectItem>
                                        <SelectItem value="lesbian">{t.signup.form.orientation.options.lesbian}</SelectItem>
                                        <SelectItem value="bisexual">{t.signup.form.orientation.options.bisexual}</SelectItem>
                                        <SelectItem value="asexual">{t.signup.form.orientation.options.asexual}</SelectItem>
                                        <SelectItem value="pansexual">{t.signup.form.orientation.options.pansexual}</SelectItem>
                                        <SelectItem value="prefer-not-to-say">{t.signup.form.orientation.options.preferNotToSay}</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="relationshipGoals"
                            render={() => (
                                <FormItem>
                                <div className="mb-4">
                                    <FormLabel className="text-base">{t.signup.form.relationship.label}</FormLabel>
                                    <FormDescription>
                                    {t.signup.form.relationship.description}
                                    </FormDescription>
                                </div>
                                <div className='space-y-2'>
                                {translatedRelationshipGoals.map((item) => (
                                    <FormField
                                    key={item.id}
                                    control={form.control}
                                    name="relationshipGoals"
                                    render={({ field }) => {
                                        return (
                                        <FormItem
                                            key={item.id}
                                            className="flex flex-row items-center space-x-3 space-y-0"
                                        >
                                            <FormControl>
                                            <Checkbox
                                                checked={field.value?.includes(item.id)}
                                                onCheckedChange={(checked) => {
                                                return checked
                                                    ? field.onChange([...(field.value || []), item.id])
                                                    : field.onChange(
                                                        field.value?.filter(
                                                        (value) => value !== item.id
                                                        )
                                                    )
                                                }}
                                            />
                                            </FormControl>
                                            <FormLabel className="font-normal">
                                            {item.label}
                                            </FormLabel>
                                        </FormItem>
                                        )
                                    }}
                                    />
                                ))}
                                </div>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="playlistUrl"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t.signup.form.playlist.label}</FormLabel>
                                <FormControl>
                                <Input placeholder="https://open.spotify.com/playlist/..." {...field} />
                                </FormControl>
                                <FormDescription>
                                    {t.signup.form.playlist.description}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="favoriteSong"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>{t.signup.form.favoriteSong.label}</FormLabel>
                                <FormControl>
                                <Input placeholder={t.signup.form.favoriteSong.placeholder} {...field} />
                                </FormControl>
                                <FormDescription>
                                    {t.signup.form.favoriteSong.description}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="acceptTerms"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                <FormControl>
                                    <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel>
                                    {t.signup.form.terms.label}
                                    </FormLabel>
                                    <FormDescription>
                                        {t.signup.form.terms.description}{' '}
                                        <Link href="/terms" className='underline' target='_blank'>{t.signup.form.terms.link}</Link>.
                                    </FormDescription>
                                     <FormMessage />
                                </div>
                                </FormItem>
                            )}
                        />
                        <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-accent to-primary text-white">{t.signup.submitButton}</Button>
                        <div className="text-center text-sm text-muted-foreground">
                            {t.signup.loginPrompt.text}{' '}
                            <Link href="/discover" className="underline hover:text-primary">
                                {t.signup.loginPrompt.link}
                            </Link>
                        </div>
                    </form>
                </Form>
            </div>
            <div className='space-y-8 pt-16 hidden md:block'>
                <h2 className='text-3xl font-bold text-center'>{t.faq.title}</h2>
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
                 <p className="text-sm text-muted-foreground p-4 border rounded-lg">{t.faq.disclaimer.content}</p>
            </div>
        </div>
    </div>
  );
}

export default function SignupPage() {
    return (
        <TranslationProvider>
            <SignupPageContent />
        </TranslationProvider>
    )
}
