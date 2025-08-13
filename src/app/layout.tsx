
'use client';

import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { AuthProvider } from '@/hooks/use-auth';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  const isVendor = pathname.startsWith('/vendor');
  const isRider = pathname.startsWith('/rider');
  const hideHeaderFooter = isAdmin || isVendor || isRider;

  useEffect(() => {
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Foodie Go</title>
        <meta name="description" content="The best food delivery app." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
            <div className="flex flex-col min-h-screen">
                {!hideHeaderFooter && <Header />}
                <main className="flex-grow">{children}</main>
                {!hideHeaderFooter && <Footer />}
            </div>
            <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
