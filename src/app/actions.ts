'use server';

import {
  generateMovieRecommendations,
  type GenerateMovieRecommendationsInput,
} from '@/ai/flows/generate-movie-recommendations';

export async function getRecommendationsAction(
  input: GenerateMovieRecommendationsInput
): Promise<{ success: true; data: string } | { success: false; error: string }> {
  try {
    const result = await generateMovieRecommendations(input);

    if (!result?.recommendations) {
      return {
        success: false,
        error: 'Could not generate recommendations. The model returned no results.',
      };
    }

    return { success: true, data: result.recommendations };
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return {
      success: false,
      error: 'An unexpected error occurred while generating recommendations.',
    };
  }
}
