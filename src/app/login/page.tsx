
'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { User as UserType } from '@/hooks/use-auth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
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
      sessionStorage.setItem('justLoggedIn', 'true');
      
      const redirectParam = searchParams.get('redirect');

      if (redirectParam) {
        router.push(redirectParam);
        return;
      }
      
      // Redirect based on role
      switch (user?.role) {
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

    } catch (error: any) {
      toast({
        title: "Login Failed",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
       setIsLoading(false);
    }
    // No finally block here, as we only want to stop loading on error.
    // On success, the page redirects and the component unmounts.
  };

  return (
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
           <CardFooter className="text-center text-xs text-muted-foreground justify-center">
              <p>Powered by <a href="#" className="font-semibold text-primary hover:underline">Nubenta Technology</a></p>
          </CardFooter>
        </Card>
      </div>
  );
}
