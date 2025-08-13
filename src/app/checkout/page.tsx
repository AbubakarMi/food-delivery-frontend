
'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { MapPin, CreditCard, Gift, Bike, Loader2, Wallet, Car, MessageSquare } from "lucide-react";
import Image from "next/image";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';

const orderItems = [
    { id: 1, name: "Pizza Margherita", price: 6500, quantity: 1, imageUrl: "https://placehold.co/100x100", dataAiHint: "pizza slice" },
    { id: 2, name: "Gurasa da Tafarnuwa", price: 3000, quantity: 2, imageUrl: "https://placehold.co/100x100", dataAiHint: "garlic bread" },
];

export default function CheckoutPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [paymentMethod, setPaymentMethod] = useState('card');

    useEffect(() => {
        if (!loading && !user) {
        router.push('/login?redirect=/checkout');
        }
    }, [user, loading, router]);

    const subtotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const deliveryFee = 1500;
    const taxes = subtotal * 0.075; // 7.5% VAT in Nigeria
    const total = subtotal + deliveryFee + taxes;

    if (loading || !user) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="bg-primary/5">
            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold font-headline">Checkout</h1>
                    <p className="text-muted-foreground mt-2">Almost there! Just a few more steps to get your delicious food.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Delivery Address */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><MapPin className="text-primary"/> Delivery Address</CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="Adamu Bello" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Street Address</Label>
                                    <Input id="address" placeholder="No 15, Gidan Biki" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="city">City</Label>
                                    <Input id="city" placeholder="Kano" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="zip">ZIP Code</Label>
                                    <Input id="zip" placeholder="700212" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="instructions">Delivery Instructions</Label>
                                    <Textarea id="instructions" placeholder="e.g. A bar gidan, a kofar falo" />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Payment Method */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2"><CreditCard className="text-primary"/> Payment Method</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <Label className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-accent has-[:checked]:bg-primary/10 has-[:checked]:border-primary">
                                        <RadioGroupItem value="card" id="card" />
                                        <CreditCard className="w-6 h-6"/>
                                        <span>Card</span>
                                    </Label>
                                     <Label className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-accent has-[:checked]:bg-primary/10 has-[:checked]:border-primary">
                                        <RadioGroupItem value="wallet" id="wallet" />
                                        <Wallet className="w-6 h-6"/>
                                        <span>Wallet</span>
                                    </Label>
                                     <Label className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-accent has-[:checked]:bg-primary/10 has-[:checked]:border-primary">
                                        <RadioGroupItem value="cod" id="cod" />
                                        <Car className="w-6 h-6"/>
                                        <span>Cash on Delivery</span>
                                    </Label>
                                </RadioGroup>

                                {paymentMethod === 'card' && (
                                <div className="space-y-4 pt-4 animate-in fade-in-50">
                                    <div className="space-y-2">
                                        <Label htmlFor="card-number">Card Number</Label>
                                        <Input id="card-number" placeholder="**** **** **** 1234" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="expiry">Expiry</Label>
                                            <Input id="expiry" placeholder="MM/YY" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="cvc">CVC</Label>
                                            <Input id="cvc" placeholder="123" />
                                        </div>
                                    </div>
                                </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                    
                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-28">
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                                <CardDescription>Review your order before placing it.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {orderItems.map(item => (
                                    <div key={item.id} className="flex items-center gap-4">
                                        <Image src={item.imageUrl} alt={item.name} width={64} height={64} className="rounded-md" data-ai-hint={item.dataAiHint}/>
                                        <div className="flex-grow">
                                            <p className="font-semibold">{item.name}</p>
                                            <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                        </div>
                                        <p className="font-semibold">₦{(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                ))}
                                <Separator />
                                <div className="space-y-2 text-muted-foreground">
                                    <div className="flex justify-between">
                                        <p>Subtotal</p>
                                        <p>₦{subtotal.toFixed(2)}</p>
                                    </div>
                                    <div className="flex justify-between">
                                        <p>Delivery Fee</p>
                                        <p>₦{deliveryFee.toFixed(2)}</p>
                                    </div>
                                    <div className="flex justify-between">
                                        <p>Taxes (VAT)</p>
                                        <p>₦{taxes.toFixed(2)}</p>
                                    </div>
                                    <div className="flex justify-between">
                                        <p>Est. Delivery Time</p>
                                        <p>25-35 min</p>
                                    </div>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-bold text-lg">
                                    <p>Total</p>
                                    <p>₦{total.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center space-x-2 pt-4">
                                    <Input type="text" placeholder="Promo Code" />
                                    <Button variant="outline">Apply</Button>
                                </div>
                                <p className="text-xs text-muted-foreground flex items-center gap-1"><Gift className="w-3 h-3"/> Got a gift card? Use it at the payment step.</p>
                            </CardContent>
                            <CardFooter>
                                <Button size="lg" className="w-full text-lg h-12">
                                    <Bike className="mr-2"/> Place Order
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
