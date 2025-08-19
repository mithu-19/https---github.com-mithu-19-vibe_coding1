'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMovieRecommendationsInputSchema = z.object({
  genres: z.string().describe('The genres of movies the user likes, comma separated.'),
  directors: z.string().describe('The directors of movies the user likes, comma separated.'),
  actors: z.string().describe('The actors of movies the user likes, comma separated.'),
  films: z.string().optional().describe('A list of favorite films the user likes, comma separated.'),
  preferences: z.string().optional().describe('Any other preferences the user has, optional.'),
});

export type GenerateMovieRecommendationsInput = z.infer<typeof GenerateMovieRecommendationsInputSchema>;

const GenerateMovieRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('A numbered list of 5 movie recommendations.'),
});
export type GenerateMovieRecommendationsOutput = z.infer<typeof GenerateMovieRecommendationsOutputSchema>;

/**
 * Main function that will be called by frontend (via Firebase or server route)
 */
export async function generateMovieRecommendations(
  input: GenerateMovieRecommendationsInput
): Promise<GenerateMovieRecommendationsOutput> {
  try {
    return await generateMovieRecommendationsFlow(input);
  } catch (error: any) {
    console.error('[AI ERROR]', error);
    // Always return a safe object even if AI fails
    return {
      recommendations: '',
    };
  }
}

/** Define the AI prompt */
const prompt = ai.definePrompt({
  name: 'generateMovieRecommendationsPrompt',
  input: { schema: GenerateMovieRecommendationsInputSchema },
  output: { schema: GenerateMovieRecommendationsOutputSchema },
  prompt: `You are a movie recommendation expert. Based on the user's preferences, recommend 5 movies.

Genres: {{{genres}}}
Directors: {{{directors}}}
Actors: {{{actors}}}
Favorite Films: {{{films}}}
Preferences: {{{preferences}}}

Provide the recommendations as a numbered list. Do not include any other text or formatting. Return a single block of text containing the numbered list.`,
});

/** Define the AI flow */
const generateMovieRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateMovieRecommendationsFlow',
    inputSchema: GenerateMovieRecommendationsInputSchema,
    outputSchema: GenerateMovieRecommendationsOutputSchema,
  },
  async (input) => {
    try {
      const result = await prompt(input);
      // The output from the prompt is what we need.
      const recommendationsText = result?.output?.recommendations ?? '';

      return {
        recommendations: recommendationsText,
      };
    } catch (err) {
      console.error('[AI FLOW ERROR]', err);
      return {
        recommendations: '',
      };
    }
  }
);
