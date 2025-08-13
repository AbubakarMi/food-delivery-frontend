
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChefHat, ShoppingCart, User, Menu, X, Heart, LogIn, PackageTrack, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/hooks/use-auth';
import { Skeleton } from '../ui/skeleton';

function ThemeToggleButton() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') || 'light';
    setTheme(storedTheme);
    document.documentElement.classList.toggle('dark', storedTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );
}


export default function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const { user, loading } = useAuth();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/favorites', label: 'Favorites' },
    { href: '/order-tracking', label: 'Track Order' },
    { href: '/checkout', label: 'Checkout' },
  ];

  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary font-headline">
            <ChefHat className="h-8 w-8" />
            <span>Foodie Go</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors">
                  {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggleButton />
            <Button variant="ghost" size="icon" asChild>
                <Link href="/favorites"><Heart /></Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
                <Link href="/checkout"><ShoppingCart /></Link>
            </Button>
            {loading ? (
                <Skeleton className="h-10 w-10 rounded-full" />
            ) : user ? (
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/account"><User /></Link>
                </Button>
            ) : (
                <Button asChild>
                    <Link href="/login"><LogIn className="mr-2"/>Login</Link>
                </Button>
            )}
          </div>
          
          {/* Mobile Nav */}
          <div className="md:hidden flex items-center gap-2">
             <ThemeToggleButton />
            <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-center p-4 border-b">
                    <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary font-headline" onClick={() => setMenuOpen(false)}>
                      <ChefHat className="h-7 w-7" />
                      <span>Foodie Go</span>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setMenuOpen(false)}>
                      <X className="h-6 w-6" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </div>
                  <nav className="flex flex-col gap-4 p-4 mt-4">
                    {navLinks.map(link => (
                        <Link key={link.href} href={link.href} className="text-xl font-medium text-foreground/80 hover:text-primary transition-colors py-2" onClick={() => setMenuOpen(false)}>
                            {link.label}
                        </Link>
                    ))}
                  </nav>
                  <div className="mt-auto p-4 border-t flex items-center justify-around">
                    <Button variant="ghost" size="icon" className="w-16 h-16" asChild>
                        <Link href="/favorites" onClick={() => setMenuOpen(false)}><Heart className="w-8 h-8"/></Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="w-16 h-16" asChild>
                        <Link href="/checkout" onClick={() => setMenuOpen(false)}><ShoppingCart className="w-8 h-8"/></Link>
                    </Button>
                    {loading ? (
                        <Skeleton className="h-16 w-16 rounded-full" />
                    ) : user ? (
                        <Button variant="ghost" size="icon" className="w-16 h-16" asChild>
                          <Link href="/account" onClick={() => setMenuOpen(false)}><User className="w-8 h-8"/></Link>
                        </Button>
                    ) : (
                        <Button variant="ghost" size="icon" className="w-16 h-16" asChild>
                          <Link href="/login" onClick={() => setMenuOpen(false)}><LogIn className="w-8 h-8"/></Link>
                        </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
