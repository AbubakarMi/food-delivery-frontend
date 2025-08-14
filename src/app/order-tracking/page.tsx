
'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { CheckCircle, Bike, CookingPot, Package, User, Loader2 } from "lucide-react";

const steps = [
    { name: "Order Accepted", icon: CheckCircle, status: "completed" },
    { name: "Preparing Food", icon: CookingPot, status: "completed" },
    { name: "Out for Delivery", icon: Bike, status: "active" },
    { name: "Delivered", icon: Package, status: "pending" },
];

export default function OrderTrackingPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login?redirect=/order-tracking');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="bg-primary/5 min-h-screen">
            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline">Track Your Order</h1>
                    <p className="text-muted-foreground mt-2">Your delicious meal is on its way!</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Side: Map and Rider Info */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card>
                             <CardContent className="p-2 h-96">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15282225.799516942!2d-90.34538822004274!3d38.70894086438848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54eab584e432360b%3A0x1c3bb99243deb742!2sUnited%20States!5e0!3m2!1sen!2sin!4v1636568089874!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="rounded-lg"
                                ></iframe>
                             </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Rider Information</CardTitle>
                            </CardHeader>
                            <CardContent className="flex items-center gap-4">
                                <div className="bg-muted rounded-full h-16 w-16 flex items-center justify-center">
                                    <User className="h-8 w-8 text-muted-foreground"/>
                                </div>
                                <div>
                                    <p className="font-bold text-lg">Suleiman Abubakar</p>
                                    <p className="text-muted-foreground">Bajaj Boxer - KN 123 AB</p>
                                    <Button variant="outline" size="sm" className="mt-2">Contact</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    {/* Right Side: Order Status and Summary */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-28">
                            <CardHeader>
                                <CardTitle>Order Status</CardTitle>
                                <CardDescription>Estimated Delivery: 15-20 minutes</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Stepper */}
                                <div className="space-y-4">
                                    {steps.map((step, index) => (
                                        <div key={step.name} className="flex items-start">
                                            <div className="flex flex-col items-center mr-4">
                                                <div className={`
                                                    h-10 w-10 rounded-full flex items-center justify-center
                                                    ${step.status === 'completed' ? 'bg-green-500 text-white' : ''}
                                                    ${step.status === 'active' ? 'bg-primary text-primary-foreground animate-pulse' : ''}
                                                    ${step.status === 'pending' ? 'bg-muted text-muted-foreground' : ''}
                                                `}>
                                                    <step.icon className="h-5 w-5" />
                                                </div>
                                                {index < steps.length - 1 && <div className={`w-0.5 h-8 mt-1 ${step.status === 'completed' ? 'bg-green-500' : 'bg-muted'}`}></div>}
                                            </div>
                                            <div>
                                                <p className="font-semibold">{step.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {step.status === 'completed' && 'Completed'}
                                                    {step.status === 'active' && 'In Progress'}
                                                    {step.status === 'pending' && 'Pending'}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Separator />

                                <h4 className="font-semibold">Order Summary</h4>
                                <div className="text-sm space-y-2">
                                    <div className="flex justify-between">
                                        <span>Jollof Rice & Chicken x 1</span>
                                        <span>₦6500.00</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Beef Suya x 2</span>
                                        <span>₦6000.00</span>
                                    </div>
                                    <Separator className="my-2"/>
                                    <div className="flex justify-between font-bold">
                                        <span>Total</span>
                                        <span>₦12500.00</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
