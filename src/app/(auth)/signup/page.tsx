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
        title: "Account created successfully!",
        description: "Welcome to Ritmaz! Your account has been created.",
    });
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen container mx-auto px-4 py-8">
        <div className="text-center mb-8">
            <Link href="/" className='inline-block'>
              <Logo />
            </Link>
            <h1 className="text-3xl font-bold tracking-tight mt-4">Create your account</h1>
            <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
                Join the community and find your musical match.
            </p>
        </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-md space-y-6">
            <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                    <Input placeholder="Your Name" {...field} />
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
                    <FormLabel>Email</FormLabel>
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
                    <FormLabel>Password</FormLabel>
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
                    <FormLabel>Date of Birth</FormLabel>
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
                                <span>Pick a date</span>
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
                name="playlistUrl"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Your Playlist Link</FormLabel>
                    <FormControl>
                    <Input placeholder="https://open.spotify.com/playlist/..." {...field} />
                    </FormControl>
                    <FormDescription>
                        Paste the link to your favorite Spotify or YouTube Music playlist.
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
                    <FormLabel>Your Favorite Song from the Playlist</FormLabel>
                    <FormControl>
                    <Input placeholder="Artist - Song Name" {...field} />
                    </FormControl>
                     <FormDescription>
                        This will be your profile's anthem.
                    </FormDescription>
                    <FormMessage />
                </FormItem>
                )}
            />
            <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white">Create Account</Button>
            <div className="text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/discover" className="underline hover:text-primary">
                    Log In
                </Link>
            </div>
        </form>
      </Form>
    </div>
  );
}
