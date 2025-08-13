
'use client';

import { useFavorites } from '@/hooks/use-favorites';
import { getAllRestaurants } from '@/lib/data';
import RestaurantCard from '@/components/restaurant-card';
import { Heart, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function FavoritesPage() {
  const { favorites, isLoaded } = useFavorites();
  const allRestaurants = getAllRestaurants();
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/favorites');
    }
  }, [user, loading, router]);


  const favoriteRestaurants = allRestaurants.filter(r => favorites.includes(r.id));
  
  if (loading || !user) {
    return (
        <div className="flex items-center justify-center h-screen">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline flex items-center justify-center gap-3">
            <Heart className="w-10 h-10 text-red-500"/>
            Your Favorite Restaurants
        </h1>
        <p className="text-muted-foreground mt-2">All your top picks in one place.</p>
      </div>

      {!isLoaded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-4">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <div className="flex gap-2">
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-20" />
                    </div>
                </div>
            ))}
        </div>
      )}

      {isLoaded && favoriteRestaurants.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in-50 duration-500">
          {favoriteRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}

      {isLoaded && favoriteRestaurants.length === 0 && (
        <div className="text-center py-20 bg-card rounded-lg shadow-sm">
          <Heart className="mx-auto h-16 w-16 text-muted-foreground/50" />
          <h2 className="mt-6 text-2xl font-semibold">No Favorites Yet</h2>
          <p className="mt-2 text-muted-foreground">
            Click the heart icon on any restaurant to add it to your favorites.
          </p>
        </div>
      )}
    </div>
  );
}
