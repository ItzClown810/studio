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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon, Music } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import Logo from '@/components/Logo';
import { useTranslation } from '@/lib/i18n/context';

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
    playlistUrl: z.string().url({ message: "Please enter a valid URL." }).refine(
        (url) => url.includes('spotify.com') || url.includes('music.youtube.com'),
        "URL must be from Spotify or YouTube Music."
    ),
    favoriteSong: z.string().min(2, {
        message: "Please enter your favorite song."
    }),
});

export default function SignupPage() {
    const { toast } = useToast();
    const { t } = useTranslation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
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
    <div className="flex flex-col items-center justify-center min-h-screen container mx-auto px-4 py-8">
        <div className="text-center mb-8">
            <Link href="/" className='inline-block'>
              <Logo />
            </Link>
            <h1 className="text-3xl font-bold tracking-tight mt-4">{t.signup.title}</h1>
            <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
                {t.signup.description}
            </p>
        </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-md space-y-6">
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
                            <SelectItem value="man">Man</SelectItem>
                            <SelectItem value="woman">Woman</SelectItem>
                            <SelectItem value="non-binary">Non-binary</SelectItem>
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
                            <SelectItem value="straight">Straight</SelectItem>
                            <SelectItem value="gay">Gay</SelectItem>
                            <SelectItem value="lesbian">Lesbian</SelectItem>
                            <SelectItem value="bisexual">Bisexual</SelectItem>
                            <SelectItem value="asexual">Asexual</SelectItem>
                            <SelectItem value="pansexual">Pansexual</SelectItem>
                            <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                        </SelectContent>
                    </Select>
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
            <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white">{t.signup.submitButton}</Button>
            <div className="text-center text-sm text-muted-foreground">
                {t.signup.loginPrompt.text}{' '}
                <Link href="/discover" className="underline hover:text-primary">
                    {t.signup.loginPrompt.link}
                </Link>
            </div>
        </form>
      </Form>
    </div>
  );
}
