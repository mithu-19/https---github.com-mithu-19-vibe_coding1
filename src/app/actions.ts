'use server';

import {
  generateMovieRecommendations,
  type GenerateMovieRecommendationsInput,
  type GenerateMovieRecommendationsOutput,
} from '@/ai/flows/generate-movie-recommendations';

/**
 * Secure server-side action to fetch movie recommendations.
 */
export async function getRecommendationsAction(
  input: GenerateMovieRecommendationsInput
): Promise<
  { success: true; data: GenerateMovieRecommendationsOutput } |
  { success: false; error: string }
> {
  try {
    // Call the server-side AI function
    const result = await generateMovieRecommendations(input);

    // Validate that we got recommendations
    if (!result?.recommendations || typeof result.recommendations !== 'string') {
      return {
        success: false,
        error: 'Could not generate recommendations. No valid results returned from the AI.',
      };
    }

    // Success: return structured object
    return {
      success: true,
      data: {
        recommendations: result.recommendations,
      },
    };
  } catch (error: any) {
    console.error('[getRecommendationsAction ERROR]', error);

    // Always return a safe error message for frontend
    return {
      success: false,
      error: error?.message || 'Unexpected error while generating recommendations.',
    };
  }
}
