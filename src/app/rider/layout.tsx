
'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function RiderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login?redirect=/rider/dashboard');
      } else if (user.role !== 'rider') {
        router.push('/');
      }
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'rider') {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
      <div className="bg-background min-h-screen flex flex-col">
        <main className="flex-grow">{children}</main>
        <footer className="text-center text-xs text-muted-foreground py-4">
          <p>Powered by <a href="#" className="font-semibold text-primary hover:underline">Nubenta Technology</a></p>
        </footer>
      </div>
  );
}
