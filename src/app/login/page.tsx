
'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, User } from 'lucide-react';
import type { User as UserType } from '@/hooks/use-auth';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const WelcomeHug = () => (
    <svg viewBox="0 0 100 100" className="h-24 w-24 text-primary animate-in zoom-in-50 duration-500">
        <style>{`
      @keyframes hug-arm-left {
        0%, 100% { transform: rotate(10deg) translateY(-5px) translateX(2px); }
        50% { transform: rotate(-30deg) translateY(10px) translateX(-5px); }
      }
      @keyframes hug-arm-right {
        0%, 100% { transform: rotate(-10deg) translateY(-5px) translateX(-2px); }
        50% { transform: rotate(30deg) translateY(10px) translateX(5px); }
      }
      .hug-arm-left { animation: hug-arm-left 2s ease-in-out infinite; transform-origin: bottom right; }
      .hug-arm-right { animation: hug-arm-right 2s ease-in-out infinite; transform-origin: bottom left; }
    `}</style>
        <g transform="translate(0, -5)">
            <circle cx="50" cy="35" r="12" fill="currentColor" />
            <path d="M 35 50 C 35 60, 65 60, 65 50 Q 50 80, 35 50 Z" fill="currentColor" />
            <path className="hug-arm-left" d="M 40 60 C 20 60, 10 80, 30 85 Q 45 75, 40 60 Z" fill="currentColor" />
            <path className="hug-arm-right" d="M 60 60 C 80 60, 90 80, 70 85 Q 55 75, 60 60 Z" fill="currentColor" />
        </g>
    </svg>
);


export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcomeDialog, setShowWelcomeDialog] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<UserType | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const user = login(email, password);
      
      toast({ title: "Login Successful", description: `Welcome back, ${user?.displayName}!` });
      setLoggedInUser(user);
      setShowWelcomeDialog(true);
      // Redirect will happen after dialog is closed

    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinue = () => {
    setShowWelcomeDialog(false);
    
    if (!loggedInUser) {
        router.push('/');
        return;
    }

    const redirectParam = searchParams.get('redirect');

    if (redirectParam) {
      router.push(redirectParam);
      return;
    }
    
    // Redirect based on role
    switch (loggedInUser?.role) {
      case 'admin':
        router.push('/admin/dashboard');
        break;
      case 'vendor':
        router.push('/vendor/dashboard');
        break;
      case 'rider':
        router.push('/rider/dashboard');
        break;
      case 'customer':
      default:
        router.push('/');
        break;
    }
  };

  return (
    <>
      <div className="container mx-auto flex items-center justify-center py-12">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Login</CardTitle>
            <CardDescription>Use a role-specific email to see different dashboards.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="customer@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="any password"
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Login
              </Button>
            </form>
              <div className="mt-4 text-center text-sm text-muted-foreground">
                  <p>Try: admin@example.com, vendor@example.com, rider@example.com, or any other email for a customer.</p>
              </div>
            <div className="mt-4 text-center text-sm">
              Don't have an account?{' '}
              <Link href="/signup" className="underline">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Dialog open={showWelcomeDialog} onOpenChange={setShowWelcomeDialog}>
        <DialogContent className="sm:max-w-md text-center" onPointerDownOutside={(e) => e.preventDefault()}>
            <DialogHeader>
                 <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                     <WelcomeHug />
                </div>
                <DialogTitle className="text-2xl font-bold mt-4">Welcome Back, {loggedInUser?.displayName}!</DialogTitle>
                <DialogDescription>
                    We're so happy to see you again. Get ready for a delicious journey!
                </DialogDescription>
            </DialogHeader>
            <DialogFooter className="sm:justify-center">
                <Button type="button" onClick={handleContinue} className="w-full sm:w-auto">
                    Continue
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
