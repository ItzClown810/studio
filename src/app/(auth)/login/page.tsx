'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Logo from '@/components/Logo';
import { TranslationProvider, useTranslation } from '@/lib/i18n/context';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  emailOrPhone: z.string().min(1, { message: 'Please enter your email or phone number.' }),
  password: z.string().min(1, { message: 'Please enter your password.' }),
});

function LoginPageContent() {
  const { toast } = useToast();
  const { t } = useTranslation();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailOrPhone: '',
      password: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Here you would typically handle authentication
    toast({
      title: t.login.toast.title,
      description: t.login.toast.description,
    });
    router.push('/discover');
  }

  return (
    <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <Logo className="h-20 w-20" />
          </Link>
          <h1 className="text-4xl font-bold tracking-tight mt-4">{t.login.title}</h1>
          <p className="text-muted-foreground mt-2">{t.login.description}</p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="emailOrPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.login.form.emailOrPhone.label}</FormLabel>
                  <FormControl>
                    <Input placeholder={t.login.form.emailOrPhone.placeholder} {...field} />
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
                  <FormLabel>{t.login.form.password.label}</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-accent to-primary text-white">
              {t.landing.loginButton}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              {t.login.signupPrompt.text}{' '}
              <Link href="/signup" className="underline hover:text-primary">
                {t.login.signupPrompt.link}
              </Link>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <TranslationProvider>
      <LoginPageContent />
    </TranslationProvider>
  );
}
