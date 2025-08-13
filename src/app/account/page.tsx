
'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, MapPin, CreditCard, History, LogOut, Edit, Trash2, PlusCircle, RefreshCw } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import LogoutDialog from '@/components/logout-dialog';

const addresses = [
    { id: 1, type: 'Home', line1: 'No 15, Gidan Biki', city: 'Kano', zip: '700212' },
    { id: 2, type: 'Work', line1: 'Shop 45, Kasuwar Rimi', city: 'Kano', zip: '700222' },
];

const orderHistory = [
    { id: 'ORD123', date: '2023-10-28', total: 12500, status: 'Delivered', restaurant: 'Gidan Abinci Mai Dadi' },
    { id: 'ORD124', date: '2023-10-25', total: 8500, status: 'Delivered', restaurant: 'Dandalin Kayan Ganye' },
];

const paymentMethods = [
    { id: 1, type: 'Visa', last4: '4242', expiry: '12/26' },
    { id: 2, type: 'Mastercard', last4: '5555', expiry: '08/25' },
];

export default function AccountPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);


  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleLogout = () => {
    try {
      logout();
      toast({ title: "Logged Out", description: "You have been successfully logged out." });
      router.push('/');
    } catch (error: any) {
      toast({
        title: "Logout Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading || !user) {
    return (
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
                <Skeleton className="h-48 w-full" />
            </div>
            <div className="md:col-span-2 space-y-8">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-56 w-full" />
            </div>
        </div>
      </div>
    );
  }

  return (
    <>
    <div className="bg-primary/5 min-h-screen">
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Left Sidebar for Profile Info */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-28 text-center">
                        <CardHeader>
                            <Avatar className="w-28 h-28 mx-auto mb-4 border-4 border-primary">
                                <AvatarImage src="https://placehold.co/128x128" data-ai-hint="user avatar" />
                                <AvatarFallback><User className="w-12 h-12" /></AvatarFallback>
                            </Avatar>
                            <CardTitle>{user.displayName || 'User'}</CardTitle>
                            <CardDescription>{user.email}</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Button variant="outline" className="w-full">
                                <Edit className="mr-2"/> Edit Profile
                            </Button>
                        </CardContent>
                        <CardFooter>
                             <Button onClick={() => setShowLogoutDialog(true)} variant="destructive" className="w-full">
                                <LogOut className="mr-2"/> Log Out
                            </Button>
                        </CardFooter>
                    </Card>
                </div>

                {/* Right content area */}
                <div className="lg:col-span-3 space-y-8">
                    {/* Address Management */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><MapPin/> Address Management</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {addresses.map(addr => (
                                <div key={addr.id} className="flex justify-between items-center p-4 border rounded-lg">
                                    <div>
                                        <p className="font-bold">{addr.type}</p>
                                        <p className="text-muted-foreground">{addr.line1}, {addr.city}, {addr.zip}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="icon"><Edit className="w-4 h-4"/></Button>
                                        <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="w-4 h-4"/></Button>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline"><PlusCircle className="mr-2"/> Add New Address</Button>
                        </CardFooter>
                    </Card>

                    {/* Order History */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><History/> Order History</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           {orderHistory.map(order => (
                               <div key={order.id} className="p-4 border rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-bold text-primary">{order.id}</p>
                                            <p className="text-sm text-muted-foreground">{order.restaurant} - {order.date}</p>
                                        </div>
                                        <div className="text-right">
                                             <p className="font-bold text-lg">₦{order.total.toFixed(2)}</p>
                                             <p className="text-sm text-green-600 font-semibold">{order.status}</p>
                                        </div>
                                    </div>
                                    <Separator className="my-3"/>
                                    <Button variant="secondary" size="sm"><RefreshCw className="mr-2"/> Reorder</Button>
                               </div>
                           ))}
                        </CardContent>
                    </Card>
                    
                    {/* Payment Methods */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><CreditCard/> Payment Methods</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           {paymentMethods.map(method => (
                                <div key={method.id} className="flex justify-between items-center p-4 border rounded-lg">
                                    <div className="flex items-center gap-4">
                                        <CreditCard className="w-8 h-8"/>
                                        <div>
                                            <p className="font-bold">{method.type} ending in {method.last4}</p>
                                            <p className="text-muted-foreground">Expires {method.expiry}</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="w-4 h-4"/></Button>
                                </div>
                            ))}
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline"><PlusCircle className="mr-2"/> Add New Card</Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    </div>
     <LogoutDialog 
        open={showLogoutDialog} 
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogout}
      />
    </>
  );
}
