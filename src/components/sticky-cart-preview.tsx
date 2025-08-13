
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const cartItems = [
    { id: 'm1', name: 'Pizza Margherita', price: 6500, quantity: 1, imageUrl: 'https://placehold.co/300x200', dataAiHint: 'margherita pizza' },
    { id: 'm3', name: 'Gurasa da Tafarnuwa', price: 3000, quantity: 2, imageUrl: 'https://placehold.co/300x200', dataAiHint: 'garlic bread' },
];

export default function StickyCartPreview() {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const hasItems = cartItems.length > 0;

    return (
        <Card className="sticky top-28 shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShoppingCart className="text-primary"/> Your Order</CardTitle>
                {!hasItems && <CardDescription>Your cart is empty.</CardDescription>}
            </CardHeader>
            <CardContent className="space-y-4 max-h-72 overflow-y-auto">
                {hasItems ? (
                    cartItems.map(item => (
                        <div key={item.id} className="flex items-center gap-3">
                            <Image src={item.imageUrl} alt={item.name} width={56} height={56} className="rounded-md" data-ai-hint={item.dataAiHint}/>
                            <div className="flex-grow">
                                <p className="font-semibold text-sm">{item.name}</p>
                                <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                                <p className="font-semibold text-sm">₦{(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Trash2 className="h-4 w-4"/>
                            </Button>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8">
                         <ShoppingCart className="mx-auto h-12 w-12 text-muted-foreground/30" />
                        <p className="mt-4 text-muted-foreground">Add items from the menu to get started.</p>
                    </div>
                )}
            </CardContent>
            {hasItems && (
                <CardFooter className="flex-col items-stretch gap-4 pt-4">
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                        <p>Subtotal</p>
                        <p>₦{subtotal.toFixed(2)}</p>
                    </div>
                    <Button size="lg" asChild>
                        <Link href="/checkout">Go to Checkout</Link>
                    </Button>
                </CardFooter>
            )}
        </Card>
    );
}
