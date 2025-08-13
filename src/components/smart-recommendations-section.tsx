
'use client';

import { useState } from 'react';
import {
  getSmartRecommendations,
  SmartRecommendationsOutput,
} from '@/ai/flows/smart-recommendations';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Wand2, AlertTriangle, Soup, ChefHat } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export default function SmartRecommendationsSection() {
  const [recommendations, setRecommendations] = useState<SmartRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);
    const mockInput = {
      userId: 'user-123',
      pastOrderHistory: JSON.stringify([
        { meal: 'Margherita Pizza', restaurant: 'Pizza Palace' },
        { meal: 'Quinoa Salad', restaurant: 'The Vegan Spot' },
      ]),
      dietaryPreferences: JSON.stringify(['vegetarian']),
      location: 'New York, NY',
    };

    try {
      const result = await getSmartRecommendations(mockInput);
      setRecommendations(result);
    } catch (e) {
      console.error(e);
      setError('Sorry, we couldn\'t generate recommendations at this time. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="text-center bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center -mt-12 shadow-lg">
          <Wand2 className="h-8 w-8" />
        </div>
        <CardTitle as="h2" className="font-headline text-3xl mt-4">For You</CardTitle>
        <p className="text-muted-foreground">
          Let our AI find your next favorite meal!
        </p>
      </CardHeader>
      <CardContent>
        {!recommendations && !isLoading && !error && (
            <div className="flex flex-col items-center gap-4">
                <p>Click the button below to get personalized recommendations based on your taste.</p>
                <Button onClick={handleGetRecommendations} size="lg">
                    <Wand2 className="mr-2 h-5 w-5" />
                    Generate Smart Recommendations
                </Button>
            </div>
        )}
        
        {isLoading && (
          <div className="space-y-6">
            <div className="space-y-2">
                <Skeleton className="h-6 w-1/2 mx-auto" />
                <Skeleton className="h-4 w-1/4 mx-auto" />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
            </div>
          </div>
        )}
        
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {recommendations && (
          <div className="text-left space-y-6 animate-in fade-in-50 duration-500">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><ChefHat/> Recommended Restaurants</h3>
                <ul className="space-y-2">
                  {recommendations.recommendedRestaurants.map((r, i) => (
                    <li key={i} className="p-3 bg-background rounded-md shadow-sm">{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Soup/> Recommended Meals</h3>
                <ul className="space-y-2">
                  {recommendations.recommendedMeals.map((m, i) => (
                    <li key={i} className="p-3 bg-background rounded-md shadow-sm">{m}</li>
                  ))}
                </ul>
              </div>
            </div>
             <div className="text-center mt-6">
                <Button onClick={handleGetRecommendations} variant="outline">
                    <Wand2 className="mr-2 h-4 w-4" />
                    Regenerate
                </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
