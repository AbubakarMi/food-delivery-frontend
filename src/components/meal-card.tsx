
'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import type { Meal } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface MealCardProps {
  meal: Meal;
}

export default function MealCard({ meal }: MealCardProps) {
  const { toast } = useToast();

  const handleAddToCart = () => {
    toast({
        title: "Added to Cart",
        description: `${meal.name} has been added to your cart.`,
    })
  }
  return (
    <Card className="overflow-hidden h-full flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
            <Image
                src={meal.imageUrl}
                alt={meal.name}
                layout="fill"
                objectFit="cover"
                data-ai-hint={meal.dataAiHint}
            />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle as="h3" className="text-lg font-semibold font-headline">{meal.name}</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">{meal.description}</p>
        <p className="text-primary font-bold text-lg mt-2">
            ₦{meal.price.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" variant="outline" onClick={handleAddToCart}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
