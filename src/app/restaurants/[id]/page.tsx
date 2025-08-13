import { getRestaurantById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Clock, User, MessageSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import MealCard from '@/components/meal-card';
import StickyCartPreview from '@/components/sticky-cart-preview';

type RestaurantPageProps = {
  params: {
    id: string;
  };
};

export default function RestaurantPage({ params }: RestaurantPageProps) {
  const restaurant = getRestaurantById(params.id);

  if (!restaurant) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Restaurant Header */}
      <Card className="overflow-hidden mb-8">
        <div className="relative h-64 md:h-80 w-full">
          <Image
            src={restaurant.imageUrl}
            alt={restaurant.name}
            layout="fill"
            objectFit="cover"
            className="w-full h-full"
            data-ai-hint={restaurant.dataAiHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white font-headline">{restaurant.name}</h1>
            <div className="flex items-center gap-6 mt-2 text-white/90">
                <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="font-semibold text-lg">{restaurant.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold text-lg">{restaurant.deliveryTime}</span>
                </div>
            </div>
          </div>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3">
            <Tabs defaultValue="menu" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="menu">Menu</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="info">Info</TabsTrigger>
                </TabsList>

                <TabsContent value="menu" className="mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {restaurant.menu.map((meal) => (
                    <MealCard key={meal.id} meal={meal} />
                    ))}
                </div>
                </TabsContent>

                <TabsContent value="reviews" className="mt-8">
                <Card>
                    <CardHeader>
                    <CardTitle as="h2">Customer Reviews</CardTitle>
                    <CardDescription>What people are saying about {restaurant.name}.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                    {restaurant.reviews.map((review) => (
                        <div key={review.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                                <div className="bg-muted rounded-full h-10 w-10 flex items-center justify-center">
                                    <User className="h-5 w-5 text-muted-foreground"/>
                                </div>
                                <div>
                                    <p className="font-semibold">{review.author}</p>
                                    <p className="text-sm text-muted-foreground">{review.date}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-5 w-5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground/30'}`} />
                                ))}
                            </div>
                        </div>
                        <p className="mt-3 text-foreground/80 pl-13">{review.text}</p>
                        </div>
                    ))}
                    </CardContent>
                </Card>
                </TabsContent>

                <TabsContent value="info" className="mt-8">
                <Card>
                    <CardHeader><CardTitle as="h2">Restaurant Information</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold">Cuisine</h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                        {restaurant.cuisine.map((tag) => (
                            <Badge key={tag} variant="outline">{tag}</Badge>
                        ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold">Address</h3>
                        <p className="text-muted-foreground">123 Foodie Lane, Flavor Town, 12345</p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Hours</h3>
                        <p className="text-muted-foreground">Mon-Sun: 11:00 AM - 10:00 PM</p>
                    </div>
                    </CardContent>
                </Card>
                </TabsContent>
            </Tabs>
        </div>

        <div className="lg:col-span-1">
            <StickyCartPreview />
        </div>
      </div>
    </div>
  );
}
