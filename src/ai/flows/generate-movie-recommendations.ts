'use server';
/**
 * @fileOverview A movie recommendation AI agent.
 *
 * - generateMovieRecommendations - A function that handles the movie recommendation generation process.
 * - GenerateMovieRecommendationsInput - The input type for the generateMovieRecommendations function.
 * - GenerateMovieRecommendationsOutput - The return type for the generateMovieRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMovieRecommendationsInputSchema = z.object({
  genres: z
    .string()
    .describe('The genres of movies the user likes, comma separated.'),
  directors: z
    .string()
    .describe('The directors of movies the user likes, comma separated.'),
  actors: z
    .string()
    .describe('The actors of movies the user likes, comma separated.'),
  preferences: z
    .string()
    .describe('Any other preferences the user has, comma separated.'),
});
export type GenerateMovieRecommendationsInput = z.infer<typeof GenerateMovieRecommendationsInputSchema>;

const GenerateMovieRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('A numbered list of 5 movie recommendations.'),
});
export type GenerateMovieRecommendationsOutput = z.infer<typeof GenerateMovieRecommendationsOutputSchema>;

export async function generateMovieRecommendations(input: GenerateMovieRecommendationsInput): Promise<GenerateMovieRecommendationsOutput> {
  return generateMovieRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMovieRecommendationsPrompt',
  input: {schema: GenerateMovieRecommendationsInputSchema},
  prompt: `You are a movie recommendation expert. Based on the user's preferences, you will recommend 5 movies.

Genres: {{{genres}}}
Directors: {{{directors}}}
Actors: {{{actors}}}
Preferences: {{{preferences}}}

Provide the recommendations as a numbered list. Do not include any other text or formatting. Your output should be a single block of text containing the numbered list.`,
});

const generateMovieRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateMovieRecommendationsFlow',
    inputSchema: GenerateMovieRecommendationsInputSchema,
    outputSchema: GenerateMovieRecommendationsOutputSchema,
  },
  async input => {
    const result = await prompt(input);
    const text = result.text;

    return {
      recommendations: text,
    };
  }
);
