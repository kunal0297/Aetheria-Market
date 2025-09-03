'use server';

/**
 * @fileOverview Recommends similar products when a user adds an item to their cart.
 *
 * - similarProductsInCart - A function that recommends similar products based on items in the cart.
 * - SimilarProductsInCartInput - The input type for the similarProductsInCart function.
 * - SimilarProductsInCartOutput - The return type for the similarProductsInCart function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimilarProductsInCartInputSchema = z.object({
  cartContents: z
    .string()
    .describe('The contents of the cart, as a comma separated list of product names.'),
});
export type SimilarProductsInCartInput = z.infer<typeof SimilarProductsInCartInputSchema>;

const SimilarProductsInCartOutputSchema = z.object({
  recommendedProducts: z
    .string()
    .describe('A comma-separated list of product recommendations based on the cart contents.'),
});
export type SimilarProductsInCartOutput = z.infer<typeof SimilarProductsInCartOutputSchema>;

export async function similarProductsInCart(input: SimilarProductsInCartInput): Promise<SimilarProductsInCartOutput> {
  return similarProductsInCartFlow(input);
}

const prompt = ai.definePrompt({
  name: 'similarProductsInCartPrompt',
  input: {schema: SimilarProductsInCartInputSchema},
  output: {schema: SimilarProductsInCartOutputSchema},
  prompt: `Based on the items currently in the user's cart, provide a list of recommended products that are similar or complementary to those items.

Cart Contents: {{{cartContents}}}

Recommended Products:`, // Ensure the prompt is closed with a backtick
});

const similarProductsInCartFlow = ai.defineFlow(
  {
    name: 'similarProductsInCartFlow',
    inputSchema: SimilarProductsInCartInputSchema,
    outputSchema: SimilarProductsInCartOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
