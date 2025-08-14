
import { z } from 'zod';

export const OrderAssistantInputSchema = z.string();
export type OrderAssistantInput = z.infer<typeof OrderAssistantInputSchema>;

export const OrderAssistantOutputSchema = z.string();
export type OrderAssistantOutput = z.infer<typeof OrderAssistantOutputSchema>;
