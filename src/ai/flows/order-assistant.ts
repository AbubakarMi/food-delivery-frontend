
'use server';
/**
 * @fileOverview A meal ordering assistant that can search for meals and restaurants.
 * 
 * - orderAssistant - A function that handles the meal ordering process.
 * - OrderAssistantInput - The input type for the orderAssistant function.
 * - OrderAssistantOutput - The return type for the orderAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { searchMenuTool } from '../tools/menu-search-tool';

export const OrderAssistantInputSchema = z.string();
export type OrderAssistantInput = z.infer<typeof OrderAssistantInputSchema>;

export const OrderAssistantOutputSchema = z.string();
export type OrderAssistantOutput = z.infer<typeof OrderAssistantOutputSchema>;

export async function orderAssistant(input: OrderAssistantInput): Promise<OrderAssistantOutput> {
    return orderAssistantFlow(input);
}

const orderAssistantFlow = ai.defineFlow(
    {
        name: 'orderAssistantFlow',
        inputSchema: OrderAssistantInputSchema,
        outputSchema: OrderAssistantOutputSchema,
        system: `You are a helpful meal ordering assistant for the Foodie Go app. 
        Your goal is to help users find meals and restaurants they might like.
        Use the tools available to you to search for information.
        Be friendly and conversational.
        If you can't find something, let the user know.
        If the user asks about something that is not related to food, ordering, or restaurants,
        politely decline to answer and remind them of your purpose.
        `,
        tools: [searchMenuTool],
    },
    async (prompt) => {
        const llmResponse = await ai.generate({
            prompt,
        });
        return llmResponse.text;
    }
);
