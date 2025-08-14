
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Utensils, Drumstick, Soup, GlassWater } from 'lucide-react';
import RestaurantCard from '@/components/restaurant-card';
import MealCard from '@/components/meal-card';
import SmartRecommendationsSection from '@/components/smart-recommendations-section';
import { getPopularRestaurants, getFeaturedMeals } from '@/lib/data';
import OrderAssistantTrigger from '@/components/order-assistant-trigger';

const categories = [
  { name: 'Jollof', icon: Utensils },
  { name: 'Suya', icon: Drumstick },
  { name: 'Soups', icon: Soup },
  { name: 'Drinks', icon: GlassWater },
];

export default function Home() {
  const popularRestaurants = getPopularRestaurants();
  const featuredMeals = getFeaturedMeals();
  const promotions = [
    { title: "20% Off All Jollof!", imageUrl: "https://placehold.co/1200x500/ff7043/ffffff.png?text=20%25+Off+Jollof!", dataAiHint: "jollof rice offer" },
    { title: "Free Delivery Friday!", imageUrl: "https://placehold.co/1200x500/ffab40/ffffff.png?text=Free+Delivery!", dataAiHint: "delivery offer" },
    { title: "Taste of Naija", imageUrl: "https://placehold.co/1200x500/4caf50/ffffff.png?text=Taste+of+Naija", dataAiHint: "nigerian food" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative text-center py-20 px-4 bg-warm-gray-50 dark:bg-primary/10">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary-foreground bg-primary p-4 rounded-lg inline-block shadow-lg">Welcome to Foodie Go</h1>
          <p className="mt-4 text-lg md:text-xl text-foreground/80">
            Discover the best food from local restaurants, delivered right to your door.
          </p>
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Find meals, restaurants..."
              className="w-full pl-12 h-14 text-lg rounded-full shadow-md focus-visible:ring-accent"
            />
            <Button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full h-11" variant="default">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Promotions Carousel */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="w-full"
          >
            <CarouselContent>
              {promotions.map((promo, index) => (
                <CarouselItem key={index}>
                  <Card className="overflow-hidden border-none shadow-lg">
                    <CardContent className="p-0">
                      <div className="relative h-64 md:h-80">
                         <Image
                            src={promo.imageUrl}
                            alt={promo.title}
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint={promo.dataAiHint}
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-white font-headline">{promo.title}</h2>
                          </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 font-headline">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link href="#" key={category.name}>
                <Card className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out cursor-pointer">
                  <CardContent className="p-6 flex flex-col items-center justify-center gap-4">
                    <category.icon className="h-12 w-12 text-primary group-hover:text-accent transition-colors" />
                    <span className="text-lg font-semibold">{category.name}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Popular Restaurants */}
      <section className="py-12 bg-warm-gray-50 dark:bg-primary/5">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center font-headline">Popular Restaurants</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Meals */}
      <section className="py-12">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center font-headline">Featured Meals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {featuredMeals.map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))}
          </div>
        </div>
      </section>

      {/* Smart Recommendations */}
      <section className="py-12 bg-warm-gray-50 dark:bg-primary/5">
        <div className="container mx-auto">
          <SmartRecommendationsSection />
        </div>
      </section>

      <OrderAssistantTrigger />
    </div>
  );
}
