
'use server';

/**
 * @fileOverview AI-powered recommendation system for suggesting restaurants and meals based on user preferences.
 *
 * - getSmartRecommendations - A function that generates smart recommendations.
 * - SmartRecommendationsInput - The input type for the getSmartRecommendations function.
 * - SmartRecommendationsOutput - The return type for the getSmartRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user to generate recommendations for.'),
  pastOrderHistory: z.string().describe('The user\'s past order history as a JSON string.'),
  dietaryPreferences: z.string().describe('The user\'s dietary preferences (e.g., vegetarian, vegan, gluten-free) as a JSON string.'),
  location: z.string().describe('The user\'s current location.'),
});
export type SmartRecommendationsInput = z.infer<typeof SmartRecommendationsInputSchema>;

const SmartRecommendationsOutputSchema = z.object({
  recommendedRestaurants: z.array(z.string()).describe('A list of recommended restaurant names.'),
  recommendedMeals: z.array(z.string()).describe('A list of recommended meal names.'),
});
export type SmartRecommendationsOutput = z.infer<typeof SmartRecommendationsOutputSchema>;

export async function getSmartRecommendations(input: SmartRecommendationsInput): Promise<SmartRecommendationsOutput> {
  return smartRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartRecommendationsPrompt',
  input: {schema: SmartRecommendationsInputSchema},
  output: {schema: SmartRecommendationsOutputSchema},
  prompt: `You are a food recommendation expert. Given a user's past order history, dietary preferences,
  and current location, you will provide a list of recommended restaurants and meals.

  Past Order History: {{{pastOrderHistory}}}
  Dietary Preferences: {{{dietaryPreferences}}}
  Location: {{{location}}}

  Provide the recommendations in JSON format.
  Make sure the list of restaurant and meals is diverse, and suitable to the user's preference.
  If the user has not ordered before, provide general recommendations based on the user's location.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const smartRecommendationsFlow = ai.defineFlow(
  {
    name: 'smartRecommendationsFlow',
    inputSchema: SmartRecommendationsInputSchema,
    outputSchema: SmartRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
