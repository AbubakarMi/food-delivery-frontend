'use server';

/**
 * @fileOverview An AI flow for generating images of meals based on a text prompt.
 * 
 * - generateMealImage - A function that takes a description and returns an image data URI.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateMealImageInputSchema = z.string();
export type GenerateMealImageInput = z.infer<typeof GenerateMealImageInputSchema>;

const GenerateMealImageOutputSchema = z.string();
export type GenerateMealImageOutput = z.infer<typeof GenerateMealImageOutputSchema>;

export async function generateMealImage(prompt: GenerateMealImageInput): Promise<GenerateMealImageOutput> {
    const fullPrompt = `${prompt}, professional food photography, high quality, delicious looking`;
    
    const { media } = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: fullPrompt,
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });

    if (!media.url) {
        throw new Error('Image generation failed to return a data URI.');
    }

    return media.url;
}

const generateMealImageFlow = ai.defineFlow(
    {
        name: 'generateMealImageFlow',
        inputSchema: GenerateMealImageInputSchema,
        outputSchema: GenerateMealImageOutputSchema,
    },
    async (prompt) => {
        return await generateMealImage(prompt);
    }
);
