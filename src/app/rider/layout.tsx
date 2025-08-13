
'use client';

import { AuthProvider } from '@/hooks/use-auth';

export default function RiderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="bg-background min-h-screen">
        {children}
      </div>
    </AuthProvider>
  );
}
