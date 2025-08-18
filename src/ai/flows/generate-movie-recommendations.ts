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
  recommendations: z.array(z.object({
    title: z.string().describe('The title of the movie.'),
    year: z.number().describe('The year the movie was released.'),
    description: z.string().describe('A short description of the movie.'),
  })).describe('The movie recommendations.'),
});
export type GenerateMovieRecommendationsOutput = z.infer<typeof GenerateMovieRecommendationsOutputSchema>;

export async function generateMovieRecommendations(input: GenerateMovieRecommendationsInput): Promise<GenerateMovieRecommendationsOutput> {
  return generateMovieRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMovieRecommendationsPrompt',
  input: {schema: GenerateMovieRecommendationsInputSchema},
  output: {schema: GenerateMovieRecommendationsOutputSchema},
  prompt: `You are a movie recommendation expert. Based on the user's preferences, you will recommend 5 movies.

Genres: {{{genres}}}
Directors: {{{directors}}}
Actors: {{{actors}}}
Preferences: {{{preferences}}}

For each movie, provide the title, year of release, and a short description.
`,
});

const generateMovieRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateMovieRecommendationsFlow',
    inputSchema: GenerateMovieRecommendationsInputSchema,
    outputSchema: GenerateMovieRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
