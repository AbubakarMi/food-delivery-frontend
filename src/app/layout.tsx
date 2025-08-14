
'use client';

import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import WelcomeDialog from '@/components/welcome-dialog';
import { ThemeProvider } from 'next-themes';
import { NotificationsProvider } from '@/hooks/use-notifications';

function AppContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const [showWelcome, setShowWelcome] = useState(false);

  const isAdmin = pathname.startsWith('/admin');
  const isVendor = pathname.startsWith('/vendor');
  const isRider = pathname.startsWith('/rider');
  const hideHeaderFooter = isAdmin || isVendor || isRider;

  useEffect(() => {
    const justLoggedIn = sessionStorage.getItem('justLoggedIn');
    if (justLoggedIn && user) {
        setShowWelcome(true);
        sessionStorage.removeItem('justLoggedIn');
    }
  }, [user]);


  return (
    <>
      <div className="flex flex-col min-h-screen">
        {!hideHeaderFooter && <Header />}
        <main className="flex-grow">{children}</main>
        {!hideHeaderFooter && <Footer />}
      </div>
      <Toaster />
      <WelcomeDialog user={user} open={showWelcome} onOpenChange={setShowWelcome} />
    </>
  );
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
        <ThemeProvider
            attribute="class"
            defaultTheme="light"
            disableTransitionOnChange
        >
            <AuthProvider>
              <NotificationsProvider>
               <AppContent>{children}</AppContent>
              </NotificationsProvider>
            </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

    