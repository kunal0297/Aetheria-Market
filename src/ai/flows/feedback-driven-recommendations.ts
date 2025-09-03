// This is a server-side file.
'use server';

/**
 * @fileOverview Provides updated product recommendations based on user feedback (likes/dislikes).
 *
 * - `getFeedbackDrivenRecommendations` - A function that retrieves updated product recommendations based on user feedback.
 * - `FeedbackDrivenRecommendationsInput` - The input type for the `getFeedbackDrivenRecommendations` function.
 * - `FeedbackDrivenRecommendationsOutput` - The return type for the `getFeedbackDrivenRecommendations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FeedbackDrivenRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  likedProductIds: z
    .array(z.string())
    .describe('An array of product IDs that the user liked.'),
  dislikedProductIds: z
    .array(z.string())
    .describe('An array of product IDs that the user disliked.'),
  viewedProductIds: z
    .array(z.string())
    .describe('An array of product IDs that the user viewed.'),
  cartProductIds: z
    .array(z.string())
    .describe('An array of product IDs that the user has in their cart.'),
});
export type FeedbackDrivenRecommendationsInput = z.infer<
  typeof FeedbackDrivenRecommendationsInputSchema
>;

const FeedbackDrivenRecommendationsOutputSchema = z.object({
  recommendedProductIds: z
    .array(z.string())
    .describe('An array of recommended product IDs based on user feedback.'),
});
export type FeedbackDrivenRecommendationsOutput = z.infer<
  typeof FeedbackDrivenRecommendationsOutputSchema
>;

export async function getFeedbackDrivenRecommendations(
  input: FeedbackDrivenRecommendationsInput
): Promise<FeedbackDrivenRecommendationsOutput> {
  return feedbackDrivenRecommendationsFlow(input);
}

const feedbackDrivenRecommendationsPrompt = ai.definePrompt({
  name: 'feedbackDrivenRecommendationsPrompt',
  input: {schema: FeedbackDrivenRecommendationsInputSchema},
  output: {schema: FeedbackDrivenRecommendationsOutputSchema},
  prompt: `You are an expert product recommendation system.

  Based on the user's past interactions with products, provide a list of recommended product IDs.

  User ID: {{{userId}}}
  Liked Product IDs: {{#if likedProductIds}}{{#each likedProductIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
  Disliked Product IDs: {{#if dislikedProductIds}}{{#each dislikedProductIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
  Viewed Product IDs: {{#if viewedProductIds}}{{#each viewedProductIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
  Cart Product IDs: {{#if cartProductIds}}{{#each cartProductIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}

  Here are some guidelines for generating the product recommendations:
  - Prioritize recommending products that are similar to the liked products.
  - Avoid recommending products that are similar to the disliked products.
  - Consider products that the user has viewed as potential recommendations.
  - Strongly recommend similar products for users who add items in their cart.
  - Provide diverse recommendations.

  Return only a list of product IDs in the recommendedProductIds field.
  `,
});

const feedbackDrivenRecommendationsFlow = ai.defineFlow(
  {
    name: 'feedbackDrivenRecommendationsFlow',
    inputSchema: FeedbackDrivenRecommendationsInputSchema,
    outputSchema: FeedbackDrivenRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await feedbackDrivenRecommendationsPrompt(input);
    return output!;
  }
);
