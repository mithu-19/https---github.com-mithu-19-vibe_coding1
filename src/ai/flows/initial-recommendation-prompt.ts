'use server';
/**
 * @fileOverview Movie recommendation AI agent that provides initial recommendations based on mood or theme.
 *
 * - initialRecommendation - A function that generates movie recommendations based on general criteria.
 * - InitialRecommendationInput - The input type for the initialRecommendation function.
 * - InitialRecommendationOutput - The return type for the initialRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InitialRecommendationInputSchema = z.object({
  moodOrTheme: z
    .string()
    .describe(
      'A general mood or theme to base the movie recommendations on, such as \'uplifting,\' \'suspenseful,\' or \'classic movies.\''
    ),
});
export type InitialRecommendationInput = z.infer<typeof InitialRecommendationInputSchema>;

const InitialRecommendationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A numbered list of movie recommendations based on the provided mood or theme.'),
});
export type InitialRecommendationOutput = z.infer<typeof InitialRecommendationOutputSchema>;

export async function initialRecommendation(input: InitialRecommendationInput): Promise<InitialRecommendationOutput> {
  return initialRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'initialRecommendationPrompt',
  input: {schema: InitialRecommendationInputSchema},
  output: {schema: InitialRecommendationOutputSchema},
  prompt: `You are a movie expert. Generate a numbered list of movie recommendations based on the following mood or theme: {{{moodOrTheme}}}.`,
});

const initialRecommendationFlow = ai.defineFlow(
  {
    name: 'initialRecommendationFlow',
    inputSchema: InitialRecommendationInputSchema,
    outputSchema: InitialRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
