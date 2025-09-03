import { config } from 'dotenv';
config();

import '@/ai/flows/product-recommendations.ts';
import '@/ai/flows/feedback-driven-recommendations.ts';
import '@/ai/flows/similar-products-in-cart.ts';