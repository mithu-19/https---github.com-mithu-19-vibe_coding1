'use server';

import {
  generateMovieRecommendations,
  type GenerateMovieRecommendationsInput,
  type GenerateMovieRecommendationsOutput,
} from '@/ai/flows/generate-movie-recommendations';

export async function getRecommendationsAction(
  input: GenerateMovieRecommendationsInput
): Promise<{ success: true, data: GenerateMovieRecommendationsOutput['recommendations'] } | { success: false, error: string }> {
  try {
    const result = await generateMovieRecommendations(input);

    if (!result?.recommendations || result.recommendations.length === 0) {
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
