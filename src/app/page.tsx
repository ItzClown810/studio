import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Music } from 'lucide-react';
import Logo from '@/components/Logo';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-8 bg-background text-foreground">
      <div className="flex flex-col items-center justify-center flex-1 text-center">
        <div className="mb-8">
          <Logo />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Ritmaz
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Find your rhythm. Connect with people who share your musical soul.
          Swipe, match, and chat based on the music that moves you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform duration-200">
            <Link href="/signup">
              <Music className="mr-2 h-5 w-5" /> Create Account
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/discover">Log In</Link>
          </Button>
        </div>
      </div>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Ritmaz. All rights reserved.</p>
      </footer>
    </div>
  );
}
