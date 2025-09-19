'use server';
/**
 * @fileOverview Prompts the user for additional details about a trip.
 *
 * - promptUserForTripDetails - A function that prompts the user for trip details.
 * - PromptUserForTripDetailsInput - The input type for the promptUserForTripDetails function.
 * - PromptUserForTripDetailsOutput - The return type for the promptUserForTripDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PromptUserForTripDetailsInputSchema = z.object({
  tripDescription: z.string().describe('A description of the trip.'),
});
export type PromptUserForTripDetailsInput = z.infer<
  typeof PromptUserForTripDetailsInputSchema
>;

const PromptUserForTripDetailsOutputSchema = z.object({
  tripType: z
    .string()
    .describe(
      'The type of trip. Was it for business, personal, or another reason?'
    ),
  purposeDetails: z
    .string()
    .optional()
    .describe('Additional details about the purpose of the trip.'),
});
export type PromptUserForTripDetailsOutput = z.infer<
  typeof PromptUserForTripDetailsOutputSchema
>;

export async function promptUserForTripDetails(
  input: PromptUserForTripDetailsInput
): Promise<PromptUserForTripDetailsOutput> {
  return promptUserForTripDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'promptUserForTripDetailsPrompt',
  input: {schema: PromptUserForTripDetailsInputSchema},
  output: {schema: PromptUserForTripDetailsOutputSchema},
  prompt: `Consider the following trip description: {{{tripDescription}}}.  What type of trip was it (business, personal, other)?  Please provide the trip type, and if possible, additional details about the purpose of the trip.
`,
});

const promptUserForTripDetailsFlow = ai.defineFlow(
  {
    name: 'promptUserForTripDetailsFlow',
    inputSchema: PromptUserForTripDetailsInputSchema,
    outputSchema: PromptUserForTripDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
