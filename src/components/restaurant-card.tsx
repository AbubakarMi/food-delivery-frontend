
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Star, Heart } from 'lucide-react';
import type { Restaurant } from '@/lib/types';
import { useFavorites } from '@/hooks/use-favorites';
import { useToast } from "@/hooks/use-toast"

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const { isFavorite, toggleFavorite, isLoaded } = useFavorites();
  const { toast } = useToast();
  const isFav = isLoaded && isFavorite(restaurant.id);

  const handleFavoriteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(restaurant.id);
    toast({
      title: isFav ? "Removed from Favorites" : "Added to Favorites",
      description: `${restaurant.name} has been ${isFav ? 'removed from' : 'added to'} your favorites.`,
    });
  };

  return (
    <Link href={`/restaurants/${restaurant.id}`} className="block group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="relative">
          <Image
            src={restaurant.imageUrl}
            alt={restaurant.name}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={restaurant.dataAiHint}
          />
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-3 right-3 rounded-full h-10 w-10 bg-card/80 hover:bg-card"
            onClick={handleFavoriteClick}
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`transition-all ${isFav ? 'text-red-500 fill-current' : 'text-foreground/70'}`} />
          </Button>
        </div>
        <CardHeader>
          <CardTitle as="h3" className="font-headline tracking-tight text-xl">{restaurant.name}</CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-1">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
          </div>
        </CardHeader>
        <CardFooter className="flex-grow flex items-end">
          <div className="flex flex-wrap gap-2">
            {restaurant.cuisine.map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
