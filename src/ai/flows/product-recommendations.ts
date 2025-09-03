'use server';

/**
 * @fileOverview A product recommendation AI agent.
 *
 * - getProductRecommendations - A function that handles the product recommendation process.
 * - ProductRecommendationsInput - The input type for the getProductRecommendations function.
 * - ProductRecommendationsOutput - The return type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationsInputSchema = z.object({
  viewedProducts: z.array(
    z.string().describe('IDs of products the user has viewed')
  ).optional().describe('The list of product IDs the user has viewed recently.'),
  purchaseHistory: z.array(
    z.string().describe('IDs of products the user has purchased')
  ).optional().describe('The list of product IDs the user has purchased in the past.'),
  cartContents: z.array(
    z.string().describe('IDs of products currently in the user\'s cart')
  ).optional().describe('The list of product IDs currently in the user\'s cart.'),
  likes: z.array(
    z.string().describe('IDs of products the user liked')
  ).optional().describe('The list of product IDs the user has liked.'),
  dislikes: z.array(
    z.string().describe('IDs of products the user disliked')
  ).optional().describe('The list of product IDs the user has disliked.'),
  numRecommendations: z.number().default(5).describe('The number of product recommendations to return.'),
});
export type ProductRecommendationsInput = z.infer<typeof ProductRecommendationsInputSchema>;

const ProductRecommendationsOutputSchema = z.object({
  productRecommendations: z.array(
    z.string().describe('IDs of recommended products')
  ).describe('A list of product IDs recommended for the user.'),
});
export type ProductRecommendationsOutput = z.infer<typeof ProductRecommendationsOutputSchema>;

export async function getProductRecommendations(input: ProductRecommendationsInput): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  prompt: `You are an expert product recommendation engine for an e-commerce website.

  Given the user's viewing history, purchase history, cart contents, likes, and dislikes, you will recommend products that the user might be interested in.

  Consider the following information about the user:

  Viewing history: {{#if viewedProducts}}{{{viewedProducts}}}{{else}}None{{/if}}
  Purchase history: {{#if purchaseHistory}}{{{purchaseHistory}}}{{else}}None{{/if}}
  Cart contents: {{#if cartContents}}{{{cartContents}}}{{else}}None{{/if}}
  Likes: {{#if likes}}{{{likes}}}{{else}}None{{/if}}
  Dislikes: {{#if dislikes}}{{{dislikes}}}{{else}}None{{/if}}

  Recommend {{numRecommendations}} product IDs.

  Output the product recommendations in the following JSON format:
  {
    "productRecommendations": ["product_id_1", "product_id_2", ...]
  }
  `,
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

