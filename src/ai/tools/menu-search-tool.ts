
'use server';
/**
 * @fileOverview A tool for searching the restaurant menu.
 */
import { ai } from '@/ai/genkit';
import { getAllRestaurants, getRestaurantById } from '@/lib/data';
import { z } from 'zod';


const MenuSearchInputSchema = z.object({
    query: z.string().describe('The search query for meals or restaurants.'),
});

const MenuSearchOutputSchema = z.object({
    results: z.array(
        z.object({
            restaurantName: z.string(),
            mealName: z.string(),
            price: z.number(),
            description: z.string(),
        })
    ).describe('A list of search results.'),
});


export const searchMenuTool = ai.defineTool(
    {
        name: 'searchMenu',
        description: 'Search for meals and restaurants. Can be used to find specific dishes or types of cuisine.',
        inputSchema: MenuSearchInputSchema,
        outputSchema: MenuSearchOutputSchema,
    },
    async (input) => {
        const allRestaurants = getAllRestaurants();
        const query = input.query.toLowerCase();
        
        const results: z.infer<typeof MenuSearchOutputSchema>['results'] = [];

        for (const restaurant of allRestaurants) {
            // Search by restaurant name or cuisine
            if (restaurant.name.toLowerCase().includes(query) || restaurant.cuisine.some(c => c.toLowerCase().includes(query))) {
                restaurant.menu.forEach(meal => {
                    results.push({
                        restaurantName: restaurant.name,
                        mealName: meal.name,
                        price: meal.price,
                        description: meal.description,
                    });
                });
            } else {
                 // Search by meal name or description
                 for(const meal of restaurant.menu) {
                    if (meal.name.toLowerCase().includes(query) || meal.description.toLowerCase().includes(query)) {
                        results.push({
                            restaurantName: restaurant.name,
                            mealName: meal.name,
                            price: meal.price,
                            description: meal.description,
                        });
                    }
                 }
            }
        }
        
        // Remove duplicates in case a restaurant and its meal both matched
        const uniqueResults = Array.from(new Map(results.map(item => [item.mealName+item.restaurantName, item])).values());
        
        return { results: uniqueResults };
    }
);
